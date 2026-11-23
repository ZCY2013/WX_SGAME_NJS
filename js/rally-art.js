import * as THREE from 'three';

// Paint once into native offscreen canvases. These textures also work offline on WebGL 1.
function paint(width, height, draw) {
  const canvas = wx.createCanvas();
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function polygon(ctx, color, points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i=1; i<points.length; i++) ctx.lineTo(...points[i]);
  ctx.closePath();
  ctx.fill();
}

function noise(seed) {
  let state = seed;
  return () => {
    state = (Math.imul(state,1664525)+1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function makeAlpineSky() {
  const map = paint(2048,1024,(ctx,w,h) => {
    const random = noise(571);
    const gradient = ctx.createLinearGradient(0,h*.13,0,h*.58);
    for (const [at,color] of [[0,'#438aac'],[.42,'#86c2d1'],[.69,'#d8dcbe'],[.86,'#f9d9ae'],[1,'#f4b897']])
      gradient.addColorStop(at,color);
    ctx.fillStyle=gradient; ctx.fillRect(0,0,w,h);
    const sunX=w*.795, sunY=406;
    const glow=ctx.createRadialGradient(sunX,sunY,5,sunX,sunY,108);
    glow.addColorStop(0,'#fff4cbe0'); glow.addColorStop(1,'#fff0b800');
    ctx.fillStyle=glow; ctx.fillRect(sunX-108,sunY-108,216,216);
    ctx.fillStyle='#fff0c5'; ctx.beginPath(); ctx.arc(sunX,sunY,21,0,Math.PI*2); ctx.fill();
    for (let i=0;i<48;i++) {
      const x=random()*w, y=290+random()*162, width=15+random()*77;
      polygon(ctx,'rgba(255,244,222,.72)',[[x-width,y],[x-width*.45,y-2],[x-width*.15,y-6],
        [x+width*.12,y-6],[x+width*.28,y-3],[x+width*.68,y-2],[x+width,y+1],[x-width*.6,y+2]]);
    }
    // A periodic strip of peaks keeps the horizon continuous in every direction.
    for (const layer of [
      {n:23,base:495,relief:68,light:'#b5b0b5',shade:'#9b9caf',snow:'#fae3c9'},
      {n:15,base:517,relief:77,light:'#83a4ad',shade:'#6c8fa0',snow:'#dfddd1'},
      {n:28,base:536,relief:36,light:'#719999',shade:'#648c90'},
    ]) {
      const step=w/layer.n;
      const ridges=Array.from({length:layer.n},()=>({rise:.34+random()*.66,tip:.22+random()*.5}));
      for(let i=-1;i<=layer.n;i++) {
        const {rise,tip}=ridges[(i+layer.n)%layer.n];
        const x=i*step, peak=x+step*tip, top=layer.base-rise*layer.relief, base=layer.base;
        polygon(ctx,layer.light,[[x-step*.4,base],[peak,top],[x+step*1.45,base],[x+step*1.45,h],[x-step*.4,h]]);
        polygon(ctx,layer.shade,[[peak,top],[peak+step*.12,top+(base-top)*.48],
          [peak+step*.06,top+(base-top)*.56],[x+step*.68,base],[x+step*1.45,base]]);
        if(layer.snow && rise>.52) polygon(ctx,layer.snow,[[peak,top],[peak+(x+step*1.45-peak)*.25,top+(base-top)*.25],
          [peak+step*.09,top+(base-top)*.19],[peak+step*.06,top+(base-top)*.32],[peak-step*.01,top+(base-top)*.17],
          [peak-step*.06,top+(base-top)*.26],[peak-(peak-x+step*.4)*.32,top+(base-top)*.32]]);
      }
    }
  });
  map.wrapS=THREE.RepeatWrapping;
  const sky=new THREE.Mesh(new THREE.SphereGeometry(175,48,24),
    new THREE.MeshBasicMaterial({map,side:THREE.BackSide,fog:false,depthWrite:false}));
  sky.renderOrder=-100;
  return sky;
}

export function makeRoadGrain() {
  const texture=paint(128,256,(ctx,w,h)=>{
    const random=noise(254);
    ctx.fillStyle='#616679'; ctx.fillRect(0,0,w,h);
    for(let i=0;i<2800;i++){
      ctx.fillStyle=i%2?'rgba(240,225,202,.09)':'rgba(25,27,41,.12)';
      ctx.fillRect(random()*w,random()*h,1+random()*1.5,1+random()*2.5);
    }
    for(const x of [24,52,81,108]){
      const sheen=ctx.createLinearGradient(x-8,0,x+8,0);
      sheen.addColorStop(0,'rgba(21,27,41,0)');sheen.addColorStop(.5,'rgba(21,27,41,.115)');
      sheen.addColorStop(1,'rgba(21,27,41,0)');ctx.fillStyle=sheen;ctx.fillRect(x-8,0,16,h);
    }
  });
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  return texture;
}

export function makeRippleTexture() {
  const texture=paint(256,256,(ctx,w,h)=>{
    const random=noise(87);
    const blue=ctx.createLinearGradient(0,0,w,0);
    blue.addColorStop(0,'#68c9bd');blue.addColorStop(.22,'#42b8b6');
    blue.addColorStop(.55,'#389fa9');blue.addColorStop(1,'#68c9bd');
    ctx.fillStyle=blue;ctx.fillRect(0,0,w,h);
    for(let i=0;i<90;i++){
      const x=random()*w,y=random()*h,length=2+random()*19;
      for(const offset of [-w,0,w]) polygon(ctx,i%4?'#69c9c188':'#ceebd9bb',
        [[x+offset-length,y],[x+offset,y-1],[x+offset+length*.7,y+.3],[x+offset-length*.45,y+1]]);
    }
  });
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  return texture;
}

export function makeSoftDisc(bubble=false) {
  return paint(64,64,ctx=>{
    const g=ctx.createRadialGradient(32,32,0,32,32,31);
    g.addColorStop(0,bubble?'rgba(212,253,249,.14)':'rgba(255,255,255,.95)');
    g.addColorStop(.72,bubble?'rgba(219,254,253,.36)':'rgba(255,255,255,.68)');
    g.addColorStop(.88,bubble?'rgba(238,255,255,.95)':'rgba(255,255,255,.24)');
    g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
  });
}

export function makeReef(parent, x, depth, centreZ, length) {
  const random=noise(936);
  const light=paint(128,128,(ctx,w,h)=>{
    const wash=ctx.createLinearGradient(0,0,0,h);
    wash.addColorStop(0,'rgba(205,255,224,.22)');wash.addColorStop(.5,'rgba(170,239,220,.09)');
    wash.addColorStop(1,'rgba(170,239,220,0)');ctx.fillStyle=wash;
    polygon(ctx,wash,[[48,0],[78,0],[112,h],[12,h]]);
  });
  const rays=new THREE.InstancedMesh(new THREE.PlaneGeometry(3.3,8),
    new THREE.MeshBasicMaterial({map:light,transparent:true,depthWrite:false,side:THREE.DoubleSide}),9);
  const kelp=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,4),
    new THREE.MeshLambertMaterial({color:'#65bca2',flatShading:true}),88);
  const transform=new THREE.Object3D();
  for(let i=0;i<rays.count;i++){
    transform.position.set(x+(i%2?1:-1)*(3+random()*5),-4.9,centreZ+(random()-.5)*length);
    transform.rotation.set(0,.12,.27);
    transform.updateMatrix();rays.setMatrixAt(i,transform.matrix);
  }
  for(let i=0;i<kelp.count;i+=4){
    const bedX=x+(i%8?1:-1)*(3+random()*5), bedZ=centreZ+(random()-.5)*length;
    for(let j=0;j<4;j++){
      const h=.7+random()*1.2;
      transform.position.set(bedX+(j-1.5)*.21,depth+h*.45,bedZ+random()*.45);
      transform.rotation.set(.12,random()*3,(1.5-j)*.22);
      transform.scale.set(.16,h,.1);
      transform.updateMatrix();kelp.setMatrixAt(i+j,transform.matrix);
    }
  }
  parent.add(rays,kelp);
}

export function makeBalloon() {
  const group=new THREE.Group();
  const profile=[[.32,0],[.47,.48],[1.17,1.42],[1.53,2.27],[1.46,2.94],[1.08,3.53],[.39,3.85],[0,3.91]];
  const segments=14;
  const vertices=[],colors=[];
  for(let i=0;i<segments;i++) for(let j=1;j<profile.length;j++){
    const angle=i*Math.PI*2/segments, next=(i+1)*Math.PI*2/segments;
    const [r0,y0]=profile[j-1], [r1,y1]=profile[j];
    const color=new THREE.Color(j===2?'#f7c477':i%2?'#f6e4c4':'#de7059');
    for(const [r,y,a] of [[r0,y0,angle],[r1,y1,angle],[r0,y0,next],
      [r0,y0,next],[r1,y1,angle],[r1,y1,next]]){
      vertices.push(r*Math.cos(a),y,r*Math.sin(a));colors.push(color.r,color.g,color.b);
    }
  }
  const fabric=new THREE.BufferGeometry();
  fabric.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  fabric.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));fabric.computeVertexNormals();
  group.add(new THREE.Mesh(fabric,new THREE.MeshLambertMaterial({vertexColors:true})));
  const basket=new THREE.Mesh(new THREE.BoxGeometry(.65,.43,.65),new THREE.MeshLambertMaterial({color:'#84634e'}));
  basket.position.y=-.75;group.add(basket);
  const cords=[];
  for(const x of [-.26,.26])for(const z of [-.26,.26])cords.push(x,-.57,z,x*1.1,.15,z*1.1);
  const lines=new THREE.BufferGeometry();
  lines.setAttribute('position',new THREE.Float32BufferAttribute(cords,3));
  group.add(new THREE.LineSegments(lines,new THREE.LineBasicMaterial({color:'#76624d'})));
  return group;
}
