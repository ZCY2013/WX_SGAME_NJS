import * as THREE from 'three';
import { screenCanvas, hudCanvas, PIXEL_RATIO } from './render';
import {
  GATES, FINISH, CAR_DISTANCE, BOOST_SECONDS, RAMPS, BRIDGES, TUNNELS,
  WORLD_SCALE, LANE_SCALE, roadCenter, roadPoint, roadYaw, clamp,
} from './track';
import { FRUITS, LANES, OBSTACLE_COUNT } from './run-layout';
import makeFruitModels from './fruit-models';

const CHUNK_LENGTH = 2000;

function box(parent, material, x, y, z, width, height, depth) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function ribbon(from, to, left, right, height) {
  const positions = [];
  const indices = [];
  const steps = Math.ceil((to - from) / 10);
  for (let i = 0; i <= steps; i++) {
    const world = THREE.MathUtils.lerp(from, to, i / steps);
    const a = roadPoint(world, left);
    const b = roadPoint(world, right);
    positions.push(a.x, height, a.z, b.x, height, b.z);
    if (i < steps) {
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

export default class RaceScene {
  constructor({ renderer } = {}) {
    // r162 identifies WebGL 2 through its global constructor. Some native
    // runtimes omit that constructor, so use their WebGL 1 compatibility path.
    const contextType = typeof WebGL2RenderingContext === 'undefined' ? 'webgl' : 'webgl2';
    const gl = screenCanvas.getContext(contextType, { antialias: true, alpha: false })
      || screenCanvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) throw new Error('此设备无法创建 WebGL，请在支持 WebGL 的微信版本中运行。');
    this.renderer = renderer || new THREE.WebGLRenderer({ canvas: screenCanvas, context: gl, antialias: true });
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
    this.sun = new THREE.DirectionalLight('#fff3d6', 2.1);
    this.sun.position.set(-20, 35, 12);
    this.scene.add(this.sun, new THREE.HemisphereLight('#c4eeff', '#526849', 2.2));
    this.materials = {};
    this.batches = new Map();
    this.trackChunks = new Map();
    this.makeTrack();
    this.makeScenery();
    this.makeTunnels();
    this.makeGates();
    this.makeObstacles();
    this.makeCar();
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

  instance(kind, color, x, y, z, sx, sy, sz, yaw = 0) {
    const chunk = Math.floor(-z / WORLD_SCALE / CHUNK_LENGTH);
    const key = kind + color + chunk;
    if (!this.batches.has(key)) this.batches.set(key, { kind, color, chunk, transforms: [] });
    this.batches.get(key).transforms.push([x, y, z, sx, sy, sz, yaw]);
  }

  flushBatches() {
    const transform = new THREE.Object3D();
    const geometries = { tree: new THREE.ConeGeometry(1, 2, 7),
      hill: new THREE.SphereGeometry(1, 10, 7), box: new THREE.BoxGeometry(1, 1, 1) };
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
    const ground = box(this.scene, this.material('#70bd57'), 0, -1.5, -FINISH * WORLD_SCALE / 2,
      900, 1, (FINISH + 3000) * WORLD_SCALE);
    ground.name = 'terrain';
    for (let from = -CHUNK_LENGTH; from < FINISH + 600; from += CHUNK_LENGTH) {
      const start = Math.max(-250, from), end = Math.min(FINISH + 600, from + CHUNK_LENGTH);
      const chunk = this.chunkAt(from);
      chunk.add(new THREE.Mesh(ribbon(start, end, -6, 6, 0), this.material('#424f62')));
      for (const side of [-1, 1]) {
        chunk.add(new THREE.Mesh(ribbon(start, end, side * 6 - 0.12, side * 6 + 0.12, 0.025), this.material('#fff4dc')));
      }
    }
    for (let at = -200; at < FINISH + 550; at += 24) {
      for (const side of [-1, 1]) {
        const line = roadPoint(at, side * 2);
        const kerb = roadPoint(at, side * 6.25);
        this.instance('box', '#fff3d1', line.x, 0.035, line.z, 0.10, 0.035, 1.25, roadYaw(at));
        this.instance('box', Math.floor(at / 24) % 2 ? '#fff2d7' : '#ec725b',
          kerb.x, 0.015, kerb.z, 0.38, 0.07, 2.4, roadYaw(at));
      }
    }
    for (const [start, end] of BRIDGES) {
      const length = (end - start) * WORLD_SCALE;
      const z = -(start + end) * WORLD_SCALE / 2;
      box(this.scene, this.material('#49b9d5'), 0, -0.8, z, 160, 0.05, length);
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
        -4.75, 0.03, 5, 4.75, 0.03, 5, -4.75, 0.85, 0,
        4.75, 0.85, 0, -4.75, 0.03, 0, 4.75, 0.03, 0,
      ], 3));
      geometry.setIndex([0, 1, 2, 1, 3, 2, 0, 2, 4, 1, 5, 3, 4, 2, 3, 4, 3, 5]);
      geometry.computeVertexNormals();
      const ramp = new THREE.Mesh(geometry, this.material('#f7b947'));
      const rampGroup = new THREE.Group();
      rampGroup.position.set(roadCenter(at), 0, -at * WORLD_SCALE);
      rampGroup.rotation.y = roadYaw(at - 25);
      rampGroup.add(ramp);
      this.scene.add(rampGroup);
      for (const side of [-1, 0, 1]) {
        const stripe = box(rampGroup, this.material('#fff0b3'), side * 2.5, 0.46, 2.5, 0.25, 0.025, 2.6);
        stripe.rotation.x = Math.atan(0.82 / 5);
      }
    }
    const finishX = roadCenter(FINISH);
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 2; j++) box(this.scene, this.material((i + j) % 2 ? '#fff6e0' : '#1d2b3c'),
        finishX - 5.5 + i, 0.055, -FINISH * WORLD_SCALE + j, 1, 0.05, 1);
    }
    this.sign('FINISH', '#fff5d2', '#24364f', finishX, 5.2, -FINISH * WORLD_SCALE, 7, 1.4);
    for (const side of [-1, 1]) box(this.scene, this.material('#f7ca51'), finishX + side * 5, 2.7, -FINISH * WORLD_SCALE, 0.25, 5.4, 0.25);
  }

  makeScenery() {
    for (let at = -160; at < FINISH + 650; at += 52) {
      if (BRIDGES.some(([start, end]) => at > start - 30 && at < end + 30)) continue;
      for (const side of [-1, 1]) {
        const variation = (Math.sin(at * 1.72 + side * 9) + 1) / 2;
        const x = roadCenter(at) + side * (11 + variation * 10);
        const z = -at * WORLD_SCALE;
        const size = 1.2 + variation;
        this.instance('box', '#8a6346', x, 0.8, z, 0.3, 2, 0.3);
        this.instance('tree', '#268b5c', x, 2.2 * size, z, size, size * 1.7, size);
        this.instance('tree', '#63b95c', x, 3.0 * size, z, size * 0.8, size * 1.2, size * 0.8);
        if (at % 104 === 0) this.instance('hill', '#85c57b', side * (33 + variation * 28), 0, z, 14, 10 + variation * 8, 20);
      }
    }
    for (let at = -100; at < FINISH + 1000; at += 350) {
      for (const side of [-1, 1]) {
        this.instance('hill', '#80b3b3', side * 85, 6, -at * WORLD_SCALE, 28, 28, 32);
        this.instance('hill', '#e9f7f7', side * 65, 38, -at * WORLD_SCALE, 8, 2, 3);
      }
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
      for (const side of [-1, 1]) box(this.scene, this.material('#f5c14e'), x + side * 5.4, 2.8, z, 0.3, 5.6, 0.3);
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
      this.gateMarkers.push({ header, choices });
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

  resetLayout(obstacles, gates) {
    this.obstacleMeshes.forEach((mesh, index) => {
      const item = obstacles[index];
      const point = roadPoint(item.at, item.lane * LANE_SCALE);
      mesh.position.set(point.x, item.big ? 0.75 : 0.65, point.z);
      mesh.rotation.set(0, roadYaw(item.at), 0);
      mesh.userData.big = item.big;
      mesh.children[0].visible = !item.big;
      mesh.children[1].visible = item.big;
    });
    this.gateMarkers.forEach((marker, index) => {
      const gate = gates[index];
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
    this.car = new THREE.Group();
    this.chassis = new THREE.Group();
    this.car.add(this.chassis);
    const red = this.material('#e84646');
    box(this.chassis, red, 0, 0.65, 0, 1.8, 0.5, 3.2);
    box(this.chassis, red, 0, 0.9, -0.85, 1.7, 0.25, 1.35);
    box(this.chassis, this.material('#243d53'), 0, 1.15, 0, 1.35, 0.65, 1.35);
    box(this.chassis, red, 0, 1.52, 0.05, 1.45, 0.13, 1.25);
    for (const side of [-1, 1]) {
      box(this.chassis, this.material('#fff0ce'), side * 0.24, 1.035, -0.9, 0.18, 0.025, 1.3);
      box(this.chassis, this.material('#fff0ce'), side * 0.24, 1.60, 0.05, 0.18, 0.025, 1.25);
      box(this.chassis, this.material('#fff0ce'), side * 0.24, 0.92, 1.15, 0.18, 0.025, 0.85);
      box(this.chassis, this.material('#fc5550', true), side * 0.61, 0.78, 1.62, 0.38, 0.18, 0.06);
      box(this.chassis, this.material('#fff8c5', true), side * 0.62, 0.85, -1.62, 0.3, 0.15, 0.05);
      box(this.chassis, this.material('#26364a'), side * 0.62, 1.12, 1.25, 0.1, 0.45, 0.1);
    }
    box(this.chassis, red, 0, 1.36, 1.3, 2.0, 0.12, 0.5);
    this.wheels = [];
    for (const x of [-0.98, 0.98]) {
      for (const z of [-0.95, 1.02]) {
        const steering = new THREE.Group();
        steering.position.set(x, 0.43, z);
        const spin = new THREE.Group();
        steering.add(spin);
        this.car.add(steering);
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.32, 14), this.material('#202c3b'));
        wheel.rotation.z = Math.PI / 2;
        spin.add(wheel);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.34, 10), this.material('#e6c76b'));
        hub.rotation.z = Math.PI / 2;
        spin.add(hub);
        this.wheels.push({ steering, spin, front: z < 0 });
      }
    }
    this.flames = [];
    for (const side of [-1, 1]) {
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1, 8), new THREE.MeshBasicMaterial({ color: '#ffc767', transparent: true, opacity: 0.9 }));
      flame.rotation.x = Math.PI / 2;
      flame.position.set(side * 0.45, 0.45, 1.9);
      this.chassis.add(flame);
      this.flames.push(flame);
    }
    this.chassis.children.forEach(child => { child.position.y -= 0.65; });
    this.chassis.position.y = 0.65;
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24),
      new THREE.MeshBasicMaterial({ color: '#1b3029', transparent: true, opacity: 0.25, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.scale.set(0.8, 1.45, 1);
    this.scene.add(this.car, this.shadow);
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
    this.windPositions = new Float32Array(18 * 6 * 3);
    this.windColors = new Float32Array(18 * 6 * 4);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.windPositions, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('tint', new THREE.BufferAttribute(this.windColors, 4).setUsage(THREE.DynamicDrawUsage));
    this.wind = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'attribute vec4 tint; varying vec4 vTint; void main(){ vTint=tint; gl_Position=vec4(position,1.0); }',
      fragmentShader: 'varying vec4 vTint; void main(){ gl_FragColor=vTint; }',
    }));
    this.wind.frustumCulled = false;
    this.wind.renderOrder = 1;
    this.overlayScene.add(this.wind);
  }

  updateWind(game, tunnelAmount) {
    const intensity = clamp((game.speed - 90) / 185, 0, 1);
    this.wind.visible = game.state === 'race' && intensity > 0;
    if (!this.wind.visible) return;
    const boost = clamp(Math.min((BOOST_SECONDS - game.boost) / 0.16, game.boost / 0.32), 0, 1);
    let vertex = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const phase = (game.progress / (118 + i * 11) + i * 0.618 + (side > 0 ? 0.31 : 0)) % 1;
        const travel = phase * (0.32 + 0.68 * phase);
        const x = side * (0.56 + travel * 0.57);
        const slope = Math.sin(i * 2.4 + side) * 1.25;
        const y = slope * Math.abs(x);
        const tailX = side * Math.max(0.56, Math.abs(x) - (0.06 + intensity * 0.13 + boost * 0.1));
        const tailY = slope * Math.abs(tailX);
        const width = (0.002 + intensity * 0.003) * travel;
        const opacity = clamp((intensity + boost * 0.18 - i * 0.10) * 4, 0, 1)
          * clamp(Math.min(phase / 0.2, (1 - phase) / 0.15), 0, 1)
          * (0.25 + intensity * 0.45) * (1 - tunnelAmount * 0.3);
        for (const [px, py, alpha] of [[tailX, tailY, 0], [x, y - width, opacity], [x, y + width, opacity],
          [tailX, tailY, 0], [x, y + width, opacity], [tailX, tailY, 0]]) {
          this.windPositions.set([px, py, 0], vertex * 3);
          this.windColors.set([1 - boost * 0.35, 0.96, 1, alpha], vertex * 4);
          vertex++;
        }
      }
    }
    this.wind.geometry.attributes.position.needsUpdate = true;
    this.wind.geometry.attributes.tint.needsUpdate = true;
  }

  render(game) {
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = false;
    const world = Math.min(game.progress + CAR_DISTANCE, FINISH);
    for (const chunk of this.trackChunks.values()) {
      const start = chunk.userData.start;
      chunk.visible = start + CHUNK_LENGTH >= world - 400 && start <= world + 2600;
    }
    let elevation = 0;
    let pitch = 0;
    for (const at of RAMPS) {
      if (world >= at - 50 && world < at) {
        elevation = 0.03 + (world - at + 50) / 50 * 0.82;
        pitch = Math.atan(0.82 / 5);
      }
    }
    if (game.jump > 0) {
      const flight = 1 - game.jump / 1.15;
      elevation = Math.sin(Math.PI * flight) * 2.5 + 0.85 * (1 - flight);
      pitch = Math.cos(Math.PI * flight) * 0.15;
    }
    const position = roadPoint(world, game.lane * LANE_SCALE);
    this.car.position.set(position.x, elevation, position.z);
    this.car.rotation.y = roadYaw(world) + game.motion.steerYaw;
    this.car.rotation.x = pitch;
    this.chassis.position.y = 0.65 + game.motion.heave.position;
    this.chassis.rotation.set(game.motion.pitch.position, 0, game.motion.roll.position);
    this.shadow.position.set(this.car.position.x, 0.08, this.car.position.z);
    this.shadow.material.opacity = 0.25 - elevation * 0.045;
    for (const wheel of this.wheels) {
      wheel.spin.rotation.x = -game.progress * WORLD_SCALE / 0.43;
      wheel.steering.rotation.y = wheel.front ? game.motion.steerYaw * 1.2 : 0;
    }
    for (const flame of this.flames) {
      flame.visible = game.state === 'race' && game.speed > 110;
      flame.scale.y = 0.25 + game.speed / 400 + (game.boost > 0 ? 0.8 : 0);
      flame.material.color.set(game.boost > 0 ? '#77edff' : '#ffc767');
    }
    const rig = game.cameraRig;
    this.camera.position.set(rig.x, 4.5 + game.motion.heave.position * 0.3, -world * WORLD_SCALE + rig.distance);
    this.cameraTarget.set(rig.lookX, 1.4, -world * WORLD_SCALE - rig.lookDistance);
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
    this.sun.intensity = 2.1 - tunnelAmount * 1.8;
    this.scene.background.set('#8ddbf3');
    this.scene.fog.color.copy(this.scene.background);
    this.obstacleMeshes.forEach((mesh, i) => {
      const body = game.physics.bodies[i];
      mesh.position.copy(body.position);
      mesh.quaternion.copy(body.quaternion);
    });
    this.updateGateGuidance(game);
    this.updateWind(game, tunnelAmount);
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
