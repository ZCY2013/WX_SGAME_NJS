import { sampleSubmarine } from '../../js/submarine-motion';
import { makeSubmarine, makeHoist } from '../../js/submarine-model';
import * as THREE from 'three';
import { makeVehicle } from '../../js/transforming-car';

const canvas = document.querySelector('canvas');
const renderer = new THREE.WebGLRenderer({canvas, antialias: true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(48, 1, .1, 180);
const sky = new THREE.Color('#b6e2dc'), sea = new THREE.Color('#246a7d');
scene.background = sky.clone();
scene.fog = new THREE.Fog(sky, 25, 100);
scene.add(new THREE.HemisphereLight('#fff9df', '#96bbab', 2.4));
const sun = new THREE.DirectionalLight('#fff0c7', 2);
sun.position.set(-8, 14, 7);
scene.add(sun);
function mesh(parent, geometry, color, x, y, z) {
  const part = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({color}));
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}
function box(parent, color, x, y, z, width, height, depth) {
  return mesh(parent, new THREE.BoxGeometry(width,height,depth), color, x,y,z);
}
// Square openings at the entrance and exit, with a driveable lane alongside.
const holeX = 3, half = 2.1, entrance = 24, outlet = 58;
const asphalt = '#526575';
let start = -50;
for (const at of [entrance, outlet, 140]) {
  const halfLength = at === outlet ? 3.1 : half;
  const end = at - halfLength;
  box(scene, asphalt, 0,-.16,-(start+end)/2,12,.32,end-start);
  if (at === 140) break;
  for (const [left,right] of [[-6,holeX-half],[holeX+half,6]]) {
    box(scene,asphalt,(left+right)/2,-.16,-at,right-left,.32,2*halfLength);
  }
  for (const sign of [-1,1]) {
    for (let i=0; i<8; i++) {
      const offset = -half + (i+.5)*half/4, color=i%2?'#ffcd64':'#393c3d';
      box(scene,color,holeX+offset,.014,-at+sign*(halfLength+.15),.524,.028,.28);
      box(scene,color,holeX+sign*(half+.15),.014,-at+offset*halfLength/half,.28,.028,halfLength/4);
    }
  }
  start = at + halfLength;
}
// A travelling hoist sets the vehicle down beyond the open shaft.
const landing = outlet + 7;
const hoist = makeHoist(scene, holeX, outlet, landing, half, asphalt);
for (let at=-32;at<115;at+=4) box(scene,'#fff4d1',0,.012,-at,.13,.024,1.8);
for (const sign of [-1,1]) {
  box(scene,'#96b782',sign*32,-.42,-45,52,.6,190);
  for(let i=0;i<22;i++) mesh(scene,new THREE.ConeGeometry(1.25,3.8,6),'#4a8967',sign*(10+i%4),1.6,-i*5);
}
box(scene,'#6ba3a1',0,-9.5,-42,90,1,155);
for(let i=0;i<52;i++) {
  const side=i%2?1:-1;
  const rock=mesh(scene,new THREE.IcosahedronGeometry(.7+i%4*.16,0),'#518388',holeX+side*(4+i%7),-8.9,-12-i*1.3);
  rock.scale.y=.6;
  if(i%3===0) mesh(scene,new THREE.ConeGeometry(.28,2+i%2,5),'#49988b',rock.position.x+.8,-8.2,rock.position.z);
}
const car = makeVehicle();
scene.add(car.root);
const { sub, rotor } = makeSubmarine(car.root);
const bubblePositions = new THREE.BufferAttribute(new Float32Array(45*3),3);
const bubbleGeo = new THREE.BufferGeometry();
bubbleGeo.setAttribute('position',bubblePositions);
const bubbles = new THREE.Points(bubbleGeo,new THREE.PointsMaterial({color:'#dafbfa',size:.10,transparent:true}));
bubbles.frustumCulled=false;
scene.add(bubbles);
const smooth=THREE.MathUtils.smoothstep;
const cruiseSpeed = 6, parkedY = 4.65;
let progress, lane, target, dive, age, clock, paused, drag, speed, returned, rotorAngle, wheelTravel;
function restart(x) {
  progress=0;lane=0;target=x;dive=false;age=0;clock=0;paused=false;
  speed=cruiseSpeed;returned=false;drag=null;rotorAngle=0;wheelTravel=0;
  document.querySelector('#pause').textContent='暂停';
}
document.querySelector('#dive').onclick=()=>restart(holeX);
document.querySelector('#pass').onclick=()=>restart(0);
document.querySelector('#pause').onclick=e=>{paused=!paused;e.target.textContent=paused?'继续':'暂停';};
canvas.onpointerdown=e=>{if(dive)return;drag={x:e.clientX,lane:target};canvas.setPointerCapture(e.pointerId);};
canvas.onpointermove=e=>{if(drag)target=THREE.MathUtils.clamp(drag.lane+(e.clientX-drag.x)*12/canvas.clientWidth,-4.6,4.6);};
canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
window.onkeydown=e=>{if(!dive && ['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();target=THREE.MathUtils.clamp(target+(e.key==='ArrowRight'?3:-3),-4,4);}};
const status=document.querySelector('#phase');
const readout=document.querySelector('#speed');
function draw(dt) {
  if(paused)dt=0;
  clock+=dt;
  let height=0, form=0, pitch=0, label='前方右车道有方格洞';
  let hookY=parkedY, jawOpen=1, transfer=0, hatchOpen=0, wide=0;
  if(!dive){
    lane+=(target-lane)*(1-Math.exp(-6*dt));
    const before=progress;
    speed += (cruiseSpeed-speed)*(1-Math.exp(-1.25*dt));
    progress+=dt*speed;
    wheelTravel+=dt*speed;
    if(before<entrance && progress>=entrance && Math.abs(lane-holeX)<half-.75){
      progress=entrance; dive=true; age=0; drag=null;
    }
    if(progress>entrance)label=returned?'已返回路面 · 可拖动转向':'已绕过方格洞 · 小车继续行驶';
  }
  if(dive){
    age+=dt;
    const pose = sampleSubmarine(age, entrance, outlet, landing);
    ({ speed, progress, transfer, height, form, pitch, jawOpen, hookY, hatchOpen, wide, label } = pose);
    lane+=(holeX-lane)*(1-Math.exp(-4*dt));
    if(pose.done){dive=false;returned=true;target=lane;label='已返回路面 · 可拖动转向';}
  }
  if(returned)transfer=1-smooth(progress,landing,landing+8);
  hoist.update({ hookY, jawOpen, transfer, hatchOpen, form });
  car.update({module:{wing:'straight',trail:'cyan'},deploy:0,retract:form,height,squash:0,pitch,bank:0,distance:wheelTravel,time:clock});
  car.root.position.set(lane,height+.045,-progress);
  car.body.scale.setScalar(1-.86*form);
  for (const wheel of car.wheels) wheel.pivot.scale.setScalar(1 - .86 * form);
  sub.visible=form>.001;
  sub.scale.setScalar(.05+.95*form);
  rotorAngle+=dt*speed*2.7;
  rotor.rotation.z=rotorAngle;
  bubbles.visible=form>.02;
  bubbles.material.opacity=.66*form*Math.min(speed/3,1);
  for(let i=0;i<bubblePositions.count;i++){
    const a=(clock*.72+i*.163)%1;
    bubblePositions.setXYZ(i,lane+Math.sin(i*2+a)*(.15+a*.65),height+.75+a*1.8,-progress+2+a*3.5);
  }
  bubblePositions.needsUpdate=true;
  const wet=smooth(-height,.6,4.6);
  scene.background.copy(sky).lerp(sea,wet);
  scene.fog.color.copy(scene.background);
  camera.position.set(lane*.68+2.4-wide*3.2,height+4.5-wet*2.3+wide,-progress+8+wide*2);
  camera.lookAt(lane,height+.85+wide*1.15,-progress-2+wide*2);
  status.textContent=label;
  readout.textContent=Math.round(speed*3.6)+' km/h';
  renderer.render(scene,camera);
  if(progress>78)restart(target);
}
new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);camera.aspect=canvas.clientWidth/canvas.clientHeight;camera.updateProjectionMatrix();}).observe(canvas);
restart(0);
let last=0;
function frame(now){draw(Math.min(.05,(now-last)/1000));last=now;requestAnimationFrame(frame);}
requestAnimationFrame(frame);
