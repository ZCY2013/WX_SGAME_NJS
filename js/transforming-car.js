import * as THREE from 'three';

export function makeVehicle(materialFactory) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const materials = {};
  const material = color => materials[color] ||= materialFactory ? materialFactory(color) : new THREE.MeshStandardMaterial({ color, roughness: .42, metalness: .08 });
  function box(parent, color, x, y, z, w, h, d) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material(color));
    mesh.position.set(x, y, z); mesh.castShadow = true; parent.add(mesh); return mesh;
  }
  const red = '#dd413a', cream = '#fff0cc', dark = '#243643';
  // Cross-sections describe a rally coupé with a tapered nose and chamfered shoulders.
  // Both stripes follow the same deck profile as the paintwork.
  function coachwork(parent, color, sections, stripes=false) {
    const vertices=[], indices=[];
    for(const [z,w,bottom,top] of sections){
      const bevel=Math.min(.13,(top-bottom)*.28);
      for(const [x,y] of [[-w*.88,bottom],[w*.88,bottom],[w,bottom+bevel],[w,top-bevel],
        [w*.8,top],[-w*.8,top],[-w,top-bevel],[-w,bottom+bevel]]) vertices.push(x,y,z);
    }
    for(let ring=0;ring<sections.length-1;ring++) for(let i=0;i<8;i++){
      const a=ring*8+i,b=ring*8+(i+1)%8;
      indices.push(a,b,b+8,a,b+8,a+8);
    }
    const end=(sections.length-1)*8;
    for(let i=1;i<7;i++) indices.push(0,i+1,i,end,end+i,end+i+1);
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geometry.setIndex(indices);
    const shell=geometry.toNonIndexed();shell.computeVertexNormals();geometry.dispose();
    const mesh=new THREE.Mesh(shell,material(color));parent.add(mesh);
    if(stripes) {
      const points=[], faces=[];
      for(const side of [-1,1]) sections.forEach(([z,,,y],i)=>{
        const n=points.length/3;
        points.push(side*.24-.08,y+.008,z,side*.24+.08,y+.008,z);
        if(i) faces.push(n-2,n,n-1,n-1,n,n+1);
      });
      const bands=new THREE.BufferGeometry();
      bands.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
      bands.setIndex(faces); bands.computeVertexNormals();
      parent.add(new THREE.Mesh(bands,material(cream)));
    }
  }
  coachwork(body,red,[[-1.63,.75,.38,.73],[-1.37,.9,.32,.88],[-.61,.98,.32,1.02],
    [.62,1,.32,1.00],[1.38,.94,.36,.88],[1.59,.83,.42,.84]],true);
  const cabin = new THREE.Group(); body.add(cabin);
  coachwork(cabin,'#31566c',[[-.78,.77,.92,1.02],[-.32,.66,.98,1.49],
    [.41,.68,.96,1.48],[.91,.79,.90,1.01]]);
  // Two painted reflections follow the rake of the front and rear glazing.
  for (const [bottomZ,topZ,bottomY,topY] of [[-.78,-.32,1.02,1.49],[.91,.41,1.01,1.48]]){
    const points=[], colors=[];
    for(const [u,shade] of [[.07,'#355668'],[.48,'#5c8792'],[.50,'#769ba1'],[.93,'#a8c3bf']]){
      const y=bottomY+(topY-bottomY)*u+.009, z=bottomZ+(topZ-bottomZ)*u;
      const width=.58-.079*u;
      points.push(-width,y,z,width,y,z);
      const c=new THREE.Color(shade);
      colors.push(c.r,c.g,c.b,c.r,c.g,c.b);
    }
    const glass=new THREE.BufferGeometry();
    glass.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    glass.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    glass.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6]);
    cabin.add(new THREE.Mesh(glass,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
  }
  coachwork(cabin,red,[[-.34,.66,1.46,1.50],[-.2,.71,1.45,1.55],[.41,.68,1.44,1.51]],true);
  box(body,dark,0,.57,1.58,1.54,.28,.12);
  box(body,dark,0,.47,-1.59,1.55,.18,.12);
  for (const side of [-1, 1]) {
    box(body, '#ff7154', side * .55, .65, 1.65, .43, .105, .04);
    box(body, dark, side * .55, .65, -1.636, .39, .17, .053);
    box(body, '#ffedbe', side * .55, .66, -1.67, .31, .09, .032);
    box(body, '#323d48', side*.96,.41,.02,.1,.14,1.45);
    box(cabin,red,side*.84,1.07,-.42,.22,.13,.26);
    const pillar=box(cabin,dark,side*.71,1.22,.15,.075,.48,.075);
    pillar.rotation.z=side*.13;
    box(body, dark, side * .62, 1.12, 1.25, .1, .45, .1);
  }
  for(const y of [.49,.56]) box(body,'#76868b',0,y,-1.656,.61,.026,.027);
  const spoiler = box(body, dark, 0, 1.36, 1.3, 2, .095, .38);
  for(const side of [-1,1]) box(spoiler,red,side*.98,0,0,.065,.21,.43);
  const wheels = [];
  for (const side of [-1, 1]) for (const z of [-.95, 1.02]) {
    const pivot = new THREE.Group(), spin = new THREE.Group(); pivot.add(spin); root.add(pivot);
    for (const [radius, width, color] of [[.43, .32, '#222d37'], [.295, .33, '#e6bb78'], [.22,.345,'#344651']]) {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 16), material(color));
      mesh.rotation.z = Math.PI / 2; mesh.castShadow = true; spin.add(mesh);
    }
    for(let i=0;i<3;i++){
      const spoke=box(spin,'#ebce97',side*.18,0,0,.035,.43,.046);
      spoke.rotation.x=i*Math.PI/3;
    }
    wheels.push({ pivot, spin, side, z });
  }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.65, 1.8, 4), material(red));
  nose.rotation.set(-Math.PI / 2, 0, Math.PI / 4); nose.castShadow = true; body.add(nose);
  const wings = [];
  function wingGeometry(kind) {
    const coords = kind === 'delta' ? [[0,-.95],[3.3,1.45],[0,1.15]]
      : kind === 'swept' ? [[0,-.6],[3.4,.6],[3.25,1.15],[0,.7]]
      : [[0,-.6],[3.2,-.3],[3.3,.45],[0,.6]];
    const shape = new THREE.Shape(); coords.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y)); shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape,{depth:.12,bevelEnabled:true,bevelSize:.035,bevelThickness:.025,bevelSegments:1});
    geometry.rotateX(Math.PI / 2); return geometry;
  }
  const geometries = Object.fromEntries(['straight','swept','delta'].map(kind=>[kind,wingGeometry(kind)]));
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group(); body.add(pivot);
    const wing = new THREE.Mesh(geometries.straight, material(red)); wing.scale.x=side; wing.castShadow=true; pivot.add(wing);
    const stripe = box(pivot, cream, side*2.1, -.025, .12, .2, .15, .75);
    const light = box(pivot, '#a4fff0', side*3.05, -.025, .22, .12, .17, .25);
    wings.push({ pivot, wing, stripe, light, side });
  }
  const tail = new THREE.Group(); body.add(tail);
  box(tail, red, 0, .15, 0, 2.8, .12, .7);
  const fin = box(tail, '#f1c65d', 0, .64, .12, .13, 1.15, .7); fin.rotation.x=.3;
  const engines = [];
  for (const side of [-1,1]) {
    const pod = new THREE.Group(); body.add(pod);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(.23,.29,.8,12), material(dark)); shell.rotation.x=Math.PI/2; pod.add(shell);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(.22,1.6,12), new THREE.MeshBasicMaterial({color:'#8ae9ff',transparent:true,opacity:.86,depthWrite:false}));
    flame.rotation.x=Math.PI/2; flame.position.z=1; pod.add(flame);
    const core = new THREE.Mesh(new THREE.ConeGeometry(.10,1.1,10),new THREE.MeshBasicMaterial({color:'#ffffff'}));
    core.rotation.x=Math.PI/2; core.position.z=.8; pod.add(core);
    engines.push({pod,flame,core,side});
  }
  const colors={cyan:'#7ae5ff',gold:'#ffd56b',mint:'#9effcd'};
  function update(state) {
    const d=state.deploy, r=state.retract;
    root.position.y=.045+state.height+state.squash;
    root.rotation.set(state.pitch, 0, state.bank);
    cabin.position.y=-.22*d; spoiler.rotation.x=d*.28;
    nose.visible=d>.01; nose.position.set(0,.7,-1.45-d*.62); nose.scale.set(.65+d*.35,.1+d*.9,.6+d*.4);
    for(const wheel of wheels) {
      wheel.pivot.position.set(wheel.side*(.98-r*.35),.43+r*.22,wheel.z);
      wheel.pivot.rotation.z=-wheel.side*r*Math.PI/2;
      wheel.spin.rotation.x=state.distance*2.1;
    }
    for(const {pivot,wing,stripe,light,side} of wings) {
      wing.geometry=geometries[state.module.wing]; pivot.visible=d>.005;
      pivot.position.set(side*.73,.85,.05); pivot.scale.x=.05+.95*d; pivot.rotation.z=side*(1-d)*.85;
      const kind=state.module.wing;
      stripe.position.z=kind==='straight'?.04:kind==='swept'?.56:.98;
      stripe.scale.z=kind==='straight'?1:kind==='swept'?.8:.65;
      light.position.z=kind==='straight'?.1:kind==='swept'?.8:1.32;
      light.scale.z=kind==='delta'?.36:1;
    }
    tail.position.set(0,.72,1.55); tail.scale.set(.3+.7*d,.05+.95*d,.3+.7*d); tail.visible=d>.01;
    for(const {pod,flame,core,side} of engines) {
      pod.visible=d>.05; pod.position.set(side*(.65+d*.9),.58,.5); pod.scale.setScalar(.3+.7*d);
      flame.material.color.set(colors[state.module.trail]); flame.scale.y=.8+Math.sin(state.time*35)*.12;
      core.scale.y=flame.scale.y;
    }
  }
  return {root,body,update,wings,wheels};
}
