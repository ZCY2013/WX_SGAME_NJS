import * as THREE from 'three';
import { makeVehicle } from './vehicle';
import { compose, sample, random, SPEED, RAMP_HEIGHT, clamp } from './sequence';

const $ = id => document.getElementById(id);
const names = { straight:'折叠直翼',swept:'后掠翼',delta:'三角翼',glide:'长时滑翔',arc:'高抛跃升',cyan:'冰蓝喷焰',gold:'金色星尾',mint:'薄荷气流' };
const colors = {cyan:'#89dff2',gold:'#edbd53',mint:'#7bdbb0'};
const params = new URLSearchParams(location.search);
let seed = Number(params.get('seed') || 20261117) >>> 0, count = clamp(Number(params.get('count')) || 2,1,3);
let randomMode=params.has('seed'), custom={duration:4.8,height:8,wing:'straight',profile:'glide',trail:'cyan'};
let plan, time=0, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches, rate=1, cameraMode='chase', previous=0, currentState;
let renderer, scene, camera, vehicle, course, sun, shadow, trails, particles, rings=[], cameraReady=false;
const cameraTarget = new THREE.Vector3(), look = new THREE.Vector3(), cameraPosition = new THREE.Vector3();

function mat(color, options={}) { return new THREE.MeshStandardMaterial({color,roughness:.85,...options}); }
function box(parent,color,x,y,z,w,h,d) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));mesh.position.set(x,y,z);mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function dispose(group) {
  const geometries=new Set(),materials=new Set();
  group.traverse(object=>{if(object.geometry)geometries.add(object.geometry);if(object.material)materials.add(object.material);});
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());scene.remove(group);
}
function init() {
  renderer=new THREE.WebGLRenderer({canvas:$('world'),antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();scene.background=new THREE.Color('#c9e4dc');scene.fog=new THREE.Fog('#c9e4dc',95,230);
  camera=new THREE.PerspectiveCamera(48,1,.1,400);
  scene.add(new THREE.HemisphereLight('#effeff','#6d8459',2.4));
  sun=new THREE.DirectionalLight('#fff6db',3);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:110});sun.shadow.bias=-.001;sun.shadow.normalBias=.06;
  scene.add(sun,sun.target);
  vehicle=makeVehicle();scene.add(vehicle.root);
  shadow=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({color:'#355747',transparent:true,opacity:.18,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;scene.add(shadow);
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(140*3),3));
  particles=new THREE.Points(geometry,new THREE.PointsMaterial({color:'#fff1ad',size:.14,transparent:true,opacity:.7,depthWrite:false}));
  particles.frustumCulled=false;scene.add(particles);
  trails=new THREE.Group();
  for(const side of [-1,1]) {
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(26*3),3));
    const line=new THREE.Line(geometry,new THREE.LineBasicMaterial({color:colors.cyan,transparent:true,opacity:.55,depthWrite:false}));line.userData.side=side;line.frustumCulled=false;trails.add(line);
  }
  scene.add(trails);
  new ResizeObserver(resize).observe($('viewport'));
  rebuild();resize();requestAnimationFrame(frame);
}

function makeCourse() {
  if(course)dispose(course);course=new THREE.Group();scene.add(course);rings=[];
  const length=plan.total*SPEED+160, middle=-(length-100)/2;
  box(course,'#a4bf83',0,-.48,middle,240,.8,length+150);
  box(course,'#687b79',0,-.045,middle,11,.12,length);
  for(const side of [-1,1]) {
    box(course,'#f6efca',side*5.15,.026,middle,.14,.04,length);
    box(course,'#d5cdae',side*6.4,-.06,middle,2,.08,length);
  }
  const stripeGeo=new THREE.BoxGeometry(.10,.035,2.5),stripeMat=mat('#e7e7ca');
  const stripes=new THREE.InstancedMesh(stripeGeo,stripeMat,Math.ceil(length/8)*2),matrix=new THREE.Object3D();let index=0;
  for(let at=-65;at<length-65;at+=8)for(const side of [-1,1]){matrix.position.set(side*1.8,.035,-at);matrix.updateMatrix();stripes.setMatrixAt(index++,matrix.matrix);}stripes.count=index;course.add(stripes);
  const rng=random(seed),treeMat=mat('#567c59'),trunkMat=mat('#a18d64');
  const foliage=new THREE.InstancedMesh(new THREE.ConeGeometry(1,2,7),treeMat,160);
  const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.12,.18,1.2,5),trunkMat,160);
  for(let i=0;i<160;i++){
    const side=i%2?1:-1,x=side*(12+rng()*70),z=50-rng()*length,h=1.4+rng()*2.4;
    matrix.position.set(x,h,z);matrix.scale.set(h*.65,h,h*.65);matrix.updateMatrix();foliage.setMatrixAt(i,matrix.matrix);
    matrix.position.set(x,.35,z);matrix.scale.set(1,1,1);matrix.updateMatrix();trunks.setMatrixAt(i,matrix.matrix);
  }course.add(foliage,trunks);
  for(let i=0;i<16;i++){
    const hill=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),mat(i%2?'#8eac7c':'#abc48d'));
    hill.position.set((i%2?1:-1)*(45+rng()*60),-5,30-rng()*length);hill.scale.set(22+rng()*20,10+rng()*12,35+rng()*30);course.add(hill);
  }
  for(const module of plan.modules){
    const z=-module.at,positions=[-4,0,z+10,4,0,z+10,4,RAMP_HEIGHT,z,-4,0,z+10,4,RAMP_HEIGHT,z,-4,RAMP_HEIGHT,z,
      -4,0,z+10,-4,RAMP_HEIGHT,z,-4,0,z,4,0,z+10,4,0,z,4,RAMP_HEIGHT,z,
      -4,0,z, -4,RAMP_HEIGHT,z,4,RAMP_HEIGHT,z,-4,0,z,4,RAMP_HEIGHT,z,4,0,z];
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.computeVertexNormals();
    const ramp=new THREE.Mesh(geometry,mat('#e8b34e',{side:THREE.DoubleSide}));ramp.receiveShadow=true;ramp.castShadow=true;course.add(ramp);
    for(const x of [-3.7,3.7]){
      const line=box(course,'#fff3b9',x,.76,z+5,.12,.04,10);line.rotation.x=Math.atan2(RAMP_HEIGHT,10);
      box(course,'#375950',x*1.5,1.6,z,.08,3.2,.08);
      box(course,module.index%2?'#e99269':'#5c9b8b',x*1.5+.38,2.65,z,.75,.7,.06);
    }
    // Small runway chevrons connect the ramp to its clear landing zone.
    for(let n=0;n<3;n++)for(const side of [-1,1]){
      const mark=box(course,'#fff4ce',side*.4,.04,z+14+n*3,.10,.03,1.1);mark.rotation.y=side*.8;
    }
    for(const u of [.32,.5,.68]){
      const state=sample(plan,module.launch+module.duration*u);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.065,6,36),mat(colors[module.trail],{emissive:colors[module.trail],emissiveIntensity:.18,transparent:true,opacity:.6}));
      ring.position.set(0,state.height+1,-state.distance);course.add(ring);rings.push({ring,at:state.distance});
    }
    const landingZ=-module.land*SPEED;
    for(let n=0;n<4;n++)box(course,'#d9e4b8',0,.025,landingZ-2-n*2.1,8,.025,.65);
  }
}

function rebuild() {
  plan=compose(seed,count,randomMode?undefined:custom);time=0;cameraReady=false;
  makeCourse();syncForm(plan.modules[0]);
  $('seed').textContent=randomMode?`随机 #${seed}`:'自选组合 · 重播保持不变';
  $('recipes').innerHTML=plan.modules.map(m=>`<div class="recipe" data-module="${m.index}"><b>${String(m.index+1).padStart(2,'0')}</b><div><strong>${names[m.profile]} · ${names[m.wing]}</strong><small>${m.duration.toFixed(1)} 秒滞空 / ${m.height.toFixed(1)} 米 / ${names[m.trail]}</small></div></div>`).join('');
  $('timeline-marks').innerHTML=plan.modules.map(m=>`<span style="left:${m.launch/plan.total*100}%;width:${m.duration/plan.total*100}%"></span>`).join('');
  document.querySelectorAll('[data-count]').forEach(button=>button.classList.toggle('selected',+button.dataset.count===count));
  if(randomMode){const url=new URL(location.href);url.searchParams.set('seed',seed);url.searchParams.set('count',count);history.replaceState(null,'',url);}
  else if(location.search)history.replaceState(null,'',location.pathname);
  render(0);updatePlay();
}
function syncForm(recipe){for(const key of ['duration','height','wing','profile','trail'])$(key).value=recipe[key];$('duration-value').textContent=recipe.duration.toFixed(1)+' s';$('height-value').textContent=recipe.height.toFixed(1)+' m';}
function resize(){const {width,height}=$('viewport').getBoundingClientRect();renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();cameraReady=false;render(0);}
function render(dt) {
  currentState=sample(plan,time);const s=currentState,m=s.module;
  vehicle.update(s);vehicle.root.position.z=-s.distance;
  shadow.position.set(0,.023,-s.distance);shadow.scale.set(1.1+s.deploy*1.9,1.9,1);shadow.material.opacity=.16/(1+s.height*.18);
  const mobile=camera.aspect<1.2, distance=mobile?1.22:1;
  if(cameraMode==='side')cameraPosition.set(14*distance,s.height+6.3,-s.distance+8*distance);
  else if(cameraMode==='top')cameraPosition.set(7*distance,s.height+19,-s.distance+9*distance);
  else cameraPosition.set(7*distance,s.height+6.2,-s.distance+12.5*distance);
  look.set(0,s.height+.65,-s.distance-1.5);
  const blend=cameraReady&&dt>0?1-Math.exp(-dt*7):1;
  camera.position.lerp(cameraPosition,blend);cameraTarget.lerp(look,blend);camera.lookAt(cameraTarget);cameraReady=true;
  sun.position.set(-18,32,-s.distance+18);sun.target.position.set(0,0,-s.distance);
  for(const {ring,at} of rings){ring.material.opacity=at<s.distance?.16:.6;ring.rotation.z=s.time*.12;}
  trails.visible=s.deploy>.1;
  for(const line of trails.children){
    line.material.color.set(colors[m.trail]);line.material.opacity=.45*s.deploy;
    const attribute=line.geometry.getAttribute('position');
    for(let i=0;i<26;i++){
      const past=sample(plan,Math.max(m.launch,s.time-i*.025));
      attribute.setXYZ(i,line.userData.side*(.73+3.05*past.deploy),past.height+.9,-past.distance+.55);
    }attribute.needsUpdate=true;
  }
  const particlePosition=particles.geometry.getAttribute('position');
  particles.material.color.set(s.impact>0?'#fff0c9':colors[m.trail]);
  particles.visible=s.deploy>.1||s.impact>0;
  for(let i=0;i<140;i++){
    const age=(s.time*1.25+i*.071)%1,side=i%2?1:-1;
    if(s.impact>0){const radius=(1-s.impact)*6+1;particlePosition.setXYZ(i,Math.cos(i*2.4)*radius*(.4+i%7/10),.06+Math.sin(age*Math.PI)*s.impact*.55,-m.land*SPEED+Math.sin(i*2.4)*radius);}
    else particlePosition.setXYZ(i,side*(.8+age*1.3)+Math.sin(i*1.8)*.18,s.height+.55+Math.sin(i*3.1)*age*.4,-s.distance+1+age*7);
  }particlePosition.needsUpdate=true;particles.material.opacity=s.impact>0?s.impact*.7:s.deploy*(m.trail==='gold'?.75:.3);
  renderer.render(scene,camera);
  $('phase').textContent=s.label;$('leg').textContent=`${String(m.index+1).padStart(2,'0')} / ${String(count).padStart(2,'0')}`;
  $('altitude').innerHTML=`${s.height.toFixed(1)} <em>m</em>`;$('airtime').innerHTML=`${s.airTime.toFixed(1)} <em>s</em>`;
  $('caption').textContent=s.airborne?`${names[m.wing]} / ${names[m.trail]} · 滞空 ${m.duration.toFixed(1)} 秒`:s.phase==='landing'?'轮胎触地 · 机翼收回车身':'红色小赛车 · 下一段，继续出发';
  $('timeline').value=Math.round(time/plan.total*1000);$('clock').textContent=`${time.toFixed(1)} / ${plan.total.toFixed(1)} s`;
  document.querySelectorAll('.recipe').forEach((node,i)=>node.classList.toggle('active',i===m.index));
}
function frame(now){const dt=Math.min((now-previous)/1000||0,.05);previous=now;if(playing&&!document.hidden){time+=dt*rate;if(time>plan.total){if($('auto-random').checked)shuffle();else{time=0;cameraReady=false;}}}render(dt);requestAnimationFrame(frame);}
function updatePlay(){$('play').textContent=playing?'Ⅱ 暂停':'▶ 播放';$('play').setAttribute('aria-label',playing?'暂停播放':'继续播放');}
function shuffle(){const old=seed;seed=(Date.now()^Math.floor(Math.random()*4294967296))>>>0;if(seed===old)seed=(seed+1)>>>0;randomMode=true;rebuild();}
$('play').onclick=()=>{playing=!playing;updatePlay();};
$('replay').onclick=()=>{time=0;playing=true;cameraReady=false;updatePlay();render(0);};
$('slow').onclick=()=>{rate=rate===1?.5:1;$('slow').setAttribute('aria-pressed',rate===.5);};
$('random').onclick=shuffle;
$('timeline').addEventListener('input',()=>{playing=false;time=+$('timeline').value/1000*plan.total;cameraReady=false;updatePlay();render(0);});
for(const key of ['duration','height','wing','profile','trail'])$(key).addEventListener('input',()=>{
  custom={duration:+$('duration').value,height:+$('height').value,wing:$('wing').value,profile:$('profile').value,trail:$('trail').value};randomMode=false;rebuild();
});
document.querySelectorAll('[data-count]').forEach(button=>button.onclick=()=>{count=+button.dataset.count;rebuild();});
document.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{cameraMode=button.dataset.view;cameraReady=false;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('selected',b===button));render(0);});
try { init(); window.flightDemo={
  get state(){return {...currentState,playing,rate,cameraMode};},get plan(){return plan;},renderer,
  seek(value){playing=false;time=clamp(value,0,plan.total);cameraReady=false;updatePlay();render(0);},
  reseed(value,n=count){seed=value>>>0;count=clamp(n,1,3);randomMode=true;rebuild();},
};} catch(error){$('error').hidden=false;$('error').textContent='演示暂时无法加载：'+error.message;console.error(error);}
