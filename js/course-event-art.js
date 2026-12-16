import * as THREE from 'three';
import { roadPoint, roadYaw, WORLD_SCALE, LANE_SCALE, clamp } from './track';
import { WATER_LEVEL } from './water-motion';
import { FEATURES, railPose, iceEdge, rockPose, truckX, logPose } from './course-events';
import { JET_LANE } from './submarine-motion';

// Positions are in the same track coordinates used by the hit tests.
export function makeCourseEventArt(race) {
  const mat=color=>race.material(color);
  function part(parent,geometry,color,x,y,z){
    const mesh=new THREE.Mesh(geometry,mat(color));
    mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  }
  const box=(p,c,x,y,z,w,h,d)=>part(p,new THREE.BoxGeometry(w,h,d),c,x,y,z);
  const cylinder=(p,c,x,y,z,r,h)=>part(p,new THREE.CylinderGeometry(r,r,h,12),c,x,y,z);
  const stone=new THREE.IcosahedronGeometry(1,0);
  const sites=[];
  function site(at){
    const root=new THREE.Group(), point=roadPoint(at);
    root.position.set(point.x,0,point.z);root.rotation.y=roadYaw(at);
    race.chunkAt(at).add(root);sites.push({at,root});return root;
  }
  function strip(from,to,left,right,y,color){
    const points=[],tri=[];
    const steps=Math.ceil((to-from)/10);
    for(let i=0;i<=steps;i++){
      const at=from+(to-from)*i/steps;
      for(const x of [left(at),right(at)]){const p=roadPoint(at,x);points.push(p.x,y,p.z);}
      const n=i*2;
      if(i<steps)tri.push(n,n+1,n+2,n+1,n+3,n+2);
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));g.setIndex(tri);g.computeVertexNormals();
    race.chunkAt(from).add(new THREE.Mesh(g,mat(color)));
  }
  const rockBank=site(FEATURES.rock), bank=new THREE.Group();
  rockBank.add(bank);
  const bluff=part(bank,stone,'#927c6b',13,1.3,0);bluff.scale.set(5.8,5.3,6.4);
  const rock=part(bank,stone,'#866c60',0,0,0);
  rock.scale.set(1.09,1.05,1.12);
  const chips=[0,1,2,3].map(i=>part(bank,stone,'#b49172',0,0,i*.43-.6));
  chips.forEach((m,i)=>m.scale.setScalar(.14+i*.035));
  const shadow=cylinder(bank,'#4c4550',3.45,.046,0,1.25,.02);

  const crossing=site(FEATURES.truck), truck=new THREE.Group();crossing.add(truck);
  box(crossing,'#b79d75',0,-.65,0,28,1.24,3.1);
  box(truck,'#4a5354',0,.47,0,4.45,.36,1.42);
  box(truck,'#d89b47',1.47,1.05,0,1.15,1.12,1.44);
  box(truck,'#447683',1.48,1.29,0,1.19,.38,1.46);
  for(const z of [-.77,.77])for(const x of [-1.48,1.48]){
    cylinder(truck,'#303944',x,.37,z,.37,.22).rotation.x=Math.PI/2;
  }
  for(const [y,z] of [[.86,-.33],[.86,.33],[1.38,0]]){
    const log=cylinder(truck,'#96694a',-.63,y,z,.34,2.95);log.rotation.z=Math.PI/2;
    cylinder(truck,'#dfb078',-2.11,y,z,.28,.021).rotation.z=Math.PI/2;
  }
  box(truck,'#78583d',-1.95,1.6,0,.06,1.08,.06);
  const cloth=new THREE.BufferGeometry();
  cloth.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-.96,-.27,.06,0,-.52,0],3));
  const flag=new THREE.Mesh(cloth,new THREE.MeshBasicMaterial({color:'#fa3d39',side:THREE.DoubleSide}));
  flag.position.set(-1.95,2.13,0);truck.add(flag);
  const lamps=[];
  for(const side of [-1,1]){
    box(crossing,'#37454b',side*6.9,.83,2,.13,1.8,.13);
    lamps.push(part(crossing,new THREE.SphereGeometry(.27,10,6),'#ffd66e',side*6.9,1.8,2));
  }
  const floatSite=site(FEATURES.log), driftwood=new THREE.Group();floatSite.add(driftwood);
  cylinder(driftwood,'#895e40',0,0,0,.32,3.7).rotation.z=Math.PI/2;
  for(const side of [-1,1]) cylinder(driftwood,'#e1b785',side*1.858,0,0,.28,.025).rotation.z=Math.PI/2;
  cylinder(driftwood,'#8c644b',.67,.25,0,.09,.66).rotation.z=-.57;
  const rings=[-1,1].map(side=>{
    const ring=part(floatSite,new THREE.TorusGeometry(.61,.025,4,22),'#a6e0d7',0,0,0);
    ring.rotation.x=-Math.PI/2;return {ring,side};
  });

  const sockSite=site(FEATURES.wind.start),sock=new THREE.Group();
  box(sockSite,'#dcc8a2',-6.8,3.2,0,.13,6.4,.13);
  sockSite.add(sock);sock.position.set(-6.8,6.33,0);
  for(let i=0;i<5;i++){
    const band=part(sock,new THREE.CylinderGeometry(.54-.072*(i+1),.54-.072*i,.52,10),
      i%2?'#fff1c9':'#ec7656',(i+.5)*.51,0,0);
    band.rotation.z=-Math.PI/2;
  }
  const leaves=Array.from({length:12},(_,i)=>{
    const leaf=part(sockSite,stone,i%2?'#e5ae51':'#b59e53',0,0,0);leaf.scale.set(.15,.035,.085);return leaf;
  });

  const ice=FEATURES.ice;
  strip(ice.start,ice.end,iceEdge,()=>5.78,.055,'#aad4dd');
  const ridge=at=>.3*Math.sin(Math.PI*(at-ice.start)/(ice.end-ice.start));
  strip(ice.start,ice.end,at=>iceEdge(at)-ridge(at),at=>iceEdge(at)+ridge(at),.072,'#f0f2e7');
  for(const x of [2.55,4.1]) strip(ice.start,ice.end,at=>x+.3*Math.sin(at*.018),
    at=>x+.14+.3*Math.sin(at*.018),.065,'#eaf3e7');
  for(let at=ice.start;at<=ice.end;at+=27){
    const p=roadPoint(at,6.8);
    race.instance('crown','#f1f0dc',p.x,.02,p.z,1.05,.45,1.7,at);
  }

  const mine=FEATURES.mine;
  for(const at of [mine.start+46,mine.end-45]){
    const frame=site(at), centre=mine.lane*LANE_SCALE;
    box(frame,'#745742',-6.35,1.55,0,.22,3.1,.3);
    const reach=centre+1.1+6.35;
    box(frame,'#936d4d',-6.35+reach/2,3.04,0,reach,.25,.4);
    box(frame,'#ffe2a0',centre,2.86,0,.35,.13,.27);
  }
  const trackFrame=new THREE.Object3D();
  function trackPoint(at,x,y){
    const pose=railPose(at), centre=roadPoint(at,pose.lane*LANE_SCALE);
    trackFrame.rotation.set(pose.pitch,roadYaw(at)+pose.yaw,pose.roll,'YXZ');
    trackFrame.position.set(centre.x,pose.height+.14,centre.z);
    return new THREE.Vector3(x,y,0).applyQuaternion(trackFrame.quaternion).add(trackFrame.position);
  }
  const trackChunk=race.chunkAt(mine.start);
  const from=mine.start-14,to=mine.end+12;
  for(const side of [-1,1]){
    const samples=[];
    for(let i=0;i<=144;i++)samples.push(trackPoint(from+(to-from)*i/144,side*.95,-.065));
    const rail=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(samples),144,.075,8,false);
    trackChunk.add(new THREE.Mesh(rail,mat('#c9c6b4')));
  }
  const count=Math.ceil((to-from)/12);
  const ties=new THREE.InstancedMesh(new THREE.BoxGeometry(2.52,.12,.25),mat('#986b4b'),count);
  const tieMatrix=new THREE.Matrix4();
  for(let i=0;i<count;i++){
    const point=trackPoint(from+i*12,0,-.15);
    tieMatrix.makeRotationFromQuaternion(trackFrame.quaternion).setPosition(point);
    ties.setMatrixAt(i,tieMatrix);
  }
  trackChunk.add(ties);
  const rubble=site(mine.rubble);
  for(let i=0;i<8;i++){
    const pile=part(rubble,stone,i%2?'#8d7663':'#ae9277',-2.2+Math.sin(i*4)*.57,.23,-1.55+i*.45);
    pile.scale.set(.63,.56+(i%3)*.21,.71);
  }
  const cart=new THREE.Group();race.car.add(cart);
  for(const side of [-1,1]){
    const wall=box(cart,'#ad7954',side*.84,.89,0,.12,.68,2.28);wall.rotation.z=-side*.12;
    box(cart,'#d9ba88',side*.89,1.23,0,.13,.09,2.38);
    for(const z of [-.82,.82]) box(cart,'#505859',side*.91,.91,z,.08,.71,.12);
  }
  box(cart,'#966849',0,.87,1.11,1.72,.68,.14);
  const steelWheels=[];
  for(const side of [-1,1])for(const z of [-.95,1.02]){
    const wheel=cylinder(cart,'#899597',side*.96,.39,z,.32,.2);
    wheel.rotation.z=Math.PI/2;steelWheels.push(wheel);
    cylinder(cart,'#49595b',side*.89,.39,z,.37,.085).rotation.z=Math.PI/2;
  }
  const vent=site(FEATURES.jet);
  const lip=part(vent,new THREE.TorusGeometry(.71,.13,6,18),'#539898',JET_LANE*LANE_SCALE,-8.65,0);
  lip.rotation.x=-Math.PI/2;
  const flowRing = new THREE.TorusGeometry(1.18,.055,5,24);
  for (const lead of [130,65,0]) part(vent,flowRing,'#77eff1',JET_LANE*LANE_SCALE,-5.85,lead*WORLD_SCALE);
  const bubbles=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),
    new THREE.MeshBasicMaterial({color:'#a8f2ed',wireframe:true}),36);vent.add(bubbles);
  const transform=new THREE.Object3D();
  return function update(game,world){
    const events=game.events, time=game.elapsed;
    for(const {at,root} of sites)root.visible=world>at-800 && world<at+180;
    const r=rockPose(events.rockTime,1);
    bank.scale.x=events.side;rock.position.set(r.x,r.y,0);rock.rotation.z=r.rotation;
    shadow.scale.setScalar(r.shadow);
    chips.forEach((m,i)=>{
      const t=clamp((events.rockTime-i*.07)/.8,0,1);
      m.position.x=10.4-5*t;m.position.y=.16+4.6*(1-t*t);
    });
    truck.position.x=truckX(events.truckTime,events.side);
    truck.rotation.y=events.side>0?Math.PI:0;
    flag.rotation.x=Math.sin(time*14)*.16;
    lamps.forEach(l=>l.material=mat(events.truckTime>0 && events.truckTime<4.2 && Math.sin(time*12)>0?'#ffb523':'#8c753f'));
    const log=logPose(time,events.side);
    driftwood.position.set(log.x,WATER_LEVEL+.11+.035*Math.sin(time*2),0);
    driftwood.rotation.y=log.angle;
    for(const {ring,side} of rings){
      ring.position.set(log.x+side*1.75*Math.cos(log.angle),WATER_LEVEL+.035,-side*1.75*Math.sin(log.angle));
      ring.scale.setScalar(.86+.13*Math.sin(time*2+side));
    }
    sock.scale.x=events.windSide;sock.rotation.z=.08*Math.sin(time*4);
    for(let i=0;i<leaves.length;i++){
      const t=(time*.52+i*.217)%1;
      leaves[i].position.set(events.windSide*(t*13-6.5),3+i%5+.25*Math.sin(t*9),-i*2.3);
      leaves[i].rotation.z=t*7;
    }
    const blend=events.railBlend;
    cart.visible=blend>.001;
    if(cart.visible){
      cart.scale.set(.75+.25*blend,blend,.85+.15*blend);
      cart.position.y=.21*(1-blend);
      for(const wheel of steelWheels)wheel.rotation.y=game.wheelDistance/.32;
    }
    vent.visible=Boolean(game.subPose && world<FEATURES.jet+120);
    if(vent.visible){
      for(let i=0;i<bubbles.count;i++){
        const t=(time*.54+i*.173)%1;
        transform.position.set(JET_LANE*LANE_SCALE+Math.sin(i*5+t*4)*(.24+.5*t)-1.2*t*t,
          -8.65+5.4*t,Math.cos(i*3+t*4)*(.35+t*.45));
        transform.scale.setScalar(.045+.085*t);transform.updateMatrix();bubbles.setMatrixAt(i,transform.matrix);
      }
      bubbles.instanceMatrix.needsUpdate=true;bubbles.frustumCulled=false;
    }
  };
}
