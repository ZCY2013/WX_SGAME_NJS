import * as THREE from 'three';
import { makeVehicle } from './transforming-car';

export function makeAmphibiousVehicle(materialFactory) {
  const car = makeVehicle(materialFactory), hull = new THREE.Group(), props = [];
  car.root.add(hull);
  const red = new THREE.MeshStandardMaterial({ color: '#de4848', roughness: .38, metalness: .12 });
  const keel = new THREE.MeshStandardMaterial({ color: '#8f343a', roughness: .5 });
  const cream = new THREE.MeshStandardMaterial({ color: '#fff1cf', roughness: .5 });
  const dark = new THREE.MeshStandardMaterial({ color: '#294b55', metalness: .3, roughness: .4 });
  const propellerMaterial = new THREE.MeshStandardMaterial({ color: '#a3e0dc', metalness: .35, roughness: .4 });
  const halves = [];
  for (const side of [-1, 1]) {
    const part = new THREE.Group(); hull.add(part);
    const outline = [[0,-3.25],[1.35,-1.3],[1.40,1.8],[0,1.8]];
    const positions = [], indices = [];
    for (const [x,z] of outline) positions.push(side*x, .62, z);
    for (const [x,z] of outline) positions.push(side*x*.62, -.15, z*.9);
    indices.push(0,1,2,0,2,3,4,6,5,4,7,6);
    for (let i=0;i<4;i++) {const n=(i+1)%4;indices.push(i,n,i+4,n,n+4,i+4);}
    if (side > 0) for(let i=0;i<indices.length;i+=3) [indices[i+1],indices[i+2]]=[indices[i+2],indices[i+1]];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));geometry.setIndex(indices);geometry.computeVertexNormals();
    geometry.addGroup(0,6,0);geometry.addGroup(6,indices.length-6,1);
    const shell = new THREE.Mesh(geometry,[red,keel]);shell.castShadow=true;part.add(shell);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(.16,.035,1.1),cream);
    stripe.position.set(side*.23,.645,-2);part.add(stripe);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(.09,.11,2.6),cream);
    rail.position.set(side*1.30,.70,.28);part.add(rail);
    const engine = new THREE.Group();engine.position.set(side*.62,-.03,1.93);part.add(engine);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.25,.055,8,20),dark);engine.add(rim);
    const rotor = new THREE.Group();engine.add(rotor);
    for (let n=0;n<3;n++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(.08,.4,.05),propellerMaterial);
      blade.rotation.z=n*Math.PI*2/3;rotor.add(blade);
    }
    props.push(rotor);halves.push({part,side});
  }
  function update(state) {
    car.update(state.kind === 'flight' ? state : { ...state, deploy: 0, retract: state.gear });
    const d = state.boat;
    if (state.kind === 'water') for (const wheel of car.wheels) {
      wheel.pivot.position.x = wheel.side * (.98 - .63 * state.gear);
      wheel.pivot.position.y = .43 - .12 * state.gear;
    }
    hull.visible = d > 0;
    for (const {part,side} of halves) {
      // Start inside the chassis. Slide the bow forward before the sides open.
      const bow = d * (2 - d);
      part.scale.set(.15 + .85 * d, .12 + .88 * d, .34 + .66 * bow);
      part.rotation.z = side * (1 - d) * .55;
      part.position.set(0, .57 * (1 - d), 0);
    }
    for (const rotor of props) rotor.rotation.z=state.time*40;
    car.root.position.y=.045+state.height+state.squash;
  }
  return { ...car, hull, props, update };
}
