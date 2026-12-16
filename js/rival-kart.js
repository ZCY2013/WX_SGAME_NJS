import * as THREE from 'three';
import { DRAFT } from './race-rivals';
import { HAIRPIN, LANE_SCALE, WORLD_SCALE, roadPoint, roadYaw } from './track';

// Batch the fixed bodywork so two opponents add only a few draw calls.
export function makeRivalKart(paint) {
  const root = new THREE.Group();
  const material = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  const parts = [
    [0, .42, 0, 1.68, .36, 2.64, paint],
    [0, .58, -.86, 1.26, .25, 1.14, paint],
    [0, .72, -.85, .24, .04, 1.16, '#fff6d6'],
    [0, .71, .13, .95, .54, .92, '#25394b'],
    [0, .88, 1.24, 2.04, .13, .43, paint],
  ];
  for (const side of [-1, 1]) {
    parts.push([side * .65, .66, 1.23, .11, .4, .17, '#293c4b'],
      [side * .57, .49, 1.34, .32, .14, .06, '#ff7049']);
  }
  const transform = new THREE.Object3D();
  const shell = new THREE.InstancedMesh(new THREE.BoxGeometry(), material, parts.length);
  parts.forEach(([x, y, z, w, h, d, color], i) => {
    transform.position.set(x, y, z);
    transform.scale.set(w, h, d);
    transform.updateMatrix();
    shell.setMatrixAt(i, transform.matrix);
    shell.setColorAt(i, new THREE.Color(color));
  });
  const tire = new THREE.CylinderGeometry(.37, .37, .34, 12).rotateZ(Math.PI / 2);
  const wheels = new THREE.InstancedMesh(tire, new THREE.MeshLambertMaterial({ color: '#29333d' }), 4);
  transform.scale.setScalar(1);
  for (let i = 0; i < 4; i++) {
    transform.position.set(i % 2 ? .86 : -.86, .38, i < 2 ? -.83 : .89);
    transform.updateMatrix();
    wheels.setMatrixAt(i, transform.matrix);
  }
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(.43, 12, 8),
    new THREE.MeshPhongMaterial({ color: '#fff0c9' }));
  helmet.position.set(0, 1.04, .12);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(4.8, .11, .66),
    new THREE.MeshLambertMaterial({ color: paint }));
  wing.position.y = .76;
  root.add(shell, wheels, helmet, wing);

  // Arrows follow the kart and mark the strip the player can actually use.
  const points = [];
  for (let z = DRAFT.near * WORLD_SCALE; z < DRAFT.far * WORLD_SCALE; z += 2.8) {
    const half = DRAFT.width * LANE_SCALE;
    for (const side of [-1, 1]) {
      points.push(side * half, .09, z + .8, side * .35, .09, z, side * half, .09, z + .4);
    }
  }
  const wakeGeometry = new THREE.BufferGeometry();
  const vertices = new THREE.Float32BufferAttribute(points, 3).setUsage(THREE.DynamicDrawUsage);
  wakeGeometry.setAttribute('position', vertices);
  const wake = new THREE.Mesh(wakeGeometry, new THREE.MeshBasicMaterial({
    color: '#71d9ff', transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false,
  }));
  root.add(wake);
  let curved = false;
  function alignWake(world, lane, centre) {
    const onBend = world >= HAIRPIN.start && world <= HAIRPIN.end + DRAFT.far + 10;
    if (!onBend) {
      if (curved) {
        vertices.copyArray(points);
        vertices.needsUpdate = true;
      }
    } else {
      // Draft detection uses track distance; paint the same corridor through the U-turn.
      const yaw = roadYaw(world), cos = Math.cos(yaw), sin = Math.sin(yaw);
      for (let i = 0; i < vertices.count; i++) {
        const at = world - points[3 * i + 2] / WORLD_SCALE;
        const p = roadPoint(at, lane * LANE_SCALE + points[3 * i]);
        const dx = p.x - centre.x, dz = p.z - centre.z;
        vertices.setXYZ(i, cos * dx - sin * dz, .09, sin * dx + cos * dz);
      }
      vertices.needsUpdate = true;
    }
    curved = onBend;
  }
  wake.frustumCulled = false;
  return { root, wing, wake, alignWake };
}
