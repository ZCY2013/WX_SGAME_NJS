import * as THREE from 'three';

function mesh(parent, geometry, color, x, y, z) {
  const part = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({color}));
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}
function box(parent, color, x, y, z, width, height, depth) {
  return mesh(parent, new THREE.BoxGeometry(width,height,depth), color, x,y,z);
}
export function makeHoist(scene, holeX, outlet, landing, half, asphalt) {
  const steel = '#374f5a', yellow = '#ffba46';
  for (const z of [-outlet + 1, -landing - 1]) {
    box(scene, steel, holeX + 3.6, 2.85, z, .44, 5.7, .54);
    box(scene, yellow, holeX + 1.8, 5.7, z, 4.2, .32, .5);
  }
  box(scene, steel, holeX, 5.8, -(outlet + landing)/2, .46, .52, landing-outlet+3);
  const hatch = box(scene, asphalt, holeX, -.18, -outlet, half*2, .32, 6.2);
  const trolley = box(scene, yellow, holeX, 5.45, -outlet, 1.12, .55, .95);
  const cable = box(scene, steel, holeX, 0, -outlet, .09, 1, .09);
  const claw = new THREE.Group();
  scene.add(claw);
  box(claw, steel, 0, 0, 0, 1.75, .28, .64);
  const jaws = [-1, 1].map(side => {
    const arm = new THREE.Group();
    claw.add(arm);
    arm.position.x = side * .75;
    const upper = box(arm, yellow, side*.19, -.39, 0, .24, .93, .52);
    upper.rotation.z = side*.43;
    box(arm, yellow, side*.38, -1.05, 0, .24, .64, .52);
    box(arm, steel, side*.32, -1.36, 0, .34, .3, .9);
    const pin = mesh(arm, new THREE.CylinderGeometry(.19,.19,.62,12), steel, 0, 0, 0);
    pin.rotation.x = Math.PI/2;
    return arm;
  });
  function update({ hookY, jawOpen, transfer, hatchOpen, form=0 }) {
    hatch.position.x=holeX+hatchOpen*(2*half+.08);
    trolley.position.z=-outlet-(landing-outlet)*transfer;
    claw.position.set(holeX,hookY,trolley.position.z);
    const gripWidth=Math.max(1.06*(.05+.95*form), .9*(1-.86*form));
    jaws.forEach((arm,index)=>{
      const side=index?1:-1;
      arm.position.x=side*(.75-(1.06-gripWidth)*(1-jawOpen));
      arm.rotation.z=side*.53*jawOpen;
    });
    const cableTop=trolley.position.y-.25;
    cable.position.set(holeX,(cableTop+hookY)/2,trolley.position.z);
    cable.scale.y=cableTop-hookY;
  }
  return { update, claw, trolley };
}

export function makeSubmarine(parent, paint='#db6146') {
  const sub = new THREE.Group();
  parent.add(sub);
  const hull = mesh(sub,new THREE.SphereGeometry(1,32,18),paint,0,.78,0);
  hull.scale.set(1.06,.84,2.12);
  for(const z of [-1.1,1.1]){
    const strap=mesh(sub,new THREE.TorusGeometry(1,.041,6,24),'#f7cc88',0,.78,z);
    strap.scale.set(.915,.728,1);
  }
  for(const side of [-1,1]) for(const z of [-.72,0,.72]) {
    const rim=mesh(sub,new THREE.CylinderGeometry(.25,.25,.16,16),'#395563',side*.97,.86,z);
    rim.rotation.z=Math.PI/2;
    const port = mesh(sub,new THREE.CylinderGeometry(.19,.19,.14,16),'#93d8df',side*1.015,.86,z);
    port.rotation.z=Math.PI/2;
  }
  box(sub,'#fff0c2',0,1.63,-.1,.48,.48,.85);
  box(sub,'#355866',0,1.99,-.13,.13,.4,.13);
  box(sub,'#f1c065',0,2.16,-.25,.16,.16,.38);
  const rotor = new THREE.Group();
  rotor.position.set(0,.78,2.24);
  sub.add(rotor);
  for(let i=0;i<3;i++){
    const blade=box(rotor,'#ecc565',0,0,0,.12,.90,.08);
    blade.rotation.z=i*Math.PI/3;
  }
  return { sub, rotor };
}
