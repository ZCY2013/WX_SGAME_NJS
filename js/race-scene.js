import * as THREE from 'three';
import { screenCanvas, hudCanvas, PIXEL_RATIO } from './render';
import {
  GATES, FINISH, CAR_DISTANCE, WATER_SLOTS, RAMPS, BRIDGES, TUNNELS, SHAFTS, SUB_ROUTE,
  WORLD_SCALE, LANE_SCALE, HAIRPIN, roadCenter, roadPoint, roadYaw, clamp,
} from './track';
import { FRUITS, LANES, OBSTACLE_COUNT } from './run-layout';
import makeFruitModels from './fruit-models';
import { makeAmphibiousVehicle } from './amphibious-vehicle';
import { makeHoist, makeSubmarine } from './submarine-model';
import { shoreHeight, WATER_DEPTH, WATER_LEVEL } from './water-motion';
import { sampleFlight, FLIGHT_RAMP_HEIGHT } from './flight-motion';
import { makeAlpineSky, makeRoadGrain, makeRippleTexture, makeSoftDisc, makeReef, makeBalloon } from './rally-art';
import { makeCourseEventArt } from './course-event-art';
import { makeRivalKart } from './rival-kart';
import { TEAM_COLORS, DRAFT } from './race-rivals';

const CHUNK_LENGTH = 2000;

function box(parent, material, x, y, z, width, height, depth) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function ribbon(from, to, left, right, height) {
  const positions = [];
  const uv = [];
  const indices = [];
  const steps = Math.ceil((to - from) / 10);
  for (let i = 0; i <= steps; i++) {
    const world = THREE.MathUtils.lerp(from, to, i / steps);
    const a = roadPoint(world, left);
    const b = roadPoint(world, right);
    const yA = typeof height === 'function' ? height(world,left) : height;
    const yB = typeof height === 'function' ? height(world,right) : height;
    positions.push(a.x, yA, a.z, b.x, yB, b.z);
    uv.push((left+6)/12, world*WORLD_SCALE/8, (right+6)/12, world*WORLD_SCALE/8);
    if (i < steps) {
      const n = i * 2;
      indices.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function archGeometry(radius, wallHeight, depth, thickness) {
  const shape = new THREE.Shape();
  shape.moveTo(-radius - thickness, 0);
  shape.lineTo(-radius - thickness, wallHeight);
  shape.absarc(0, wallHeight, radius + thickness, Math.PI, 0, true);
  shape.lineTo(radius + thickness, 0);
  shape.lineTo(radius, 0);
  shape.lineTo(radius, wallHeight);
  shape.absarc(0, wallHeight, radius, 0, Math.PI, false);
  shape.lineTo(-radius, 0);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 24 });
}

function roofGeometry(length) {
  const positions = [];
  const indices = [];
  for (let i = 0; i <= 24; i++) {
    const angle = i / 24 * Math.PI;
    const x = 6.8 * Math.cos(angle);
    const y = 3.2 + 6.8 * Math.sin(angle);
    positions.push(x, y, 0, x, y, -length);
    if (i < 24) {
      const n = i * 2;
      indices.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createStandaloneRenderer() {
  const attributes = { antialias: true, alpha: false };
  // Standalone Three.js r162 uses the browser constructor to identify WebGL 2.
  const gl = (typeof WebGL2RenderingContext !== 'undefined' && screenCanvas.getContext('webgl2', attributes))
    || screenCanvas.getContext('webgl', attributes);
  if (!gl) throw new Error('此设备无法创建 WebGL，请在支持 WebGL 的微信版本中运行。');
  return new THREE.WebGLRenderer({ canvas: screenCanvas, context: gl, antialias: true });
}

export default class RaceScene {
  constructor({ renderer } = {}) {
    this.renderer = renderer || createStandaloneRenderer();
    this.renderer.setPixelRatio(PIXEL_RATIO);
    this.renderer.setSize(hudCanvas.width, hudCanvas.height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = false;
    this.renderer.info.autoReset = false;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#8ddbf3');
    this.scene.fog = new THREE.Fog('#8ddbf3', 85, 210);
    this.camera = new THREE.PerspectiveCamera(58, hudCanvas.width / hudCanvas.height, 0.12, 230);
    this.cameraTarget = new THREE.Vector3();
    this.sun = new THREE.DirectionalLight('#ffe4bd', 2.0);
    this.sun.position.set(-29, 27, -14);
    this.scene.add(this.sun, new THREE.HemisphereLight('#dfedfa', '#8c8893', 1.75));
    this.sky = makeAlpineSky();
    this.scene.add(this.sky);
    this.roadSurface=new THREE.MeshLambertMaterial({map:makeRoadGrain()});
    this.ripples=makeRippleTexture();
    this.lakeSurface=new THREE.MeshPhongMaterial({map:this.ripples,shininess:48,specular:'#90c1c4'});
    this.materials = {};
    this.batches = new Map();
    this.trackChunks = new Map();
    this.makeTrack();
    this.makeScenery();
    this.makeTunnels();
    this.makeGates();
    this.makeObstacles();
    this.makeCar();
    this.rivalKarts = TEAM_COLORS.map((color, index) => {
      const kart = makeRivalKart(color);
      if (index === 1) {
        kart.body = new THREE.Group();
        kart.body.add(...kart.root.children.slice());
        kart.root.add(kart.body);
        kart.submarine = makeSubmarine(kart.root,color);
        kart.submarine.sub.visible = false;
      }
      this.scene.add(kart.root);
      return kart;
    });
    this.updateCourseEventArt=makeCourseEventArt(this);
    this.makeFlightFX();
    this.makeWaterFX();
    this.flushBatches();
    this.makeOverlay();
  }

  material(color, unlit = false) {
    const key = color + unlit;
    if (!this.materials[key]) {
      this.materials[key] = unlit
        ? new THREE.MeshBasicMaterial({ color })
        : new THREE.MeshPhongMaterial({ color, shininess: 36, specular: '#33404b' });
    }
    return this.materials[key];
  }

  instance(kind, color, x, y, z, sx, sy, sz, yaw = 0, at = -z / WORLD_SCALE) {
    const chunk = Math.floor(at / CHUNK_LENGTH);
    const key = kind + color + chunk;
    if (!this.batches.has(key)) this.batches.set(key, { kind, color, chunk, transforms: [] });
    this.batches.get(key).transforms.push([x, y, z, sx, sy, sz, yaw]);
  }

  flushBatches() {
    const transform = new THREE.Object3D();
    const geometries = { tree: new THREE.ConeGeometry(1, 2, 7).toNonIndexed(),
      crown: new THREE.IcosahedronGeometry(1,0), box: new THREE.BoxGeometry(1, 1, 1),
      shade: new THREE.CylinderGeometry(1,1,.025,12),
      roof: new THREE.CylinderGeometry(1,1,1,3).rotateY(Math.PI).rotateX(Math.PI/2) };
    geometries.tree.computeVertexNormals();
    geometries.roof.computeVertexNormals();
    for (const { kind, color, chunk, transforms } of this.batches.values()) {
      const geometry = geometries[kind];
      const mesh = new THREE.InstancedMesh(geometry, this.material(color), transforms.length);
      transforms.forEach(([x, y, z, sx, sy, sz, yaw], i) => {
        transform.position.set(x, y, z);
        transform.scale.set(sx, sy, sz);
        transform.rotation.y = yaw;
        transform.updateMatrix();
        mesh.setMatrixAt(i, transform.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      this.chunkAt(chunk * CHUNK_LENGTH).add(mesh);
    }
    this.batches.clear();
  }

  chunkAt(world) {
    const index = Math.floor(world / CHUNK_LENGTH);
    if (!this.trackChunks.has(index)) {
      const group = new THREE.Group();
      group.userData.start = index * CHUNK_LENGTH;
      this.trackChunks.set(index, group);
      this.scene.add(group);
    }
    return this.trackChunks.get(index);
  }

  makeTrack() {
    const ground = box(this.scene, this.material('#98b681'), 0, -10, -FINISH * WORLD_SCALE / 2,
      900, 1, (FINISH + 3000) * WORLD_SCALE);
    ground.name = 'terrain';
    this.waterGroups = new Map();
    const grass = this.material('#9bb982');
    const holeX = SUB_ROUTE.lane * LANE_SCALE, half = SUB_ROUTE.halfWidth;
    const cavernStart = SUB_ROUTE.entrance - 160, cavernEnd = SUB_ROUTE.landing + 70;
    let previous = cavernEnd;
    const fill = (start, end, x, width) => box(this.scene, grass, x, -1.5,
      -(start + end) * WORLD_SCALE / 2, width, 1, (end - start) * WORLD_SCALE);
    fill(-1500, cavernStart, 0, 900);
    for (const side of [-1,1]) fill(cavernStart, cavernEnd, side * 228, 444);
    this.recoveryBay = new THREE.Group();
    this.scene.add(this.recoveryBay);
    this.hoist = makeHoist(this.recoveryBay, holeX, SUB_ROUTE.outlet*WORLD_SCALE,
      SUB_ROUTE.landing*WORLD_SCALE, half, '#424f62');
    const seabed = this.material('#507f82');
    const cavernZ = -(cavernStart+cavernEnd)*WORLD_SCALE/2;
    const cavernLength = (cavernEnd-cavernStart)*WORLD_SCALE;
    box(this.recoveryBay, seabed, 0, -9.4, cavernZ, 54, .75, cavernLength+30);
    makeReef(this.recoveryBay,holeX,-9,cavernZ,cavernLength);
    // The underside of the water surface masks the dry scenery overhead.
    const surface = new THREE.Mesh(new THREE.PlaneGeometry(50,cavernLength+30),
      new THREE.MeshBasicMaterial({color:'#4c9b9f',side:THREE.BackSide}));
    surface.rotation.x=-Math.PI/2;
    surface.position.set(0,-1.15,cavernZ);
    this.recoveryBay.add(surface);
    const rock = new THREE.IcosahedronGeometry(1, 0);
    for (let i=0; i<36; i++) {
      const stone = new THREE.Mesh(rock, this.material(i%3 ? '#4e8584' : '#60a89e'));
      stone.position.set(holeX+(i%2 ? 1 : -1)*(3+i%5), -8.95, -cavernStart*WORLD_SCALE-i*cavernLength/36);
      stone.scale.set(1, .5+(i%3)*.35, 1.2);
      this.recoveryBay.add(stone);
    }
    for (const { at, halfLength } of SHAFTS) {
      const length = halfLength*WORLD_SCALE;
      for (const side of [-1,1]) for (let i=0; i<8; i++) {
        const unit=(i+.5)/4-1, mat=this.material(i%2 ? '#ffcd64' : '#393c3d');
        box(this.recoveryBay, mat, holeX+unit*half, .018, -at*WORLD_SCALE+side*(length+.1), half/4, .036, .2);
        box(this.recoveryBay, mat, holeX+side*(half+.1), .018, -at*WORLD_SCALE+unit*length, .2, .036, length/4);
      }
    }
    const shaftPool = new THREE.Mesh(new THREE.PlaneGeometry(half*2,half*2),
      new THREE.MeshPhongMaterial({color:'#3d9da9',transparent:true,opacity:.42,depthWrite:false}));
    shaftPool.rotation.x=-Math.PI/2;
    shaftPool.position.set(holeX,-1.15,-SUB_ROUTE.entrance*WORLD_SCALE);
    this.recoveryBay.add(shaftPool);
    for (const slot of WATER_SLOTS) {
      fill(previous, slot.start, 0, 900);
      for (const side of [-1, 1]) fill(slot.start, slot.end, side * 230, 440);
      previous = slot.end;
      const dry = new THREE.Group(), wet = new THREE.Group();
      this.scene.add(dry, wet);
      this.waterGroups.set(slot, { dry, wet });
      const surface = at => shoreHeight(slot, at, WATER_DEPTH);
      const strip = (parent, a, b, left, right, height, color) =>
        parent.add(new THREE.Mesh(ribbon(a, b, left, right, height), typeof color==='string'?this.material(color):color));
      strip(dry, slot.start, slot.end, -10, 10, -1, '#9bb982');
      strip(dry, slot.start, slot.end, -6, 6, 0, this.roadSurface);
      for (const [a, b] of [[slot.start, slot.enter], [slot.leave, slot.end]]) {
        strip(wet, a, b, -10, 10, at => surface(at) - .05, '#b9bb91');
        strip(wet, a, b, -6, 6, surface, '#56606b');
      }
      strip(wet, slot.start, slot.end, -10, 10, WATER_LEVEL, this.lakeSurface);
      strip(wet, slot.start, slot.end, -10, 10, -WATER_DEPTH-1, '#70bd57');
      for (const side of [-1, 1]) {
        strip(dry, slot.start, slot.end, side * 6 - .12, side * 6 + .12, .025, '#fff4dc');
        box(wet, this.material('#bdab81'), side * 10, -2, -(slot.start + slot.end) * .05,
          .3, 2.1, (slot.end - slot.start) * WORLD_SCALE);
        for (let at = slot.start + 12; at < slot.end; at += 28) {
          const point = roadPoint(at, side * 2);
          box(dry, this.material('#fff3d1'), point.x, .035, point.z, .1, .035, 1.25);
          if (at < slot.enter || at > slot.leave) {
            const mark = box(wet, this.material('#fff3d1'), point.x, surface(at) + .045, point.z, .1, .035, 1.25);
            mark.rotation.x = Math.atan((surface(at + 1) - surface(at - 1)) / .2);
          } else if (Math.floor((at - slot.start) / 28) % 3 === 0) {
            const buoy=new THREE.Mesh(new THREE.CylinderGeometry(.19,.34,.56,8),this.material('#eb9860'));
            buoy.position.set(side*7,WATER_LEVEL+.2,point.z);wet.add(buoy);
            const band=new THREE.Mesh(new THREE.CylinderGeometry(.254,.288,.12,8),this.material('#fff1cf'));
            buoy.add(band);
          }
        }
      }
    }
    fill(previous, FINISH + 1500, 0, 900);
    for (let from = -CHUNK_LENGTH; from < FINISH + 180; from += CHUNK_LENGTH) {
      const start = Math.max(-250, from), end = Math.min(FINISH + 180, from + CHUNK_LENGTH);
      const chunk = this.chunkAt(from);
      const cuts = [...WATER_SLOTS.flatMap(slot => [slot.start, slot.end]),
        ...SHAFTS.flatMap(({at,halfLength}) => [at-halfLength,at+halfLength])];
      const edges = [start, ...cuts.filter(at => at > start && at < end).sort((a,b)=>a-b), end];
      for (let i = 1; i < edges.length; i++) {
        const a = edges[i - 1], b = edges[i];
        if (WATER_SLOTS.some(slot => a >= slot.start && a < slot.end)) continue;
        const opening = SHAFTS.some(({at,halfLength}) => a >= at-halfLength && b <= at+halfLength);
        const strips = opening ? [[-6,holeX-half],[holeX+half,6]] : [[-6,6]];
        for (const [left,right] of strips)
          chunk.add(new THREE.Mesh(ribbon(a, b, left, right, 0), this.roadSurface));
        for (const side of [-1, 1]) {
          chunk.add(new THREE.Mesh(ribbon(a,b,side<0?-8.5:6,side<0?-6:8.5,
            (_,x)=>-.04-(Math.abs(x)-6)*.39),this.material('#c3b48c')));
          chunk.add(new THREE.Mesh(ribbon(a, b, side * 6 - .12, side * 6 + .12, .025), this.material('#fff4dc')));
        }
      }
    }
    for (let at = -200; at < FINISH + 175; at += 24) {
      if (WATER_SLOTS.some(slot => at >= slot.start && at <= slot.end)) continue;
      for (const side of [-1, 1]) {
        const line = roadPoint(at, side * 2);
        const kerb = roadPoint(at, side * 6.25);
        if (side < 0 || !SHAFTS.some(s => Math.abs(at-s.at) < s.halfLength+7))
          this.instance('box', '#fff3d1', line.x, 0.035, line.z, 0.10, 0.035, 1.25, roadYaw(at), at);
        this.instance('box', Math.floor(at / 24) % 2 ? '#fff2d7' : '#ec725b',
          kerb.x, 0.015, kerb.z, 0.38, 0.07, 2.4, roadYaw(at), at);
      }
    }
    for (const [start, end] of BRIDGES) {
      const length = (end - start) * WORLD_SCALE;
      const z = -(start + end) * WORLD_SCALE / 2;
      this.scene.add(new THREE.Mesh(ribbon(start,end,-80,80,-.8),this.lakeSurface));
      box(this.scene, this.material('#8894a2'), 0, -0.32, z, 12.9, 0.5, length);
      for (let at = start; at <= end; at += 40) {
        for (const side of [-1, 1]) this.instance('box', '#fcebc8', side * 6.5, 0.8, -at * WORLD_SCALE, 0.22, 1.6, 0.22);
      }
      for (const side of [-1, 1]) {
        box(this.scene, this.material('#f8cf62'), side * 6.5, 1.4, z, 0.24, 0.22, length);
        box(this.scene, this.material('#fcebc8'), side * 6.5, 0.65, z, 0.17, 0.14, length);
      }
    }
    for (const at of RAMPS) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute([
        -4.75, 0.03, 10, 4.75, 0.03, 10, -4.75, FLIGHT_RAMP_HEIGHT, 0,
        4.75, FLIGHT_RAMP_HEIGHT, 0, -4.75, 0.03, 0, 4.75, 0.03, 0,
      ], 3));
      geometry.setIndex([0, 1, 2, 1, 3, 2, 0, 2, 4, 1, 5, 3, 4, 2, 3, 4, 3, 5]);
      geometry.computeVertexNormals();
      const ramp = new THREE.Mesh(geometry, this.material('#f7b947'));
      const rampGroup = new THREE.Group();
      rampGroup.position.set(roadCenter(at), 0, -at * WORLD_SCALE);
      rampGroup.rotation.y = roadYaw(at - 50);
      rampGroup.add(ramp);
      this.scene.add(rampGroup);
      const incline=new THREE.Group();
      incline.position.set(0,FLIGHT_RAMP_HEIGHT+.035,0);
      incline.rotation.x=Math.atan((FLIGHT_RAMP_HEIGHT-.03)/10);
      rampGroup.add(incline);
      for(const distance of [2.1,5.1,8.1]) for(const side of [-1,1]){
        const stripe=box(incline,this.material('#fff3d2'),side*1.18,0,distance,2.64,.027,.3);
        stripe.rotation.y=-side*.42;
      }
    }
    this.makeHairpinMarkers();
    const finish = new THREE.Group();
    finish.name = 'finish-arch';
    const finishPoint = roadPoint(FINISH);
    finish.position.set(finishPoint.x, 0, finishPoint.z);
    finish.rotation.y = roadYaw(FINISH);
    this.chunkAt(FINISH).add(finish);
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 2; j++) box(finish, this.material((i + j) % 2 ? '#fff6e0' : '#1d2b3c'),
        -5.5 + i, 0.055, j, 1, 0.05, 1);
    }
    finish.add(this.sign('FINISH', '#fff5d2', '#24364f', 0, 5.2, 0, 7, 1.4));
    for (const side of [-1, 1]) box(finish, this.material('#f7ca51'), side * 5, 2.7, 0, 0.25, 5.4, 0.25);
  }

  makeHairpinMarkers() {
    const { start, end } = HAIRPIN;
    const entry = roadPoint(start - 105, -7.6);
    const sign = this.sign('发卡弯  ↱', '#253c51', '#ffdf81', entry.x, 2.2, entry.z, 3.4, 1);
    this.chunkAt(start).add(sign);
    // Guide dashes sweep from the outside entry to the inside of the corner.
    for (let at = start - 138; at < end - 25; at += 23) {
      const t = THREE.MathUtils.smoothstep(at, start + 5, start + 170);
      const p = roadPoint(at, -3 + 6 * t);
      this.instance('box', t > .95 ? '#ffcf58' : '#97e9e9', p.x, .065, p.z,
        .42, .035, 1.25, roadYaw(at), at);
    }
    for (let at = start + 45; at < end; at += 75) {
      const p = roadPoint(at, -7.2);
      const board = this.sign('❯ ❯', '#354351', '#ffcf58', p.x, 1.3, p.z, 2.2, .85);
      board.rotation.y = roadYaw(at) - .65;
      this.chunkAt(at).add(board);
    }
  }

  makeScenery() {
    for (let at = -160; at < FINISH + 650; at += 47) {
      if (BRIDGES.some(([start, end]) => at > start - 30 && at < end + 30)) continue;
      for (const side of [-1, 1]) {
        // The finish straight runs back beside the approach, 30m to its right.
        if (at > HAIRPIN.start - 700 && side > 0) continue;
        const variation = (Math.sin(at * 1.72 + side * 9) + 1) / 2;
        const x = roadCenter(at) + side * (12 + variation * 17);
        const z = -at * WORLD_SCALE;
        const size = 1.2 + variation;
        this.instance('shade','#829c76',x+.8,-.98,z+.5,size*1.5,1,size);
        this.instance('box','#856d59',x,.25,z,.36,2.5,.36);
        if(Math.sin(at*.003+side)>.58){
          const leaf=at<6000?'#eab464':'#d98662';
          this.instance('crown',leaf,x,1.8*size,z,size*1.35,size*1.5,size*1.22,at);
          this.instance('crown','#d6aa68',x-side*.9,1.25*size,z+.22,size,size,size,at*.7);
        }else{
          this.instance('tree','#467f70',x,1.35*size,z,size*1.35,size*1.7,size*1.35,at);
          this.instance('tree','#70a088',x,2.6*size,z,size,size*1.55,size,at+.35);
        }
        const verge=roadCenter(at)+side*(9.5+variation*2);
        this.instance('crown','#86a674',verge,-.87,z,1.1,.48,.76,at);
        for(let j=0;j<4;j++){
          this.instance('crown',j%2?'#ffdf91':'#fff2c6',verge+Math.sin(at+j)*.78,-.52+Math.sin(j)*.11,
            z+Math.cos(at+j*.9)*.6,.12,.085,.12);
        }
      }
    }
    // Groups of chalets and distant foothills establish scale from the air.
    for(let at=280;at<HAIRPIN.start-700;at+=615){
      const side=Math.sin(at)>0?1:-1;
      for(let j=0;j<2;j++){
        const x=side*(23+8*j), z=-at*WORLD_SCALE-j*7;
        this.instance('box','#f3d9ad',x,.4,z,4.3,2.8,4);
        this.instance('roof','#b8634e',x,2.27,z,2.9,1.85,4.8);
        this.instance('box','#927765',x+1,2.7,z+.7,.52,1.8,.6);
        for(const dx of [-1.2,1.2]) this.instance('box','#506d73',x+dx,.7,z+2.015,.67,.8,.07);
        this.instance('box','#a38163',x,-.13,z+2.02,.74,1.7,.08);
        this.instance('box','#506d73',x-side*2.16,.68,z,.07,.82,.92);
      }
      this.instance('crown','#9bad91',-side*48,-1.6,-at*WORLD_SCALE,17,8,19,at);
    }
    const balloon=makeBalloon();
    for(const [at,x,y,scale] of [[760,-17,10,1.9],[3890,24,14,2.2],[7170,-23,13,2.1]]){
      const marker=balloon.clone();
      marker.position.set(x,y,-at*WORLD_SCALE);marker.scale.setScalar(scale);
      this.chunkAt(at).add(marker);
    }
  }

  makeTunnels() {
    this.tunnels = [];
    const wall = new THREE.MeshPhongMaterial({ color: '#26374c', side: THREE.DoubleSide, shininess: 5 });
    const ribGeometry = archGeometry(6.65, 3.2, 0.35, 0.18);
    const portalGeometry = archGeometry(6.8, 3.2, 1.1, 0.9);
    for (const [start, end] of TUNNELS) {
      const tunnel = new THREE.Group();
      tunnel.position.set(roadCenter(start), 0, -start * WORLD_SCALE);
      const length = (end - start) * WORLD_SCALE;
      tunnel.add(new THREE.Mesh(roofGeometry(length), wall));
      for (const side of [-1, 1]) {
        box(tunnel, wall, side * 7.1, 1.6, -length / 2, 0.6, 3.2, length);
        box(tunnel, this.material('#e9bd60', true), side * 6.7, 0.35, -length / 2, 0.07, 0.07, length);
      }
      for (let distance = 0; distance <= length; distance += 6) {
        const rib = new THREE.Mesh(ribGeometry, this.material('#496179'));
        rib.position.z = -distance;
        tunnel.add(rib);
        for (const side of [-1, 1]) {
          box(tunnel, this.material('#fff0b9', true), side * 6.5, 3.0, -distance - 0.8, 0.13, 0.22, 1.1);
        }
      }
      for (const distance of [0, length]) {
        const portal = new THREE.Mesh(portalGeometry, this.material('#f4c268'));
        portal.position.z = -distance;
        tunnel.add(portal);
      }
      const materials = new Map();
      tunnel.traverse(object => {
        if (!object.isMesh) return;
        if (!materials.has(object.material)) materials.set(object.material, object.material.clone());
        object.material = materials.get(object.material);
      });
      tunnel.userData.materials = [...materials.values()];
      this.scene.add(tunnel);
      this.tunnels.push(tunnel);
    }
  }

  sign(label, background, foreground, x, y, z, width, height) {
    const surface = wx.createCanvas();
    surface.width = 512;
    surface.height = 128;
    const context = surface.getContext('2d');
    context.fillStyle = background;
    context.fillRect(0, 0, 512, 128);
    context.fillStyle = foreground;
    context.font = 'bold 48px sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(label, 256, 64);
    const texture = new THREE.CanvasTexture(surface);
    texture.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
    mesh.position.set(x, y, z);
    mesh.userData.sign = { surface, label };
    this.scene.add(mesh);
    return mesh;
  }

  updateSign(mesh, label, background, foreground) {
    const { surface } = mesh.userData.sign;
    const context = surface.getContext('2d');
    context.fillStyle = background;
    context.fillRect(0, 0, surface.width, surface.height);
    context.fillStyle = foreground;
    context.font = 'bold 48px sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(label, surface.width / 2, surface.height / 2);
    mesh.userData.sign.label = label;
    mesh.material.map.needsUpdate = true;
  }

  makeGates() {
    this.gateMarkers = [];
    const fruitModels = makeFruitModels(color => this.material(color));
    const arrow = new THREE.BufferGeometry();
    arrow.setAttribute('position', new THREE.Float32BufferAttribute([
      -0.65, 0, 0.30, 0, 0, -0.40, 0.65, 0, 0.30,
      0.43, 0, 0.48, 0, 0, 0.02, -0.43, 0, 0.48,
    ], 3));
    arrow.setIndex([0, 1, 4, 0, 4, 5, 1, 2, 3, 1, 3, 4]);
    for (const gate of GATES) {
      const x = roadCenter(gate.at);
      const z = -gate.at * WORLD_SCALE;
      const posts=[-1,1].map(side=>box(this.scene, this.material('#f5c14e'), x + side * 5.4, 2.8, z, 0.3, 5.6, 0.3));
      const header = this.sign('', '#fff4d5', '#287750', x, 5.3, z, 7, 1.4);
      const choices = LANES.map(lane => {
        const label = this.sign('', '#f0d49a', '#244837', x + lane * LANE_SCALE, 1.5, z, 2.1, 0.7);
        const patch = box(this.scene, this.material('#88d47f'), x + lane * LANE_SCALE, 0.06, z + 3, 2.5, 0.06, 9);
        const fruit = new THREE.Group();
        fruit.position.set(x + lane * LANE_SCALE, 2.35, z);
        const models = Object.fromEntries(FRUITS.map(item => [item.id, fruitModels[item.id].clone()]));
        const pad = new THREE.Mesh(ribbon(gate.at - 260, gate.at,
          lane * LANE_SCALE - 1.2, lane * LANE_SCALE + 1.2, 0.065),
        new THREE.MeshBasicMaterial({ color: '#a2f3aa', transparent: true, opacity: 0.18, depthWrite: false }));
        const chevrons = new THREE.Group();
        const arrowMaterial = new THREE.MeshBasicMaterial({ color: '#d6ffbb', transparent: true,
          opacity: 0.8, depthWrite: false, side: THREE.DoubleSide });
        for (let at = gate.at - 220; at < gate.at; at += 40) {
          const mesh = new THREE.Mesh(arrow, arrowMaterial);
          const point = roadPoint(at, lane * LANE_SCALE);
          mesh.position.set(point.x, 0.115, point.z);
          mesh.rotation.y = roadYaw(at);
          chevrons.add(mesh);
        }
        this.scene.add(fruit, pad, chevrons);
        return { label, patch, fruit, models, pad, chevrons, arrowMaterial };
      });
      this.gateMarkers.push({ header, choices, posts, lift:0 });
    }
  }

  updateGateGuidance(game) {
    const upcoming = game.state === 'race' ? game.upcomingGate() : null;
    this.gateMarkers.forEach((marker, index) => {
      const gate = game.gates[index];
      const success = game.gateFeedback && game.gateFeedback.index === index && game.gateFeedback.hit;
      const active = upcoming === gate || (game.state === 'race' && success);
      const aligned = Math.abs(game.lane - gate.lane) < 0.3;
      marker.pad.visible = marker.chevrons.visible = Boolean(active);
      marker.pad.material.opacity = success ? game.gateFeedback.time * 0.2 : aligned ? 0.23 : 0.13;
      marker.arrowMaterial.opacity = 0.7 + Math.sin(game.elapsed * 4) * 0.12;
      marker.fruit.visible = !game.gatesDone[index];
    });
  }

  makeObstacles() {
    const templates = [false, true].map(big => {
      const group = new THREE.Group();
      if (big) {
        box(group, this.material('#ee8358'), 0, 0.85, 0, 2.4, 1.25, 0.55);
        for (const x of [-0.8, 0, 0.8]) {
          const stripe = box(group, this.material('#fff1bd'), x, 0.85, 0.29, 0.28, 1.1, 0.03);
          stripe.rotation.z = -0.4;
        }
        for (const side of [-1, 1]) box(group, this.material('#344257'), side * 0.85, 0.15, 0, 0.45, 0.3, 0.85);
      } else {
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 1.3, 12), this.material('#f59e47'));
        barrel.position.y = 0.65;
        group.add(barrel);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.22, 12), this.material('#fff4cf'));
        band.position.y = 0.8;
        group.add(band);
      }
      // The physics body rotates about its centre of mass, not the road surface.
      const centerHeight = big ? 0.75 : 0.65;
      group.children.forEach(child => { child.position.y -= centerHeight; });
      return group;
    });
    this.obstacleMeshes = Array.from({ length: OBSTACLE_COUNT }, () => {
      const group = new THREE.Group();
      group.add(templates[0].clone(), templates[1].clone());
      this.scene.add(group);
      return group;
    });
  }

  resetLayout(obstacles, gates, waters) {
    this.waters = waters;
    this.obstacleMeshes.forEach((mesh, index) => {
      const item = obstacles[index];
      const point = roadPoint(item.at, item.lane * LANE_SCALE);
      const depth = waters.some(slot => item.at >= slot.enter && item.at <= slot.leave) ? WATER_DEPTH : 0;
      mesh.position.set(point.x, (item.big ? .75 : .65) - depth, point.z);
      mesh.rotation.set(0, roadYaw(item.at), 0);
      mesh.userData.big = item.big;
      mesh.children[0].visible = !item.big;
      mesh.children[1].visible = item.big;
    });
    this.gateMarkers.forEach((marker, index) => {
      const gate = gates[index];
      marker.lift=0;
      this.updateSign(marker.header, gate.fruit.english, '#fff4d5', '#287750');
      marker.choices.forEach((choice, laneIndex) => {
        const target = LANES[laneIndex] === gate.lane;
        this.updateSign(choice.label, gate.choices[laneIndex].name, target ? '#b2ec97' : '#f0d49a', '#244837');
        choice.patch.visible = target;
        choice.pad.visible = choice.chevrons.visible = false;
        choice.fruit.clear();
        choice.fruit.add(choice.models[gate.choices[laneIndex].id]);
        choice.fruit.visible = true;
        if (target) Object.assign(marker, { pad: choice.pad, chevrons: choice.chevrons,
          arrowMaterial: choice.arrowMaterial, fruit: choice.fruit });
      });
    });
  }

  makeCar() {
    this.vehicle=makeAmphibiousVehicle(color=>this.material(color));
    this.car=this.vehicle.root;
    this.submarine=makeSubmarine(this.car);
    this.deepColor=new THREE.Color('#276b82');
    this.chassis=new THREE.Group();
    this.car.remove(this.vehicle.body);
    this.vehicle.body.position.y=-.65;
    this.chassis.position.y=.65;
    this.chassis.add(this.vehicle.body);this.car.add(this.chassis);
    this.wheels=this.vehicle.wheels.map(wheel=>({steering:wheel.pivot,spin:wheel.spin,front:wheel.z<0}));
    this.flames=[];
    for(const side of [-1,1]){
      const flame=new THREE.Mesh(new THREE.ConeGeometry(.16,1,8),new THREE.MeshBasicMaterial({color:'#ffc767',transparent:true,opacity:.9}));
      flame.rotation.x=Math.PI/2;flame.position.set(side*.45,.45,1.9);
      this.vehicle.body.add(flame);this.flames.push(flame);
    }
    this.shadow=new THREE.Mesh(new THREE.PlaneGeometry(3.3,3.3),new THREE.MeshBasicMaterial({map:makeSoftDisc(),color:'#293741',transparent:true,opacity:.36,depthWrite:false}));
    this.shadow.rotation.x=-Math.PI/2;this.shadow.scale.set(.8,1.45,1);
    this.scene.add(this.car,this.shadow);
  }

  makeFlightFX(){
    this.flightTrails=[-1,1].map(side=>{
      const geometry=new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(24*3),3).setUsage(THREE.DynamicDrawUsage));
      const line=new THREE.Line(geometry,new THREE.LineBasicMaterial({color:'#8be8ff',transparent:true,opacity:.6,depthWrite:false}));
      line.userData.side=side;line.frustumCulled=false;this.scene.add(line);return line;
    });
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(60*3),3).setUsage(THREE.DynamicDrawUsage));
    this.flightParticles=new THREE.Points(geometry,new THREE.PointsMaterial({color:'#fff1bf',size:.13,transparent:true,opacity:.6,depthWrite:false}));
    this.bubbleSprite=makeSoftDisc(true);
    this.spraySprite=makeSoftDisc();
    this.flightParticles.material.map=this.spraySprite;
    this.flightParticles.frustumCulled=false;this.scene.add(this.flightParticles);
    const sparks = new THREE.BufferGeometry();
    sparks.setAttribute('position', new THREE.BufferAttribute(new Float32Array(16 * 6), 3).setUsage(THREE.DynamicDrawUsage));
    this.driftSparks = new THREE.LineSegments(sparks, new THREE.LineBasicMaterial({ color: '#a9ecff' }));
    this.driftSparks.frustumCulled = false;
    this.car.add(this.driftSparks);
  }

  updateDriftSparks(game) {
    const sparks = this.driftSparks;
    sparks.visible = game.state === 'race' && game.drift.active;
    if (!sparks.visible) return;
    const tier = game.drift.tier;
    sparks.material.color.set(tier === 2 ? '#ffd344' : tier === 1 ? '#63dcff' : '#fff5d6');
    const points = sparks.geometry.attributes.position;
    for (let i = 0; i < points.count / 2; i++) {
      const side = i % 2 ? -1 : 1;
      const age = (i * .317 + game.elapsed * 3.5) % 1;
      const x = side * (1 + age * (.28 + i % 3 * .15));
      const y = .12 + .40 * Math.sin(age * Math.PI);
      const z = 1 + age * (1.1 + tier * .55);
      points.setXYZ(2 * i, x, y, z);
      points.setXYZ(2 * i + 1, x + side * .09, y + .04, z + .16 + tier * .12);
    }
    points.needsUpdate = true;
  }

  makeWaterFX() {
    this.wakes = [-1, 1].map(side => {
      const geometry = new THREE.BufferGeometry();
      const segments = 20;
      const indices = [];
      for (let i = 0; i < segments; i++) {
        const n = i * 2;
        indices.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
      }
      geometry.setIndex(indices);
      geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array((segments + 1) * 6), 3)
        .setUsage(THREE.DynamicDrawUsage));
      const wake = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
        color: '#dffff7', transparent: true, depthWrite: false, side: THREE.DoubleSide,
      }));
      wake.userData.side = side;
      wake.frustumCulled = false;
      this.scene.add(wake);
      return wake;
    });
  }

  updateWaterFX(game, world) {
    const pose = game.waterPose;
    const strength = (pose?.wake || 0) * Math.min(1, game.speed / 130);
    for (const wake of this.wakes) {
      wake.visible = strength > .001;
      if (!wake.visible) continue;
      const stern = clamp(world - 17, pose.slot.enter, pose.slot.leave);
      const length = Math.min(130 * strength, stern - pose.slot.enter);
      const positions = wake.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const along = Math.floor(i / 2) / (positions.count / 2 - 1);
        const spread = along * length * .031 + (i % 2) * (.12 + along * .18);
        const offset = game.lane * LANE_SCALE + wake.userData.side * (1.1 + spread);
        const point = roadPoint(stern - along * length, offset);
        positions.setXYZ(i, point.x, WATER_LEVEL + .045, point.z);
      }
      positions.needsUpdate = true;
      wake.material.opacity = .38 * strength;
    }
    if (!pose || !(strength || pose.spray)) return;
    // Air and water sections are disjoint, so reuse the landing particle buffer.
    const mist = this.flightParticles;
    mist.visible = true;
    mist.material.color.set('#f2ffff');
    mist.material.opacity = .65 * pose.spray + .25 * strength;
    const positions = mist.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const age = (game.elapsed * 1.3 + i * .071) % 1;
      const side = i % 2 ? 1 : -1;
      const point = roadPoint(world + 13 - age * 50,
        game.lane * LANE_SCALE + side * (1.1 + age * (1 + pose.spray * 3)));
      positions.setXYZ(i, point.x, WATER_LEVEL + .12 + Math.sin(age * Math.PI) * (.25 + pose.spray * 1.8), point.z);
    }
    positions.needsUpdate = true;
  }

  updateFlightFX(game,world){
    const pose=game.flightPose,flight=game.flight;
    const color={cyan:'#8be8ff',gold:'#ffd76b',mint:'#9affcf'}[flight?.recipe.trail]||'#8be8ff';
    for(const line of this.flightTrails){
      line.visible=Boolean(flight&&pose.deploy>.1);
      if(!line.visible)continue;
      line.material.color.set(color);line.material.opacity=pose.deploy*.58;
      const positions=line.geometry.getAttribute('position');
      for(let i=0;i<24;i++){
        const age=Math.min(i*.025,flight.elapsed),past=sampleFlight(flight.recipe,flight.elapsed-age,game.speed*WORLD_SCALE);
        const point=roadPoint(world-game.speed*age,game.lane*LANE_SCALE+line.userData.side*(.73+3.05*past.deploy));
        positions.setXYZ(i,point.x,past.height+.85,point.z);
      }positions.needsUpdate=true;
    }
    const dust=this.flightParticles;dust.visible=Boolean(flight&&(pose.impact>0||pose.deploy>.1));
    if(dust.visible){
      const positions=dust.geometry.getAttribute('position');dust.material.color.set(pose.impact>0?'#fff1bf':color);
      dust.material.opacity=pose.impact>0?pose.impact*.6:pose.deploy*(flight.recipe.trail==='gold'?.8:.3);
      for(let i=0;i<60;i++){
        const age=(game.elapsed*1.25+i*.071)%1,angle=i*2.4;
        if(pose.impact>0){
          const radius=(1-pose.impact)*5+.6,point=roadPoint(world,game.lane*LANE_SCALE+Math.cos(angle)*radius);
          positions.setXYZ(i,point.x,.1+Math.sin(age*Math.PI)*pose.impact*.5,point.z+Math.sin(angle)*radius);
        }else{
          const point=roadPoint(world-age*65,game.lane*LANE_SCALE+(i%2?1:-1)*(.8+age*1.2));
          positions.setXYZ(i,point.x,pose.height+.6+Math.sin(i*3.1)*age*.4,point.z);
        }
      }positions.needsUpdate=true;
    }
  }

  updateFlightTargets(game,world){
    for(const [index,marker] of this.gateMarkers.entries()){
      if(!game.gatesDone[index]){
        let lift=0;
        if(game.flightPose.airborne){
          const eta=Math.max(0,game.gates[index].at-world)/Math.max(game.speed,1);
          lift=sampleFlight(game.flight.recipe,game.flight.elapsed+eta).height*game.flightPose.deploy;
        }
        marker.lift=lift;
      }
      marker.header.position.y=5.3+marker.lift;
      for(const post of marker.posts){post.position.y=2.8+marker.lift/2;post.scale.y=1+marker.lift/5.6;}
      for(const choice of marker.choices){choice.fruit.position.y=2.35+marker.lift;choice.label.position.y=1.5+marker.lift;}
    }
  }

  makeOverlay() {
    this.overlayScene = new THREE.Scene();
    this.overlayCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2);
    this.overlayCamera.position.z = 1;
    this.hudTexture = new THREE.CanvasTexture(hudCanvas);
    this.hudTexture.colorSpace = THREE.SRGBColorSpace;
    this.hudTexture.minFilter = THREE.LinearFilter;
    this.hudTexture.generateMipmaps = false;
    const hud = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({
      map: this.hudTexture, transparent: true, depthTest: false, depthWrite: false,
    }));
    hud.renderOrder = 2;
    this.overlayScene.add(hud);
  }

  renderGhost(game, world) {
    const pose = game.state === 'race' && game.replay.ghostAt(game.elapsed);
    if (!pose || pose.world < world - 75 || pose.world > world + 1400) {
      if (this.ghost) this.ghost.root.visible = false;
      return;
    }
    if (!this.ghost) {
      this.ghost = makeRivalKart('#8beaf2');
      this.ghost.wake.visible = false;
      this.ghost.root.traverse(part => {
        if (!part.isMesh) return;
        part.material.color.set('#a9f5ff');
        part.material.transparent = true;
        part.material.opacity = .40;
        part.material.depthWrite = false;
      });
      this.scene.add(this.ghost.root);
    }
    const { root, wing } = this.ghost;
    const point = roadPoint(pose.world, pose.lane * LANE_SCALE);
    root.visible = true;
    root.position.set(point.x, pose.height + .04, point.z);
    root.rotation.set(pose.pitch, roadYaw(pose.world) + pose.yaw, pose.roll, 'YXZ');
    wing.visible = pose.wing > .01;
    wing.scale.x = pose.wing;
  }

  render(game) {
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = false;
    const world = Math.min(game.progress + CAR_DISTANCE, FINISH);
    this.renderGhost(game, world);
    for (const [i, kart] of this.rivalKarts.entries()) {
      const rival = game.rivals[i];
      const gap = rival.world - world;
      kart.root.visible = game.state === 'race' && gap > -45 && gap < 1400 && rival.world < FINISH;
      if (!kart.root.visible) continue;
      const point = roadPoint(rival.world, rival.lane * LANE_SCALE);
      kart.root.position.set(point.x, rival.height + .035, point.z);
      kart.root.rotation.set(rival.pitch,roadYaw(rival.world)+(rival.rail?.yaw || 0),rival.rail?.roll || 0,'YXZ');
      if (kart.submarine) {
        const form = rival.subPose?.form || 0;
        kart.body.scale.setScalar(1-.86*form);
        kart.submarine.sub.visible = form>.005;
        kart.submarine.sub.scale.setScalar(.05+.95*form);
        kart.submarine.rotor.rotation.z = rival.world*WORLD_SCALE*2.7;
      }
      kart.wing.visible = rival.wing > .01;
      kart.wing.scale.x = rival.wing;
      kart.wake.visible = gap > 0 && !rival.flight && !rival.dive && !rival.rail && !rival.wet && rival.height === 0
        && !game.flightPose.airborne && !game.dive && !game.events.onRail && !game.waterPose;
      if (kart.wake.visible) kart.alignWake(rival.world, rival.lane, point);
      const following = game.draft.target === rival;
      kart.wake.material.color.set(following && game.draft.charge >= DRAFT.seconds ? '#ffd457' : '#72dfff');
      kart.wake.material.opacity = following ? .95 : .55;
    }
    const sub = game.subPose;
    const form = sub?.form || 0;
    this.recoveryBay.visible = world >= SUB_ROUTE.entrance-1800 && world <= SUB_ROUTE.landing+300;
    if (this.recoveryBay.visible) this.hoist.update({
      hookY:4.65, jawOpen:1,
      transfer: game.recovered && !game.events.jetUsed ? 1-THREE.MathUtils.smoothstep(world,SUB_ROUTE.landing,SUB_ROUTE.landing+80) : 0,
      ...sub, hatchOpen:game.hatchOpen });
    for (const chunk of this.trackChunks.values()) {
      const start = chunk.userData.start;
      chunk.visible = start + CHUNK_LENGTH >= world - 400 && start <= world + 2600;
    }
    for (const [slot, groups] of this.waterGroups) {
      const near = world >= slot.start - 2500 && world <= slot.end + 400;
      const active = this.waters.includes(slot);
      groups.wet.visible = near && active;
      groups.dry.visible = near && !active;
    }
    let elevation = 0;
    let pitch = 0;
    for (const at of RAMPS) {
      if (world >= at - 100 && world < at) {
        elevation = 0.03 + (world - at + 100) / 100 * (FLIGHT_RAMP_HEIGHT-.03);
        pitch = Math.atan((FLIGHT_RAMP_HEIGHT-.03) / 10);
      }
    }
    if (game.flight) {
      elevation = game.flightPose.height;
      pitch = game.flightPose.pitch;
    }
    const water = game.waterPose;
    if (water) {
      elevation = water.height;
      pitch = water.pitch;
    }
    if (sub) { elevation=sub.height; pitch=sub.pitch; }
    const rail=game.events.railBlend;
    const trackPose=game.events.railPose;
    if(trackPose) elevation=trackPose.height+.14*rail-.11*Math.sin(rail*Math.PI);
    this.vehicle.update({ ...game.flightPose, retract: sub ? form : Math.max(rail,game.flightPose.retract), boat: 0,
      ...water, kind: water ? 'water' : 'flight', module: game.flight?.recipe || game.flights[0],
      distance: game.wheelDistance, time: game.elapsed });
    this.chassis.scale.set(1-.86*form-.24*rail,1-.86*form-.38*rail,1-.86*form-.3*rail);
    this.submarine.sub.visible=form>.001;
    this.submarine.sub.scale.setScalar(.05+.95*form);
    // Shaft-relative propulsion distance excludes the trolley's displacement.
    if (sub) this.submarine.rotor.rotation.z = (world-SUB_ROUTE.entrance
      -(SUB_ROUTE.landing-SUB_ROUTE.outlet)*sub.transfer)*WORLD_SCALE*2.7;
    const position = roadPoint(world, game.lane * LANE_SCALE);
    this.car.position.set(position.x, elevation, position.z);
    if(trackPose){
      this.car.rotation.set(trackPose.pitch,roadYaw(world)+trackPose.yaw,trackPose.roll,'YXZ');
      this.car.translateY(-.07*rail);
    }else{
      this.car.rotation.set(pitch,roadYaw(world)+game.motion.steerYaw,0,'XYZ');
    }
    this.chassis.position.y = 0.65 + game.motion.heave.position;
    this.chassis.rotation.set(game.motion.pitch.position, 0, game.motion.roll.position);
    this.shadow.position.set(this.car.position.x, (water ? Math.max(water.surface, WATER_LEVEL) : 0) + .08, this.car.position.z);
    this.shadow.visible = !sub || sub.transfer > .8;
    this.shadow.material.opacity = Math.max(.045,.4/(1+Math.max(0,elevation)*.25));
    this.shadow.scale.x=.8+game.flightPose.deploy*1.5;
    for (const wheel of this.wheels) {
      wheel.steering.scale.setScalar(1-.86*Math.max(form,rail));
      wheel.spin.rotation.x = -game.wheelDistance / 0.43;
      wheel.steering.rotation.y = wheel.front ? game.motion.steerYaw * 1.2 : 0;
    }
    for (const flame of this.flames) {
      flame.visible = game.state === 'race' && game.speed > 110 && game.flightPose.deploy<.1 && !water?.boat && !sub && !rail;
      flame.scale.y = 0.25 + game.speed / 400 + (game.boost > 0 ? 0.8 : 0);
      flame.material.color.set(game.boost > 0 ? '#77edff' : '#ffc767');
    }
    const rig = game.cameraRig;
    this.camera.position.set(rig.x, 4.5 + rig.elevation + game.motion.heave.position * 0.3, rig.z);
    this.cameraTarget.set(rig.lookX, 1.4 + rig.elevation, rig.lookZ);
    const wet = THREE.MathUtils.smoothstep(-elevation,.6,4.6);
    if (sub) {
      const blend = Math.max(form, sub.wide, THREE.MathUtils.smoothstep(-elevation,0,1));
      const mix = THREE.MathUtils.lerp;
      this.camera.position.x=mix(this.camera.position.x,position.x+2.4-sub.wide*3.2,blend);
      this.camera.position.y=mix(this.camera.position.y,elevation+4.5-wet*2.3+sub.wide,blend);
      this.camera.position.z=mix(this.camera.position.z,position.z+8+sub.wide*2,blend);
      this.cameraTarget.set(mix(this.cameraTarget.x,position.x,blend),
        mix(this.cameraTarget.y,elevation+.85+sub.wide*1.15,blend),
        mix(this.cameraTarget.z,position.z-2+sub.wide*2,blend));
    }
    this.camera.lookAt(this.cameraTarget);
    // The camera crosses each opening naturally. Walls occlude the exterior.
    const cameraWorld = -this.camera.position.z / WORLD_SCALE;
    let tunnelAmount = 0;
    for (const [start, end] of TUNNELS) {
      tunnelAmount = Math.max(tunnelAmount, clamp(Math.min(cameraWorld - start, end - cameraWorld) / 35, 0, 1));
    }
    this.tunnels.forEach((tunnel, i) => {
      const [start, end] = TUNNELS[i];
      const opacity = clamp((550 - (start - world)) / 80, 0, 1);
      tunnel.visible = opacity > 0 && world < end + 200;
      for (const material of tunnel.userData.materials) {
        const transparent = opacity < 1;
        if (material.transparent !== transparent) {
          material.transparent = transparent;
          material.needsUpdate = true;
        }
        material.opacity = opacity;
      }
    });
    this.sun.intensity = 2.0 - tunnelAmount * 1.7;
    this.sky.position.copy(this.camera.position);
    this.sky.visible = !sub || this.camera.position.y > -1.15;
    this.ripples.offset.y=(game.elapsed*.04)%1;
    this.scene.background.set('#e2d4b9');
    if (sub) this.scene.background.lerp(this.deepColor,wet);
    this.scene.fog.color.copy(this.scene.background);
    this.scene.fog.near=THREE.MathUtils.lerp(43,2.2,sub ? wet : 0);
    this.scene.fog.far=THREE.MathUtils.lerp(175,22,sub ? wet : 0);
    this.obstacleMeshes.forEach((mesh, i) => {
      const body = game.physics.bodies[i];
      mesh.position.copy(body.position);
      mesh.quaternion.copy(body.quaternion);
    });
    this.updateGateGuidance(game);
    this.updateFlightTargets(game,world);
    this.updateFlightFX(game,world);
    this.updateDriftSparks(game);
    this.updateWaterFX(game, world);
    this.updateCourseEventArt(game,world);
    this.flightParticles.material.map=sub ? this.bubbleSprite : this.spraySprite;
    if (sub && form > .05 && !sub.docked) {
      const bubbles=this.flightParticles, points=bubbles.geometry.attributes.position;
      bubbles.visible=true;
      bubbles.material.color.set('#caeff3');
      bubbles.material.opacity=.6*form*Math.min(game.speed/45,1);
      for(let i=0;i<points.count;i++) {
        const age=(game.elapsed*.8+i*.163)%1;
        points.setXYZ(i,position.x+Math.sin(i*2+age)*(.15+age*.55),
          elevation+.8+age*1.6,position.z+2+age*3);
      }
      points.needsUpdate=true;
    }
    this.hudTexture.needsUpdate = true;
    this.renderer.info.reset();
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    this.renderer.clearDepth();
    this.renderer.render(this.overlayScene, this.overlayCamera);
  }

  resize(width, height) {
    this.hudTexture.dispose();
    hudCanvas.width = width;
    hudCanvas.height = height;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.hudTexture.needsUpdate = true;
  }
}
