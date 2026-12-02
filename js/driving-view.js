import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { arenaRadius, worldPoint } from './driving-world.js';

export function createDrivingView(state, createCanvas, background = null) {
  const { mode } = state;
  const scene = new THREE.Scene();
  if (background !== null) scene.background = new THREE.Color(background);
  const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 100);
  camera.position.set(5.4, 25, 19.5);
  camera.lookAt(0, -0.1, 0);
  const sunlight = new THREE.DirectionalLight(0xffeed7, 2.15);
  sunlight.position.set(-6, 12, 5);
  scene.add(sunlight, new THREE.HemisphereLight(0xeaf5fb, 0x516052, 1.8));
  const terrain = state.arena?.terrain;
  const arenaFloor = mode === 'arena' ? new THREE.Group() : null;
  if (arenaFloor) scene.add(arenaFloor);
  const rotor = terrain === 'turntable' ? new THREE.Group() : null;
  const downhill = terrain === 'tilt' ? new THREE.Group() : null;
  const up = new THREE.Vector3(0, 1, 0);
  const normal = new THREE.Vector3();
  const windPaint = terrain === 'wind' ? new THREE.MeshBasicMaterial({ color: 0xd4f6ff, transparent: true, depthWrite: false }) : null;

  const surfaces = new Map();
  function solid(color) {
    if (!surfaces.has(color)) surfaces.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.75 }));
    return surfaces.get(color);
  }

  function box(parent, width, height, depth, color, x, y, z, bevel = 0) {
    const geometry = bevel ? new RoundedBoxGeometry(width, height, depth, 2, bevel) : new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, typeof color === 'number' ? solid(color) : color);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function flat(color) {
    return new THREE.MeshBasicMaterial({ color });
  }

  function sign(text, x, z, width, background, color) {
    const image = createCanvas();
    image.width = 384;
    image.height = 104;
    const ctx = image.getContext('2d');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, 384, 104);
    ctx.font = 'bold 58px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, 192, 55);
    const map = new THREE.CanvasTexture(image);
    map.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, width * 104 / 384), new THREE.MeshBasicMaterial({ map, transparent: true }));
    mesh.position.set(x, 0.052, z);
    mesh.rotation.x = -Math.PI / 2;
    scene.add(mesh);
  }

  const shadeImage = createCanvas();
  shadeImage.width = shadeImage.height = 80;
  const shadeCtx = shadeImage.getContext('2d');
  const gradient = shadeCtx.createRadialGradient(40, 40, 4, 40, 40, 39);
  gradient.addColorStop(0, '#1c28296e');
  gradient.addColorStop(1, '#1c282900');
  shadeCtx.fillStyle = gradient;
  shadeCtx.fillRect(0, 0, 80, 80);
  const shadowSurface = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadeImage), transparent: true, depthWrite: false });

  function shadow(parent, width, depth) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), shadowSurface);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.064;
    parent.add(mesh);
  }

  function grid(width, depth, divisions, tint) {
    const lines = new THREE.GridHelper(width, divisions, tint, tint);
    lines.scale.z = depth / width;
    lines.position.y = 0.012;
    scene.add(lines);
  }

  function rectangle(width, depth, color, trim) {
    box(scene, width + 0.1, 0.41, depth + 0.1, trim, 0, -0.31, 0, 0.095);
    box(scene, width, 0.24, depth, color, 0, -0.12, 0, 0.055);
  }

  function walls(items, color, marker) {
    for (const item of items) {
      const width = item.right - item.left;
      const depth = item.back - item.front;
      const x = (item.left + item.right) / 2;
      const z = (item.front + item.back) / 2;
      box(scene, width, 0.45, depth, color, x, 0.224, z, 0.025);
      box(scene, width * 0.96, 0.054, depth * 0.75, marker, x, 0.47, z);
      if (width >= depth) {
        for (let stripe = item.left + 0.31; stripe < item.right - 0.15; stripe += 0.59) {
          box(scene, 0.14, 0.018, depth * 0.84, color, stripe, 0.503, z).rotation.y = 0.36;
        }
      } else {
        for (let stripe = item.front + 0.32; stripe < item.back - 0.15; stripe += 0.59) {
          box(scene, width * 0.82, 0.018, 0.14, color, x, 0.503, stripe).rotation.y = 0.36;
        }
      }
    }
  }

  function roadDashes(points, color) {
    for (let index = 1; index < points.length; index++) {
      const [fromX, fromZ] = points[index - 1];
      const [toX, toZ] = points[index];
      const length = Math.hypot(toX - fromX, toZ - fromZ);
      for (let dist = 0.24; dist < length - 0.14; dist += 0.64) {
        const t = dist / length;
        const dash = box(scene, 0.061, 0.012, 0.28, color, fromX + (toX - fromX) * t, 0.031, fromZ + (toZ - fromZ) * t);
        dash.rotation.y = Math.atan2(toX - fromX, toZ - fromZ);
      }
    }
  }

  function ring(radius, thickness, color, parent = scene) {
    const mesh = new THREE.Mesh(new THREE.RingGeometry(radius - thickness, radius, 80), flat(color));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.027;
    parent.add(mesh);
    return mesh;
  }

  function decorateCargo() {
    const { width, depth, gates, guide, finish, start, surface, stripe } = state.road;
    rectangle(width, depth, surface, 0x697e69);
    grid(width - 0.2, depth - 0.23, 19, 0xa1a78e);
    for (const x of [-width / 2 + 0.16, width / 2 - 0.16]) {
      box(scene, 0.22, 0.045, depth - 0.19, 0x596d57, x, 0.026, 0);
    }
    const gatePaint = [];
    for (const gate of gates) {
      const surface = flat(0xe9c27a);
      gatePaint.push(surface);
      box(scene, gate.width, 0.019, 0.4, surface, gate.x, 0.022, gate.z);
    }
    walls(state.road.walls, 0x586d67, stripe);
    box(scene, finish.width, 0.022, finish.depth, 0x63a68d, finish.x, 0.021, finish.z);
    for (const side of [-1, 1]) {
      box(scene, finish.width, 0.018, 0.057, 0xc4e2a4, finish.x, 0.035, finish.z + side * (finish.depth / 2 - 0.042));
    }
    roadDashes([[start[0], start[1] - 1.32], ...guide, [finish.x, finish.z + 1.1]], 0xece1b6);
    sign('卸货区', finish.x, finish.z, 2.32, '#cde6ad', '#264a3e');
    return gatePaint;
  }

  function decorateParking() {
    const { width, depth, bay, surface, clean } = state.lot;
    rectangle(width, depth, surface, 0x576b82);
    grid(width - 0.2, depth - 0.2, 19, 0x8e9eb0);
    const centerX = (bay.left + bay.right) / 2;
    const centerZ = (bay.front + bay.back) / 2;
    box(scene, bay.right - bay.left, 0.023, bay.back - bay.front, 0x4e8fa9, centerX, 0.022, centerZ);
    for (const x of [bay.left + 0.09, bay.right - 0.09]) {
      box(scene, 0.075, 0.018, bay.back - bay.front, 0xbbf1fb, x, 0.036, centerZ);
    }
    roadDashes([[centerX, bay.front + 0.12], [centerX, bay.back - 0.14]], 0xaed9e6);
    walls(state.lot.walls.slice(0, 3), 0x5b7187, 0xc6e2ed);
    walls(state.lot.walls.slice(3), 0xac674c, 0xffd68b);
    if (clean) box(scene, bay.right - bay.left - 0.12, 0.017, 0.13, 0xffd48d, centerX, 0.043, bay.back - 0.24);
    sign('目标车位', centerX, bay.back - 0.96, 2.35, '#bde7ef', '#244858');
    for (const side of [-1, 1]) {
      const edge = side < 0 ? bay.left : bay.right;
      for (let x = edge + side * 2.18; Math.abs(x) + 1.58 < width / 2; x += side * 3.8) {
        box(scene, 3.14, 0.02, bay.back - bay.front - 0.19, 0x939da9, x, 0.022, centerZ);
        for (const offset of [-1.54, 1.54]) box(scene, 0.07, 0.026, bay.back - bay.front - 0.17, 0xd9e2e8, x + offset, 0.03, centerZ);
      }
    }
  }

  function decorateArena() {
    const ringRadius = arenaRadius;
    const { surface } = state.arena;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(ringRadius, ringRadius - 0.27, 0.62, 96), solid(0x4b456c));
    base.position.y = -0.31;
    arenaFloor.add(base);
    const disk = new THREE.Mesh(new THREE.CircleGeometry(ringRadius - 0.045, 96), solid(surface));
    disk.rotation.x = -Math.PI / 2;
    disk.position.y = 0.014;
    arenaFloor.add(disk);
    ring(ringRadius - 0.085, 0.23, 0xf0b6c0, arenaFloor);
    ring(ringRadius - 0.7, 0.075, 0xc391b0, arenaFloor);
    ring(ringRadius * 0.52, 0.035, 0xa59ab9, arenaFloor);
    ring(1.28, 0.07, 0xc2b0cd, arenaFloor);
    for (let index = 0; index < 20; index++) {
      const angle = index * Math.PI / 10;
      const radius = ringRadius - 0.42;
      const dash = box(arenaFloor, 0.08, 0.013, 0.41, 0xf8d2d6, Math.sin(angle) * radius, 0.029, Math.cos(angle) * radius);
      dash.rotation.y = angle;
    }
    if (rotor) {
      arenaFloor.add(rotor);
      const reach = ringRadius * 0.535;
      for (let index = 0; index < 8; index++) {
        const angle = index * Math.PI / 4;
        const spoke = box(rotor, 0.31, 0.016, ringRadius * 0.54, index % 2 ? 0xc6a7c3 : 0xffc0a3,
          Math.sin(angle) * reach, 0.039, Math.cos(angle) * reach);
        spoke.rotation.y = angle;
      }
    }
    if (downhill) {
      arenaFloor.add(downhill);
      const arrow = new THREE.Shape();
      arrow.moveTo(-0.14, -0.63);
      arrow.lineTo(0.14, -0.63); arrow.lineTo(0.14, 0.16);
      arrow.lineTo(0.43, 0.16); arrow.lineTo(0, 0.72); arrow.lineTo(-0.43, 0.16);
      arrow.lineTo(-0.14, 0.16); arrow.closePath();
      const shape = new THREE.ShapeGeometry(arrow);
      const paint = flat(0xffdd94);
      for (const x of [-3.7, 0, 3.7]) {
        for (const z of [-2.15, 2.15]) {
          const mesh = new THREE.Mesh(shape, paint);
          mesh.position.set(x, 0.045, z);
          mesh.rotation.x = -Math.PI / 2;
          downhill.add(mesh);
        }
      }
    }
  }

  function makeVehicle(color, type) {
    const group = new THREE.Group();
    const shell = new THREE.Group();
    group.add(shell);
    (arenaFloor || scene).add(group);
    const cargo = type === 'cargo';
    const bumper = type === 'arena';
    const length = cargo ? 2.78 : 2.2;
    const width = bumper ? 1.63 : 1.47;
    shadow(group, width * 1.85, length * 1.5);
    box(shell, width, 0.24, length, 0x39444a, 0, 0.29, 0, 0.08);
    const tireShape = new THREE.CylinderGeometry(0.28, 0.28, 0.21, 16);
    const wheels = [];
    for (const x of [-width / 2 + 0.02, width / 2 - 0.02]) {
      for (const z of [-0.73, 0.72]) {
        const pivot = new THREE.Group();
        pivot.position.set(x, 0.274, z);
        const tire = new THREE.Mesh(tireShape, solid(0x30383b));
        tire.rotation.z = Math.PI / 2;
        pivot.add(tire);
        shell.add(pivot);
        if (z < 0) wheels.push(pivot);
      }
    }
    if (cargo) {
      box(shell, 1.48, 0.69, 0.9, color, 0, 0.7, -0.83, 0.075);
      box(shell, 1.14, 0.24, 0.043, 0x5e8496, 0, 0.81, -1.291, 0.019);
      box(shell, 1.73, 0.2, 1.81, 0x7a7162, 0, 0.46, 0.5, 0.047);
      for (const x of [-0.6, 0.6]) box(shell, 0.042, 0.016, 1.64, 0xc6b79f, x, 0.568, 0.5);
    } else {
      box(shell, width * 0.93, bumper ? 0.38 : 0.5, 1.98, color, 0, 0.53, 0, 0.135);
      box(shell, 0.95, 0.29, 0.96, 0x395265, 0, 0.74, 0.04, 0.065);
      box(shell, 0.81, 0.072, 0.7, color, 0, 0.93, 0.11, 0.05);
      if (bumper) {
        box(shell, 1.64, 0.15, 0.205, 0x39434f, 0, 0.385, -1.08, 0.05);
        box(shell, 1.64, 0.15, 0.205, 0x39434f, 0, 0.385, 1.08, 0.05);
      }
    }
    for (const x of [-width * 0.32, width * 0.32]) {
      box(shell, 0.22, 0.11, 0.047, 0xffe8ab, x, 0.51, -length / 2 - 0.014, 0.024);
      box(shell, 0.19, 0.092, 0.048, 0xd06d60, x, 0.46, length / 2 + 0.006, 0.019);
    }
    return { group, shell, wheels };
  }

  function makeTrailer() {
    const model = new THREE.Group();
    scene.add(model);
    shadow(model, 2.53, 4.35);
    box(model, 1.42, 0.19, 2.72, 0x555c62, 0, 0.28, 0.02, 0.06);
    box(model, 1.36, 0.64, 2.52, 0xcab781, 0, 0.69, 0.03, 0.09);
    box(model, 1.19, 0.048, 2.26, 0xe6d29d, 0, 1.005, 0.03, 0.027);
    box(model, 0.105, 0.107, 0.92, 0x56636a, 0, 0.32, -1.61, 0.025);
    for (const x of [-0.68, 0.68]) {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.224, 14), solid(0x313e44));
      tire.rotation.z = Math.PI / 2;
      tire.position.set(x, 0.27, 0.2);
      model.add(tire);
    }
    for (const offset of [-0.48, 0.48]) box(model, 0.2, 0.11, 0.05, 0xc36959, offset, 0.55, 1.304);
    return model;
  }

  function makeCrate() {
    const model = new THREE.Group();
    scene.add(model);
    box(model, 0.49, 0.42, 0.49, 0x50b5be, 0, 0, 0, 0.044);
    box(model, 0.5, 0.055, 0.5, 0xafe2d9, 0, 0.156, 0, 0.016);
    box(model, 0.16, 0.02, 0.26, 0xffdc95, 0, 0.22, 0, 0.01);
    return model;
  }

  const gatePaint = mode === 'cargo' ? decorateCargo() : [];
  if (mode === 'parking') decorateParking();
  if (mode === 'arena') decorateArena();

  const player = makeVehicle(state.car.color, mode);
  const crateModels = mode === 'cargo' ? state.crates.map(makeCrate) : [];
  const trailerModel = mode === 'parking' ? makeTrailer() : null;
  const reverseGuide = mode === 'parking' ? new THREE.Group() : null;
  if (reverseGuide) {
    scene.add(reverseGuide);
    for (let index = 0; index < 7; index++) {
      box(reverseGuide, 0.06, 0.011, 0.23, flat(0xffedb3), 0, 0.042, 1.57 + index * 0.43);
    }
  }
  const rivalModels = mode === 'arena' ? state.rivals.map(rival => makeVehicle(rival.color, mode)) : [];
  const windStreaks = windPaint ? Array.from({ length: 16 }, () => box(arenaFloor, 0.065, 0.026, 1.15, windPaint, 0, 0.35, 0)) : [];
  const impactRing = mode === 'arena' ? ring(1, 0.09, 0xffe5b4, arenaFloor) : null;
  if (impactRing) {
    impactRing.material.transparent = true;
    impactRing.material.depthWrite = false;
  }

  function renderVehicle(model, pose) {
    const drop = pose.out ? Math.min(14, pose.fall * pose.fall * 7) : 0;
    model.group.position.set(pose.x, -drop, pose.z);
    model.group.rotation.y = -pose.angle;
    model.shell.rotation.z = Math.max(-0.13, Math.min(0.13, pose.turnRate * pose.speed * 0.023)) + (pose.out ? pose.fall * 1.9 : 0);
    model.shell.rotation.x = Math.max(-0.12, Math.min(0.12, pose.acceleration * -0.014)) + (pose.out ? -pose.fall : 0);
    for (const wheel of model.wheels) wheel.rotation.y = -pose.steer * 0.37;
  }

  function draw(renderer, state) {
    const { car } = state;
    renderVehicle(player, car);
    if (mode === 'cargo') {
      state.crates.forEach((crate, index) => {
        const model = crateModels[index];
        const at = crate.loose ? crate : worldPoint(car, crate.x, crate.z);
        model.position.set(at.x, crate.y, at.z);
        model.rotation.set(crate.loose ? (crate.y > 0.24 ? 0.44 : 0.2) : player.shell.rotation.x, -car.angle, crate.loose ? 0.33 : player.shell.rotation.z);
      });
      gatePaint.forEach((surface, index) => surface.color.setHex(index === state.gate ? 0xf7cf83 : index < state.gate ? 0x9dbb92 : 0xc3b890));
    }
    if (mode === 'parking') {
      trailerModel.position.set(state.trailer.x, 0, state.trailer.z);
      trailerModel.rotation.y = -state.trailer.angle;
      reverseGuide.position.copy(trailerModel.position);
      reverseGuide.rotation.y = trailerModel.rotation.y;
    }
    if (mode === 'arena') {
      const { fieldX, fieldZ } = state;
      if (downhill) {
        normal.set(fieldX * 0.16, 1, fieldZ * 0.16).normalize();
        arenaFloor.quaternion.setFromUnitVectors(up, normal);
        downhill.rotation.y = Math.atan2(-fieldX, -fieldZ);
      }
      if (rotor) rotor.rotation.y = state.rotation;
      if (windPaint) {
        windPaint.opacity = Math.min(0.63, state.fieldStrength * 0.21);
        const crosswindWidth = arenaRadius * 1.6;
        windStreaks.forEach((streak, index) => {
          const across = ((index * 3.09) % crosswindWidth) - crosswindWidth / 2;
          const travel = ((state.elapsed * 8.2 + index * 2.21) % (2 * arenaRadius)) - arenaRadius;
          const x = fieldX * travel + fieldZ * across;
          const z = fieldZ * travel - fieldX * across;
          streak.position.set(x, 0.16 + (index % 3) * 0.21, z);
          streak.rotation.y = Math.atan2(fieldX, fieldZ);
          streak.visible = windPaint.opacity > 0.01 && Math.hypot(x, z) < arenaRadius - 0.5;
        });
      }
      state.rivals.forEach((rival, index) => renderVehicle(rivalModels[index], rival));
      impactRing.visible = state.impact > 0;
      impactRing.position.set(state.impactX, 0.049, state.impactZ);
      impactRing.scale.setScalar(0.75 + (0.36 - state.impact) * 3.1);
      impactRing.material.opacity = Math.min(1, state.impact * 2.9);
    }
    renderer.render(scene, camera);
  }

  function resize(width, height) {
    if (!width || !height) return;
    const aspect = width / height;
    const extraDepth = mode === 'cargo' ? state.road.depth - 22.4 : 0;
    const halfHeight = mode === 'arena'
      ? arenaRadius * Math.max(terrain === 'tilt' ? 1.03 : 0.94, 1.14 / aspect)
      : Math.max(mode === 'cargo' ? 11 + extraDepth * 0.43 : 10.35, (9.45 + extraDepth * 0.14) / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
  }

  function dispose() {
    const resources = new Set();
    scene.traverse(object => {
      if (object.geometry) resources.add(object.geometry);
      if (object.material) {
        resources.add(object.material);
        if (object.material.map) resources.add(object.material.map);
      }
    });
    for (const resource of resources) resource.dispose();
  }

  return { draw, resize, dispose };
}
