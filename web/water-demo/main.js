import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeAmphibiousVehicle } from './vehicle';
import { compose, sample, groundHeight, SPEED, clamp } from './sequence';
import { random } from '../flight-demo/sequence';
import { approachSpeed } from '../../js/speed-control';
import { drawWind } from './wind';

const $ = id => document.getElementById(id), params = new URLSearchParams(location.search);
let seed = Number(params.get('seed') || 20261118) >>> 0, mode = params.get('mode') || 'mixed';
if (!['mixed','water','chain'].includes(mode)) mode='mixed';
let plan, time=0, speed=180, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches, rate=1, previous=0, state;
let renderer,scene,camera,sun,vehicle,course,shadow,particles,wakes,trails,ripples=[],cameraReady=false,cameraMode='chase';
let windSpeed=180,boostBlend=0;
const cameraPosition=new THREE.Vector3(),cameraTarget=new THREE.Vector3(),look=new THREE.Vector3();
const windContext=$('wind').getContext('2d');
const mat=(color,options={})=>new THREE.MeshStandardMaterial({color,roughness:.8,...options});
function box(parent,color,x,y,z,w,h,d){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));mesh.position.set(x,y,z);mesh.receiveShadow=true;parent.add(mesh);return mesh;}
function strip(from,to,width,height,color){
  const positions=[],indices=[],steps=Math.max(1,Math.ceil((to-from)/2));
  for(let i=0;i<=steps;i++){const at=from+(to-from)*i/steps,y=height(at);positions.push(-width/2,y,-at,width/2,y,-at);if(i<steps){const n=i*2;indices.push(n,n+1,n+2,n+1,n+3,n+2);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();
  const mesh=new THREE.Mesh(g,mat(color));mesh.receiveShadow=true;course.add(mesh);
}
function release(group){const gs=new Set(),ms=new Set();group.traverse(o=>{if(o.geometry)gs.add(o.geometry);for(const m of [].concat(o.material||[]))ms.add(m);});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());scene.remove(group);}
function batchCourse(){
  const groups=new Map();
  for(const mesh of course.children){
    if(!mesh.isMesh||mesh.isInstancedMesh||mesh.material.transparent)continue;
    const key=mesh.material.color.getHexString()+Object.keys(mesh.geometry.attributes).sort().join(',');
    if(!groups.has(key))groups.set(key,[]);groups.get(key).push(mesh);
  }
  for(const meshes of groups.values()){
    if(meshes.length<2)continue;
    const material=meshes[0].material;
    const geometries=meshes.map(mesh=>{mesh.updateMatrix();return mesh.geometry.clone().applyMatrix4(mesh.matrix);});
    const merged=new THREE.Mesh(mergeGeometries(geometries),material);merged.receiveShadow=true;course.add(merged);
    geometries.forEach(g=>g.dispose());
    for(const mesh of meshes){mesh.geometry.dispose();if(mesh.material!==material)mesh.material.dispose();course.remove(mesh);}
  }
}
function makeCourse(){
  if(course)release(course);course=new THREE.Group();scene.add(course);ripples=[];
  const end=plan.total*SPEED+85,rng=random(seed);
  for(const side of [-1,1])box(course,'#9bbf8f',side*46,1.4,-end/2,68,3,end+160);
  const waters=plan.modules.filter(m=>m.kind==='water');let from=-65;
  for(const m of [...waters,null]){
    const to=m?m.enter*SPEED:end;
    strip(from,to,24,at=>groundHeight(plan,at)-.08,'#a6bf91');
    strip(from,to,11,at=>groundHeight(plan,at)+.025,'#728888');
    for(let at=from+1;at<to-1;at+=7)for(const side of [-1,1]){
      const marker=box(course,'#f2edcc',side*1.82,groundHeight(plan,at)+.045,-at,.11,.028,2.3);
      marker.rotation.x=Math.atan((groundHeight(plan,at+.1)-groundHeight(plan,at-.1))/.2);
    }
    for(const side of [-1,1])for(let at=from;at<to;at+=2){
      const h=groundHeight(plan,at),line=box(course,'#eee8c7',side*5.1,h+.04,-at,.12,.03,2.03);
      line.rotation.x=Math.atan((groundHeight(plan,at+.1)-groundHeight(plan,at-.1))/.2);
    }
    if(m){
      const length=(m.leave-m.enter)*SPEED,center=-(m.enter+m.leave)*SPEED/2;
      box(course,'#65c4ce',0,-.30,center,24,.56,length);
      for(const side of [-1,1]){
        box(course,'#d2c5a4',side*12.3,1.4,center,.5,3.2,length+6);
        for(let at=m.enter*SPEED+6;at<m.leave*SPEED;at+=12){
          box(course,'#f3e7bd',side*9,.05,-at,.15,.10,1.4);
          const buoy=new THREE.Mesh(new THREE.SphereGeometry(.32,12,8),mat('#efb25d'));buoy.position.set(side*7.4,.12,-at);course.add(buoy);
        }
      }
      for(let i=0;i<52;i++){
        const wave=new THREE.Mesh(new THREE.PlaneGeometry(.035+rng()*.07,.6+rng()*1.5),new THREE.MeshBasicMaterial({color:'#defaf4',transparent:true,opacity:.24,depthWrite:false}));
        wave.rotation.x=-Math.PI/2;const x=(rng()-.5)*22,z=-m.enter*SPEED-rng()*length;wave.position.set(x,.025,z);course.add(wave);ripples.push({wave,x,z,phase:rng()*6});
      }
      from=m.leave*SPEED;
    }
  }
  const treeGeometry=new THREE.ConeGeometry(1,3,7),treeMaterial=mat('#61896c');
  const trees=new THREE.InstancedMesh(treeGeometry,treeMaterial,180),dummy=new THREE.Object3D();
  for(let i=0;i<180;i++){const h=1+rng()*1.4;dummy.position.set((i%2?1:-1)*(18+rng()*65),3+h,50-rng()*end);dummy.scale.set(h,h,h);dummy.updateMatrix();trees.setMatrixAt(i,dummy.matrix);}course.add(trees);
  for(const m of plan.modules)if(m.kind==='flight'){
    strip(m.start*SPEED-10,m.start*SPEED,8,at=>3+1.45*(at-m.start*SPEED+10)/10,'#edbd67');
    for(const side of [-1,1])box(course,'#e99869',side*5.8,4.3,-m.start*SPEED,.5,2.6,.12);
  }
  batchCourse();
}
function dynamicGeometry(count){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(count*3),3).setUsage(THREE.DynamicDrawUsage));return g;}
function init(){
  renderer=new THREE.WebGLRenderer({canvas:$('world'),antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();scene.background=new THREE.Color('#c3e4df');scene.fog=new THREE.Fog('#c3e4df',100,280);
  camera=new THREE.PerspectiveCamera(48,1,.1,500);scene.add(new THREE.HemisphereLight('#efffff','#658564',2.4));
  sun=new THREE.DirectionalLight('#fff2d7',2.8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:90});sun.shadow.bias=-.001;scene.add(sun,sun.target);
  vehicle=makeAmphibiousVehicle();scene.add(vehicle.root);
  shadow=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshBasicMaterial({color:'#355c55',transparent:true,opacity:.18,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);
  particles=new THREE.Points(dynamicGeometry(180),new THREE.PointsMaterial({color:'#f2ffff',size:.13,transparent:true,opacity:.7,depthWrite:false}));particles.frustumCulled=false;scene.add(particles);
  wakes=[-1,1].map(side=>{const mesh=new THREE.Mesh(dynamicGeometry(36*6),new THREE.MeshBasicMaterial({color:'#e3fffa',transparent:true,opacity:.48,side:THREE.DoubleSide,depthWrite:false}));mesh.userData.side=side;mesh.frustumCulled=false;scene.add(mesh);return mesh;});
  trails=[-1,1].map(side=>{const line=new THREE.Line(dynamicGeometry(24),new THREE.LineBasicMaterial({color:'#baf4ed',transparent:true,opacity:.35,depthWrite:false}));line.userData.side=side;line.frustumCulled=false;scene.add(line);return line;});
  new ResizeObserver(resize).observe($('viewport'));$('mode').value=mode;rebuild();resize();requestAnimationFrame(frame);
}
function effects(s){
  for(const {wave,x,z,phase} of ripples){wave.position.set(x+Math.sin(s.time*.5+phase)*.18,.03+Math.sin(s.time*1.2+phase)*.012,z);wave.material.opacity=.18+Math.sin(s.time+phase)*.06;}
  for(const wake of wakes){
    wake.visible=s.wake>.001;wake.material.opacity=.38*s.wake;const p=wake.geometry.attributes.position,side=wake.userData.side;
    if (!wake.visible) continue;
    // Only draw the portion of the trail actually travelled on water.
    const stern = Math.max(s.module.enter * SPEED, Math.min(s.distance - 1.7, s.module.leave * SPEED));
    const length = Math.min(13, stern - s.module.enter * SPEED);
    let n=0;for(let i=0;i<36;i++){
      const a=i/36,b=(i+1)/36;
      const point=(u,edge)=>[side*(1.15+u*length*.31+Math.sin(u*15-s.time*5)*.1+edge*(.12+u*.22)),.045+Math.sin(u*10-s.time*4)*.012,-stern+u*length];
      for(const [u,e] of [[a,0],[a,1],[b,0],[a,1],[b,1],[b,0]])p.setXYZ(n++,...point(u,e));
    }p.needsUpdate=true;
  }
  particles.visible=s.wake>0||s.spray>0||s.impact>0;
  const points=particles.geometry.attributes.position;
  for(let i=0;i<180;i++){
    const age=(s.time*1.3+i*.071)%1,side=i%2?1:-1;
    if(s.impact>0){const r=(1-s.impact)*5+.5;points.setXYZ(i,Math.cos(i*2.4)*r,3.1+Math.sin(age*Math.PI)*.4,-s.distance+Math.sin(i*2.4)*r);}
    else points.setXYZ(i,side*(1.1+age*(1+s.spray*3)),.12+Math.sin(age*Math.PI)*(.25+s.spray*1.8),-s.distance-1.3+age*5);
  }points.needsUpdate=true;particles.material.opacity=s.impact>0?s.impact*.6:Math.min(.8,s.spray*.65+s.wake*.25);
  for(const line of trails){line.visible=s.airborne&&s.deploy>.1;if(!line.visible)continue;line.material.opacity=.35*s.deploy;const p=line.geometry.attributes.position;
    for(let i=0;i<24;i++){const past=sample(plan,Math.max(s.module.start,s.time-i*.025));p.setXYZ(i,line.userData.side*(.73+3.05*past.deploy),past.height+.85,-past.distance+.5);}p.needsUpdate=true;}
}
function render(dt){
  state=sample(plan,time);const s=state;vehicle.update(s);vehicle.root.position.z=-s.distance;
  shadow.position.set(0,groundHeight(plan,s.distance)+.05,-s.distance);shadow.scale.set(1.2+s.deploy*1.8,2.1,1);shadow.material.opacity=(.16-s.boat*.08)/(1+Math.max(0,s.height-3)*.15);
  const wide=camera.aspect<1.2?1.32:1;
  if(cameraMode==='side')cameraPosition.set(12*wide,s.height+5.6,-s.distance+6.5*wide);
  else if(cameraMode==='top')cameraPosition.set(6*wide,s.height+20,-s.distance+6*wide);
  else cameraPosition.set(6.5*wide,s.height+6.1,-s.distance+12*wide);
  look.set(0,s.height+.6,-s.distance-1.2);
  const blend=cameraReady&&dt>0?1-Math.exp(-dt*7):1;camera.position.lerp(cameraPosition,blend);cameraTarget.lerp(look,blend);camera.lookAt(cameraTarget);cameraReady=true;
  sun.position.set(-17,33,-s.distance+17);sun.target.position.set(0,0,-s.distance);effects(s);renderer.render(scene,camera);
  const desiredBoost=$('boost').checked?1:0;
  windSpeed+=(speed-windSpeed)*(dt>0?1-Math.exp(-dt*5):1);boostBlend+=(desiredBoost-boostBlend)*(dt>0?1-Math.exp(-dt*4):1);
  drawWind(windContext,$('wind').width,$('wind').height,time,windSpeed,boostBlend,$('wind-on').checked);
  $('phase').textContent=s.label;$('leg').textContent=`${String(s.module.index+1).padStart(2,'0')} / ${String(plan.modules.length).padStart(2,'0')}`;
  $('speed-value').innerHTML=`${Math.round(speed)} <em>km/h</em>`;$('transform').innerHTML=`${Math.round(Math.max(s.boat,s.deploy)*100)} <em>%</em>`;
  $('caption').textContent=s.airborne?'翼尖气流 · 轻柔滑翔':s.boat>.8?'展开船底 · V 形尾浪':s.phase==='exit'?'先放轮 · 再收船壳':'红色小赛车 · 顺坡入水';
  $('timeline').value=Math.round(time/plan.total*1000);$('clock').textContent=`${time.toFixed(1)} / ${plan.total.toFixed(1)} s`;
  document.querySelectorAll('.recipe').forEach((node,i)=>node.classList.toggle('active',i===s.module.index));
}
function rebuild(){
  plan=compose(seed,mode,+$('duration').value);time=0;speed=+$('speed').value;cameraReady=false;makeCourse();
  $('duration-value').textContent=(+$('duration').value).toFixed(1)+' s';$('seed').textContent=`组合 #${seed}`;
  $('recipes').innerHTML=plan.modules.map(m=>`<div class="recipe"><b>${m.index+1}</b><div><strong>${m.kind==='water'?'下坡入水 · 机械快艇':'跳台飞行 · '+({straight:'直翼',swept:'后掠翼',delta:'三角翼'}[m.wing])}</strong><small>${m.duration.toFixed(1)} 秒${m.kind==='water'?'航行 · 出水自动还原':'滞空 · 落地自动收翼'}</small></div></div>`).join('');
  $('timeline-marks').innerHTML=plan.modules.map(m=>`<span style="left:${m.start/plan.total*100}%;width:${(m.end-m.start)/plan.total*100}%;background:${m.kind==='water'?'#68b9c3':'#daa96b'}"></span>`).join('');
  const url=new URL(location.href);url.searchParams.set('seed',seed);url.searchParams.set('mode',mode);history.replaceState(null,'',url);render(0);updatePlay();
}
function resize(){const {width,height}=$('viewport').getBoundingClientRect();renderer.setSize(width,height,false);$('wind').width=Math.round(width);$('wind').height=Math.round(height);camera.aspect=width/height;camera.updateProjectionMatrix();cameraReady=false;render(0);}
function updatePlay(){$('play').textContent=playing?'Ⅱ 暂停':'▶ 播放';}
function shuffle(){const old=seed;seed=(Date.now()^Math.floor(Math.random()*4294967296))>>>0;if(seed===old)seed=(seed+1)>>>0;rebuild();}
function frame(now){const dt=Math.min((now-previous)/1000||0,.05);previous=now;if(playing&&!document.hidden){
  const target=(+$('speed').value+($('boost').checked?60:0))*(1-.24*(state?.boat||0));speed=approachSpeed(speed,target,95,110,dt);
  time+=dt*rate*speed/180;if(time>plan.total){if($('auto-random').checked)shuffle();else{time=0;cameraReady=false;}}
  render(dt);
}requestAnimationFrame(frame);}
$('play').onclick=()=>{playing=!playing;updatePlay();};$('replay').onclick=()=>{time=0;playing=true;cameraReady=false;updatePlay();render(0);};
$('slow').onclick=()=>{rate=rate===1?.5:1;$('slow').setAttribute('aria-pressed',rate===.5);};$('random').onclick=shuffle;
$('timeline').oninput=()=>{playing=false;time=+$('timeline').value/1000*plan.total;cameraReady=false;updatePlay();render(0);};
$('mode').onchange=()=>{mode=$('mode').value;rebuild();};$('duration').oninput=rebuild;
$('speed').oninput=()=>{$('target-speed').textContent=$('speed').value+' km/h';if(!playing){speed=+$('speed').value;render(0);}};
for(const id of ['wind-on','boost'])$(id).onchange=()=>render(playing?1/60:0);
document.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{cameraMode=button.dataset.view;cameraReady=false;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('selected',b===button));render(0);});
document.addEventListener('visibilitychange',()=>{previous=0;});
try{init();window.waterDemo={get state(){return {...state,speed,playing,rate};},get plan(){return plan;},renderer,vehicle,
  seek(value){playing=false;time=clamp(value,0,plan.total);cameraReady=false;updatePlay();render(0);},
  reseed(value,newMode=mode){seed=value>>>0;mode=newMode;$('mode').value=mode;rebuild();},
};}catch(error){$('error').hidden=false;$('error').textContent='展示加载失败：'+error.message;console.error(error);}
