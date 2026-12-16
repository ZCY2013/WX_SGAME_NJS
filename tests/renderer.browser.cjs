const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const esbuild = require('esbuild');
const { chromium } = require('playwright-core');

const root = path.join(__dirname, '..');
const output = process.env.GAME_SCREENSHOTS || path.join(root, '.preview');
fs.mkdirSync(output, { recursive: true });
const testBundle = esbuild.buildSync({
  stdin: { contents: "import Main from './js/main'; import * as course from './js/track'; window.course = course; window.game = new Main();", resolveDir: root },
  bundle: true, write: false, platform: 'browser', format: 'iife', target: 'es2018',
}).outputFiles[0].text;
const shim = `
  window.GameGlobal = window;
  window.requestAnimationFrame = callback => { window.nextFrame = callback; return 1; };
  const hooks = {};
  let first = true;
  window.wx = {
    createCanvas() {
      const canvas = document.createElement('canvas');
      if (first) {
        canvas.id = 'game'; first = false; document.body.append(canvas);
        if (location.search.includes('native')) {
          window.WebGL2RenderingContext = undefined;
          canvas.addEventListener = undefined;
          canvas.removeEventListener = undefined;
        }
        if (location.search.includes('webgl1')) {
          const original = canvas.getContext.bind(canvas);
          canvas.getContext = (type, options) => type === 'webgl2' ? null : original(type, options);
        }
      }
      return canvas;
    },
    getWindowInfo: () => ({ windowWidth: innerWidth, windowHeight: innerHeight, pixelRatio: location.search.includes('dpr2') ? 2 : 1 }),
    createInnerAudioContext: () => ({ play() {}, pause() {}, stop() {} }),
    getStorageSync: key => JSON.parse(localStorage.getItem(key) || 'null'),
    setStorageSync: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    onTouchStart: f => hooks.start = f, onTouchMove: f => hooks.move = f,
    onTouchEnd: f => hooks.end = f, onTouchCancel: f => hooks.cancel = f,
    onHide: f => hooks.hide = f, onShow: f => hooks.show = f,
    onWindowResize: f => hooks.resize = f, vibrateShort() {},
  };
  window.hooks = hooks;
  for (const [event, kind] of [['pointerdown','start'],['pointermove','move'],['pointerup','end']]) {
    window.addEventListener(event, e => {
      const finger = {identifier:e.pointerId, clientX:e.clientX, clientY:e.clientY};
      hooks[kind]({changedTouches:[finger], touches:[finger]});
    });
  }
`;
const server = http.createServer((req, res) => {
  if (req.url.startsWith('/bundle.js')) {
    res.setHeader('Content-Type', 'application/javascript');
    res.end(testBundle);
  } else if (req.url === '/game.js') {
    res.setHeader('Content-Type', 'application/javascript');
    res.end(fs.readFileSync(path.join(root, 'game.js')));
  } else {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end('<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}canvas{width:100vw;height:100vh;display:block}</style><body><script>'
      + shim + '</script><script src="' + (req.url.includes('production') ? '/game.js' : '/bundle.js') + '"></script>');
  }
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    const executablePath = process.env.GAME_BROWSER || path.join(process.env['ProgramFiles(x86)'] || '',
      'Microsoft/Edge/Application/msedge.exe');
    browser = await chromium.launch({
      executablePath, headless: true,
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-gpu-sandbox'],
    });
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 844, height: 390 } });
    page.on('pageerror', error => { errors.push(String(error)); console.error(error); });
    page.on('console', message => {
      if (message.type() === 'error') { errors.push(message.text()); console.error(message.text()); }
    });
    const url = 'http://127.0.0.1:' + server.address().port;
    await page.goto(url);
    await page.waitForFunction(() => window.game);
    const courseInfo = await page.evaluate(() => ({ finish: course.FINISH, stages: course.STAGES.length,
      tunnels: course.TUNNELS.length, gates: course.GATES.length }));
    const frame = async name => {
      await page.evaluate(() => { game.last = 0; game.loop(16); });
      await page.screenshot({ path: path.join(output, name + '.png') });
    };
    const advance = async progress => page.evaluate(target => {
      let steps = 0;
      while (game.progress < target && game.state === 'race' && steps++ < 24000) game.update(1 / 60);
    }, progress);
    const steerTo = async lane => {
      const previous = await page.evaluate(() => game.targetLane);
      await page.mouse.move(250, 280);
      await page.mouse.down();
      await page.mouse.move(250 + (lane - previous) * 844 * 0.26, 280);
      await page.mouse.up();
    };
    const auditLayout = () => page.evaluate(() => {
      const objects = game.obstacles.every((item, i) => {
        const body = game.physics.bodies[i], mesh = game.scene.obstacleMeshes[i];
        const point = course.roadPoint(item.at, item.lane * course.LANE_SCALE);
        return body.obstacleKind === item.big && body.shapes.length === 1 && body.mass === 0
          && Math.abs(body.position.x - point.x) < 0.001 && Math.abs(body.position.z - point.z) < 0.001
          && mesh.position.distanceTo(body.position) < 0.001 && mesh.children[Number(item.big)].visible
          && !mesh.children[Number(!item.big)].visible;
      });
      const fruits = game.gates.every((gate, i) => {
        const marker = game.scene.gateMarkers[i];
        return marker.header.userData.sign.label === gate.fruit.english && marker.choices.every((choice, j) =>
          choice.label.userData.sign.label === gate.choices[j].name
          && choice.fruit.children.length === 1 && choice.fruit.children[0].name === 'fruit-' + gate.choices[j].id
          && choice.patch.visible === ([-0.55, 0, 0.55][j] === gate.lane));
      });
      return { objects, fruits, bodies: game.physics.world.bodies.length,
        layout: JSON.stringify([game.obstacles, game.gates]), seed: game.seed };
    });
    await frame('three-menu');
    const menuSeed = await page.evaluate(() => game.seed);
    await page.mouse.click(422, 210);
    assert.equal(await page.evaluate(() => game.state), 'race');
    assert.notEqual(await page.evaluate(() => game.seed), menuSeed, 'starting a race draws a fresh seed');
    await page.evaluate(() => game.startState(11));
    await steerTo(-.49);
    await page.evaluate(() => { for (let i = 0; i < 65; i++) game.update(1 / 60); });
    await frame('race-slipstream-ready');
    assert(await page.evaluate(() => {
      const kart = game.scene.rivalKarts[0];
      return kart.root.visible && kart.wake.visible && kart.wake.material.color.getHex() === 0xffd457;
    }), 'the visible wake turns gold when charged');
    await steerTo(.18);
    await page.evaluate(() => { for (let i = 0; i < 95; i++) game.update(1 / 60); });
    assert(await page.evaluate(() => game.draftBoosts === 1 && game.place < 3), 'drag out of the wake to overtake');
    const layouts = [];
    for (const seed of [11, 29, 71, 11]) {
      await page.evaluate(seed => { game.startState(seed); }, seed);
      await frame('random-seed-' + seed);
      layouts.push(await auditLayout());
    }
    assert(layouts.every(item => item.objects && item.fruits && item.bodies === layouts[0].bodies),
      'each generated layout agrees with meshes, colliders, fruit models and labels');
    assert.equal(layouts[0].layout, layouts[3].layout, 'the same seed reproduces the same round');
    assert.notEqual(layouts[0].layout, layouts[1].layout);
    const fruitPreviews = [];
    for (const seed of [11, 29, 71]) {
      await page.evaluate(seed => {
        game.startState(seed); game.progress = 920;
        game.rampsUsed = course.RAMPS.map(at => at <= game.progress + course.CAR_DISTANCE);
        game.cameraRig.reset(game);
      }, seed);
      await frame('random-fruit-' + seed);
      fruitPreviews.push(await page.evaluate(() => ({ seed: game.seed, target: game.gates[0].fruit.id,
        lane: game.gates[0].lane, choices: game.gates[0].choices.map(fruit => fruit.id) })));
      assert(await page.evaluate(() => game.gateNotice().title.includes(game.gates[0].fruit.name)));
    }
    await page.evaluate(() => { game.startState(12345); });
    await advance(180); await frame('three-road');
    await advance(420); assert(await page.evaluate(() => game.jump > 0)); await frame('three-jump');
    await advance(730); await frame('guidance-first');
    const flyingVehicle = await page.evaluate(() => ({ height: game.flightPose.height,
      deploy: game.flightPose.deploy, cameraHeight: game.scene.camera.position.y,
      wings: game.scene.vehicle.wings.every(wing => wing.pivot.visible),
      wheels: game.scene.wheels.every(wheel => wheel.steering.position.y > .6),
      targetLift: game.scene.gateMarkers[0].lift, speed: game.speed, limit: game.flight.recipe.speedLimit }));
    assert(flyingVehicle.height > 4 && flyingVehicle.deploy === 1 && flyingVehicle.wings && flyingVehicle.wheels);
    assert(flyingVehicle.targetLift > 2 && flyingVehicle.cameraHeight > flyingVehicle.height
      && flyingVehicle.speed <= flyingVehicle.limit, 'camera, fruit targets and speed follow the flight');
    const firstLane = await page.evaluate(() => game.gates[0].lane);
    assert(await page.evaluate(() => game.gateNotice().phase === 'approach' && game.scene.gateMarkers[0].pad.visible));
    await steerTo(firstLane);
    await page.evaluate(() => { for (let i = 0; i < 12; i++) game.update(1 / 60); });
    await frame('guidance-aligned');
    assert(await page.evaluate(() => game.gateNotice().positive));
    await advance(1050); await frame('three-boost');
    assert.equal(await page.evaluate(() => game.fruitHits), 1);
    assert(await page.evaluate(() => game.gateNotice().detail.includes(game.gates[0].fruit.name)));
    await steerTo(0);
    await advance(1750); await frame('three-entrance');
    await advance(2860); await frame('three-tunnel');
    const metrics = await page.evaluate(() => ({ webgl2: game.scene.renderer.capabilities.isWebGL2,
      tunnelCount: game.scene.tunnels.length, triangles: game.scene.renderer.info.render.triangles,
      drawCalls: game.scene.renderer.info.render.calls, geometryCount: game.scene.renderer.info.memory.geometries,
      carX: game.scene.car.position.x, cameraX: game.scene.camera.position.x }));
    assert.equal(metrics.tunnelCount, courseInfo.tunnels);
    assert(metrics.triangles > 500 && Math.abs(metrics.carX - metrics.cameraX) < 0.01);
    const secondGate = await page.evaluate(() => game.gates[1].at-course.CAR_DISTANCE);
    await advance(secondGate-350); await frame('guidance-second');
    await steerTo(await page.evaluate(() => game.gates[1].lane));
    await advance(secondGate+90);
    assert.equal(await page.evaluate(() => game.fruitHits), 2);
    await steerTo(0);
    const routeChecks = [];
    const shore = await page.evaluate(() => game.waters[0]);
    await advance(shore.enter + 260 - 100);
    await frame('water-applied-sailing');
    assert(await page.evaluate(() => game.waterPose.boat === 1 && game.scene.vehicle.hull.visible
      && game.scene.wakes.every(w => w.visible) && game.scene.car.position.y < -2
      && game.scene.waterGroups.get(game.waterPose.slot).wet.visible));
    await advance(shore.end - 95);
    await frame('water-applied-restored');
    assert(await page.evaluate(() => !game.waterPose && !game.scene.vehicle.hull.visible
      && !game.scene.wakes.some(w => w.visible) && game.scene.car.position.y === 0));
    for (const checkpoint of [7850, 9600, 11000]) {
      await advance(checkpoint); await frame('long-course-' + checkpoint);
      routeChecks.push(await page.evaluate(() => {
        const terrain = game.scene.scene.getObjectByName('terrain');
        return { progress: game.progress, stage: game.currentStage().number,
          visibleChunks: [...game.scene.trackChunks.values()].filter(chunk => chunk.visible).length,
          triangles: game.scene.renderer.info.render.triangles,
          onTerrain: game.scene.car.position.z >= terrain.position.z - terrain.geometry.parameters.depth / 2 };
      }));
    }
    assert(routeChecks.every(item => item.onTerrain && item.visibleChunks <= 3 && item.triangles < 150000));
    const bend = await page.evaluate(() => course.HAIRPIN);
    await advance(bend.start - 300);
    await steerTo(-.58);
    await advance(bend.start - 98);
    await page.mouse.move(160, 280); await page.mouse.down();
    await page.mouse.move(160 + 1.23 * 844 * .26, 280);
    await advance(bend.end - 175);
    await frame('race-hairpin-drift');
    assert(await page.evaluate(() => game.drift.tier === 2 && game.scene.driftSparks.visible));
    await page.mouse.up();
    assert(await page.evaluate(() => game.drift.released === 2));
    await advance(courseInfo.finish); await frame('three-finish');
    assert(await page.evaluate(() => {
      const arch = game.scene.scene.getObjectByName('finish-arch');
      const point = course.roadPoint(course.FINISH);
      return arch.parent.visible && Math.abs(arch.position.z - point.z) < .001
        && game.scene.cameraTarget.z > game.scene.camera.position.z;
    }), 'the follow camera turns with the road and the arch spans the physical finish');
    const fullRace = await page.evaluate(() => ({ state: game.state, elapsed: game.elapsed,
      stage: game.currentStage().number, allGates: game.gatesDone.every(Boolean), allRamps: game.rampsUsed.every(Boolean) }));
    assert(fullRace.state === 'finish' && fullRace.elapsed <= 90 && fullRace.stage === 2 && fullRace.allRamps);
    const oldSeed = await page.evaluate(() => game.seed);
    await page.mouse.click(422, 312);
    await advance(160);
    await frame('race-best-ghost');
    assert(await page.evaluate(seed => game.state === 'race' && game.seed === seed
      && game.replay.best?.seed === seed && game.replay.best.splits.length === 2
      && game.scene.ghost.root.visible, oldSeed), 'same-course restart loads the visible personal-best ghost');
    await advance(courseInfo.finish);
    await page.mouse.click(310, 312); await frame('random-replay');
    assert.notEqual(await page.evaluate(() => game.seed), oldSeed);
    const replay = await auditLayout();
    assert(replay.objects && replay.fruits);
    const pausedSeed = await page.evaluate(() => { hooks.hide(); game.loop(4000); hooks.show(); return game.seed; });
    assert.equal(pausedSeed, replay.seed, 'resuming keeps the same seed');
    await page.evaluate(() => { game.state = 'finish'; });
    await page.mouse.click(530, 312);
    assert.equal(await page.evaluate(() => game.state), 'menu');
    await page.mouse.click(422, 300);
    await page.evaluate(() => game.startState(12345));
    await page.mouse.move(740, 215); await page.mouse.down();
    await page.evaluate(() => { for (let i = 0; i < 30; i++) game.update(1 / 60); });
    assert(await page.evaluate(() => game.motion.pitch.position > 0.04));
    await page.evaluate(() => { for (let i = 0; i < 90; i++) game.update(1 / 60); });
    assert(await page.evaluate(() => game.speed > 200));
    await page.mouse.up();
    await page.evaluate(() => {
      const gate = game.gates[0];
      game.progress = gate.at - course.CAR_DISTANCE - 1;
      game.lane = game.targetLane = gate.lane;
      game.update(1 / 60);
    });
    assert(await page.evaluate(() => game.nitroCharges === 3 && game.boost === 0));
    await page.mouse.click(740, 133);
    await frame('race-stored-nitro');
    assert(await page.evaluate(() => game.nitroCharges === 2 && game.boost === 1 && game.boostSource === 'nitro'));
    await page.evaluate(() => { game.boost = 3; game.speed = 280; game.gas = 99; });
    await page.mouse.move(740, 314); await page.mouse.down();
    await page.evaluate(() => { for (let i = 0; i < 30; i++) game.update(1 / 60); });
    assert(await page.evaluate(() => game.speed < 150 && game.boost === 0 && game.motion.pitch.position < -0.04));
    await page.mouse.up();
    const prepareImpact = async (big, mode = 'simple') => page.evaluate(({ big, mode }) => {
      game.mode = mode; game.startState(2026); game.state = 'race';
      const index = game.obstacles.findIndex(item => item.big === big), item = game.obstacles[index];
      game.progress = item.at - course.CAR_DISTANCE - 150;
      game.lane = game.targetLane = item.lane;
      game.rampsUsed = course.RAMPS.map(at => at <= game.progress + course.CAR_DISTANCE);
      game.gatesDone = game.gates.map(gate => gate.at <= game.progress + course.CAR_DISTANCE);
      if (mode === 'advanced') { game.speed = 280; game.boost = 3; game.gas = 99; }
      game.cameraRig.reset(game);
      return index;
    }, { big, mode });
    const hit = async index => page.evaluate(index => {
      for (let i = 0; i < 180 && !game.obstacles[index].hit; i++) game.update(1 / 60);
      for (let i = 0; i < 8; i++) game.update(1 / 60);
    }, index);
    const barrelIndex = await prepareImpact(false);
    await hit(barrelIndex); await frame('physics-impact');
    const impact = await page.evaluate(index => {
      const body = game.physics.bodies[index], mesh = game.scene.obstacleMeshes[index];
      return { collisions: game.collisions, speed: game.speed, mass: body.mass,
        recovery: game.collisionRecovery.time, spin: body.angularVelocity.length(),
        synchronized: mesh.position.distanceTo(body.position) < 0.001 && Math.abs(mesh.quaternion.w - body.quaternion.w) < 0.001 };
    }, barrelIndex);
    assert(impact.collisions === 1 && impact.mass === 5 && impact.speed < 80 && impact.recovery > 0 && impact.spin > 1 && impact.synchronized);
    await page.evaluate(() => { game.startState(12345); });
    await advance(420);
    await page.evaluate(() => { while (game.jump > 0) game.update(1 / 60); for (let i = 0; i < 6; i++) game.update(1 / 60); });
    await frame('physics-landing');
    assert(await page.evaluate(() => game.scene.chassis.position.y < 0.60 && game.scene.wheels.every(wheel => wheel.steering.position.y === 0.43)));
    const barrierIndex = await prepareImpact(true, 'advanced');
    await hit(barrierIndex); await frame('collision-heavy');
    const heavyPenalty = await page.evaluate(() => ({ speed: game.speed, boost: game.boost, recovery: game.collisionRecovery.time }));
    assert(heavyPenalty.speed < 45 && heavyPenalty.boost === 0 && heavyPenalty.recovery > 2.3);
    await page.setViewportSize({ width: 568, height: 320 });
    await page.evaluate(() => hooks.resize({ windowWidth: 568, windowHeight: 320 }));
    await frame('collision-small-screen');
    await page.evaluate(() => {
      game.mode = 'simple'; game.startState(71); game.progress = 920;
      game.rampsUsed = course.RAMPS.map(at => at <= game.progress + course.CAR_DISTANCE); game.cameraRig.reset(game);
    });
    await frame('random-fruit-small-screen');
    const flightVariants = [];
    for (const wing of ['straight', 'swept', 'delta']) {
      await page.evaluate(wing => {
        game.mode = 'simple'; game.startState(12345); game.state = 'race';
        // Authoring a recipe exercises the same component combinations as the demo.
        Object.assign(game.flights[0], { wing, profile: 'glide', trail: 'mint' });
        while (!game.flight || game.flight.elapsed < game.flights[0].duration * .45) game.update(1 / 60);
      }, wing);
      await frame('flight-applied-' + wing);
      flightVariants.push(await page.evaluate(() => {
        const { scene, flightPose } = game;
        const points = scene.vehicle.wings.map(wing => {
          const position = wing.light.getWorldPosition(scene.cameraTarget.clone()).project(scene.camera);
          return { x: position.x, y: position.y, z: position.z };
        });
        return { wing: game.flight.recipe.wing, height: flightPose.height, points,
          trails: scene.flightTrails.every(line => line.visible), triangles: scene.renderer.info.render.triangles };
      }));
      assert(flightVariants.at(-1).points.every(point => Math.abs(point.x) < .95 && Math.abs(point.y) < .95
        && point.z > -1 && point.z < 1), 'both wing tips fit the small-screen chase camera');
      await page.evaluate(() => { while (game.flight.elapsed < game.flight.recipe.duration - .08) game.update(1 / 60); });
      await frame('flight-applied-descent');
      assert(await page.evaluate(() => game.flightPose.deploy === 1 && game.flightPose.retract === 0));
      await page.evaluate(() => { while (game.jump > 0) game.update(1 / 60); });
      await frame('flight-applied-touchdown');
      assert(await page.evaluate(() => game.flightPose.deploy > .9 && game.scene.flightParticles.visible));
      await page.evaluate(() => { while (game.flight) game.update(1 / 60); });
      await frame('flight-applied-car');
      assert(await page.evaluate(() => game.scene.vehicle.wings.every(wing => !wing.pivot.visible)
        && game.scene.wheels.every(wheel => wheel.steering.position.y === .43)
        && game.scene.flightTrails.every(line => !line.visible) && !game.scene.flightParticles.visible));
    }
    await page.goto(url + '/?webgl1'); await page.waitForFunction(() => window.game); await frame('three-webgl1');
    assert.equal(await page.evaluate(() => game.scene.renderer.capabilities.isWebGL2), false);
    await page.evaluate(() => { game.state = 'race'; game.startState(12345);
      while (!game.flight || game.flightPose.deploy < 1) game.update(1 / 60); });
    await frame('flight-applied-webgl1');
    assert(await page.evaluate(() => game.scene.vehicle.wings.every(wing => wing.pivot.visible)));
    await page.evaluate(() => {
      game.startState(12345);
      game.progress=course.SUB_ROUTE.entrance-course.CAR_DISTANCE-12;
      game.lane=game.targetLane=course.SUB_ROUTE.lane;
      for(let i=0;i<60;i++)game.update(1/60);
    });
    await frame('submarine-race-underwater');
    assert(await page.evaluate(() => game.scene.submarine.sub.visible && game.scene.camera.position.y<0));
    await page.evaluate(() => {
      for(let i=0;i<720 && game.subPose.transfer<.4;i++)game.update(1/60);
    });
    await frame('submarine-race-hoist');
    assert(await page.evaluate(() => game.speed===0 && game.subPose.jawOpen===0
      && Math.abs(game.scene.hoist.claw.position.z-game.scene.car.position.z)<.001));
    await page.evaluate(() => {for(let i=0; i<300 && game.dive; i++)game.update(1/60);});
    await frame('submarine-race-release');
    assert(await page.evaluate(() => game.recovered && !game.scene.submarine.sub.visible && game.speed===0));
    await page.goto(url + '/?native'); await page.waitForFunction(() => window.game);
    const nativeIndex = await prepareImpact(false); await hit(nativeIndex); await frame('physics-native-canvas');
    assert.equal(await page.evaluate(() => game.collisions), 1);
    await page.goto(url + '/?dpr2'); await page.waitForFunction(() => window.game); await frame('three-retina');
    assert.equal(await page.evaluate(() => GameGlobal.canvas.width), 1136);
    await page.mouse.click(284, 180); assert.equal(await page.evaluate(() => game.state), 'race');
    await page.setViewportSize({width:844,height:390});
    for(const [name,from,to,lane] of [
      ['mine',2660,2900,-.55], ['rock',3450,3680,0], ['truck',5170,5440,0],
      ['gust',4032,4335,0], ['driftwood',6530,6695,0], ['ice',7190,7330,.55],
      ['vent',await page.evaluate(()=>course.SUB_ROUTE.entrance-12),await page.evaluate(()=>(course.SUB_ROUTE.entrance+course.SUB_ROUTE.outlet)/2-35),.55],
    ]){
      const state=await page.evaluate(({from,to,lane,name})=>{
        game.mode='simple';game.startState(12345);game.state='race';
        game.progress=from-course.CAR_DISTANCE;game.lane=game.targetLane=lane;
        game.gatesDone.fill(true);
        for(let i=0;i<900 && game.progress+course.CAR_DISTANCE<to;i++){
          if(name==='vent' && game.dive)game.targetLane=.22;
          game.update(1/60);
        }
        return { world:game.progress+course.CAR_DISTANCE, cart:game.events.railBlend, hint:game.trackHint() };
      },{from,to,lane,name});
      assert(state.world>=to && state.hint,name+' is reachable and telegraphed');
      if(name==='mine')assert.equal(state.cart,1);
      await frame('course-event-'+name);
      if(name==='mine'){
        await page.evaluate(()=>{while(game.progress+course.CAR_DISTANCE<2925)game.update(1/60);});
        await frame('mine-spiral-crest');
        assert(await page.evaluate(()=>game.scene.car.position.y>5 && Math.cos(game.scene.car.rotation.z)<-.95
          && game.scene.camera.up.y===1 && game.speed>260));
      }
    }
    await page.goto(url + '/?production');
    await page.evaluate(() => nextFrame(16));
    await page.screenshot({ path: path.join(output, 'three-production.png') });
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ result: 'Seeded obstacles, fruits and WebGL checks passed', fruitPreviews,
      metrics, fullRace, routeChecks, impact, heavyPenalty, flyingVehicle, flightVariants, screenshots: output }, null, 2));
  } finally {
    if (browser) await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
