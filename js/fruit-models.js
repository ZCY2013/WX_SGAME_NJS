import * as THREE from 'three';

export default function makeFruitModels(material) {
  const models = {};
  const sphere = new THREE.SphereGeometry(1, 12, 8);
  const ball = (parent, color, x, y, z, sx, sy = sx, sz = sx) => {
    const mesh = new THREE.Mesh(sphere, material(color));
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    parent.add(mesh);
    return mesh;
  };
  const group = id => {
    const model = new THREE.Group();
    model.name = `fruit-${id}`;
    models[id] = model;
    return model;
  };
  const leaf = (parent, y) => {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.18, 6), material('#73553a'));
    stem.position.y = y;
    parent.add(stem);
    const blade = ball(parent, '#398d43', 0.15, y + 0.04, 0, 0.22, 0.045, 0.10);
    blade.rotation.z = 0.35;
  };
  const watermelon = group('watermelon');
  ball(watermelon, '#69b745', 0, 0, 0, 0.56, 0.49, 0.56);
  for (let i = 0; i < 8; i++) {
    const stripe = new THREE.Mesh(new THREE.SphereGeometry(1, 3, 8, i * Math.PI / 4, 0.13), material('#237342'));
    stripe.scale.set(0.565, 0.495, 0.565);
    watermelon.add(stripe);
  }
  const apple = group('apple');
  ball(apple, '#ed4b43', 0, 0, 0, 0.48, 0.44, 0.48);
  leaf(apple, 0.47);
  const orange = group('orange');
  ball(orange, '#ffa52b', 0, 0, 0, 0.47);
  leaf(orange, 0.48);
  const grapes = group('grapes');
  for (const [x, y, z] of [[-0.20, 0.22, 0], [0.20, 0.22, 0], [0, 0.27, -0.21],
    [0, 0.13, 0.24], [-0.15, -0.10, 0], [0.15, -0.10, 0.16], [0, -0.36, 0.07]]) {
    ball(grapes, '#9555c7', x, y, z, 0.205);
  }
  leaf(grapes, 0.56);
  const banana = group('banana');
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.47, 0.22, 0), new THREE.Vector3(-0.30, -0.10, 0),
    new THREE.Vector3(0, -0.22, 0), new THREE.Vector3(0.30, -0.10, 0), new THREE.Vector3(0.47, 0.22, 0),
  ]);
  banana.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.13, 7, false), material('#ffdb4d')));
  ball(banana, '#79633b', -0.47, 0.22, 0, 0.075);
  ball(banana, '#79633b', 0.47, 0.22, 0, 0.075);
  return models;
}
