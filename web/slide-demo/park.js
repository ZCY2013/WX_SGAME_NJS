import * as T from 'three'
import { vec, mix, ease, group, make, egg, box, rod, tube, batch, shade } from './shapes.js'

const teal = 0x009f9e, mint = 0x65dcca, red = 0xff5225, gold = 0xffb919, cream = 0xfff4d8
const { sin,cos,PI } = Math
export const top = 1.96, start = -.55
export const angle = .61
export const stepX = i => -3.48 + i*.27
export const ramp = x => top-1.60*ease(start,2.53,x)
export const rail = x => .57 + Math.min(top, (x-stepX(0))*.245/.27)

function slide(p) {
  const corner=group(p,stepX(8))
  corner.rotation.y=angle
  const stairs=group(corner,-stepX(8))
  for(let i=1;i<=8;i++) {
    box(stairs,0xffb446,stepX(i),i*.245-.048,0,.284,.096,.92,.028)
  }
  box(p,teal,-.91,top-.09,0,1.02,.18,1.08,.06)
  for(const s of [-1,1]) {
    const z = s*.45
    rod(stairs,teal,vec(-3.41,.013,z),vec(-1.30,top-.06,z),.083)
    for (const x of [-1.41,-.53]) {
      rod(p,teal,vec(x,0,z),vec(x,top,z),.085)
      rod(p,mint,vec(x,0,z),vec(x,.16,z),.115)
      shade(p,.68,.52).position.set(x,.008,z)
    }
    for(const i of [0,2,4,6,8]){
      const x = stepX(i)
      rod(stairs,teal,vec(x,Math.max(.01,i*.245-.07),z),vec(x,rail(x),z),.042)
      egg(stairs,cream,x,Math.max(.08,i*.245-.065),z+s*.08,.031)
    }
    rod(stairs,teal,vec(stepX(0),.57,z),vec(stepX(8),top+.57,z),.057)
    egg(stairs,gold,stepX(0),.57,z,.078)
    for (const height of [-.075,.57]) {
      const pivot=vec(0,height+top,z).applyAxisAngle(vec(0,1,0),angle)
      pivot.x+=stepX(8)
      rod(p,teal,pivot,vec(stepX(8),height+top,z),height>0?.057:.08)
      if(height>0) egg(p,teal,pivot.x,pivot.y,pivot.z,.057)
    }
    rod(p,teal,vec(stepX(8),top+.57,z),vec(-.62,top+.57,z),.057)
    rod(p,teal,vec(-.62,top+.57,z),vec(-.62,top,z),.057)
    for(const x of [stepX(8),-.62]) egg(p,gold,x,top+.57,z,.081)
    box(p,teal,-1.005,top+.225,z,.86,.42,.103,.05)
    egg(p,cream,-1.005,top+.23,z+s*.052,.165,.165,.021)
    const star = new T.Shape()
    for(let k=0;k<10;k++){
      const a = k*PI/5, r = k%2 ? .068 : .13
      star[k?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)
    }
    make(p,new T.ExtrudeGeometry(star,{depth:.018,bevelThickness:.008,bevelSize:.005,bevelSegments:2}),gold,-1.005,top+.23,z+s*.09-.009)
    const path = []
    for(let i=0;i<=48;i++) {
      const x=mix(start-.07,3.04,i/48)
      path.push(vec(x,ramp(x)+.016,z))
    }
    tube(p,red,path,.133,72)
    tube(p,red,path.map(v=>v.clone().add(vec(0,.088,0))),.103,72)
    for (const v of [path[0],path.at(-1)]) egg(p,red,v.x,v.y+.032,z,.13,.152,.132)
    for (const x of [.54,2.62]) {
      rod(p,teal,vec(x,0,z*.8),vec(x,ramp(x)-.06,z*.8),.076)
      rod(p,mint,vec(x,0,z*.8),vec(x,.115,z*.8),.099)
    }
  }
  const shape = new T.Shape()
  for (let i=0;i<=90;i++){
    const x=mix(start-.06,3.08,i/90)
    shape[i?'lineTo':'moveTo'](x,ramp(x)-.018)
  }
  for (let i=90;i>=0;i--){
    const x=mix(start-.06,3.08,i/90)
    shape.lineTo(x,ramp(x)-.14)
  }
  make(p,new T.ExtrudeGeometry(shape,{depth:.89,bevelSize:.018,bevelThickness:.016,bevelSegments:3}),0xffc430,0,0,-.445)
  shade(p,8,1.85,.16)
  // A pennant above the far guard rail.
  rod(p,cream,vec(-1.39,top,-.47),vec(-1.39,3.73,-.47),.028)
  egg(p,gold,-1.39,3.76,-.47,.059)
  const flag = new T.Shape()
  flag.moveTo(0,0); flag.lineTo(-.65,-.185); flag.lineTo(0,-.36)
  make(p,new T.ExtrudeGeometry(flag,{depth:.018,bevelEnabled:false}),red,-1.4,3.68,-.47)
}

function balloon(p,x,y,z,size,c) {
  const g=group(p,x,y,z)
  g.scale.setScalar(size)
  for(let i=0;i<12;i++) {
    const a=i*PI/6
    egg(g,i%2? cream : c,cos(a)*.59,0,sin(a)*.59,.42,1.13,.42)
    if(i%3===0) rod(g,0x966039,vec(cos(a)*.48,-.82,sin(a)*.48),vec(cos(a)*.23,-1.53,sin(a)*.23),.02)
  }
  box(g,0xc27838,0,-1.61,0,.5,.37,.5,.05)
}
export function park(scene) {
  let seed=79
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const pick=list=>list[Math.floor(rand()*list.length)]
  const p=group(scene)
  const sky = make(scene,new T.SphereGeometry(100,48,24),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:'varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader:`varying vec3 v;
    void main(){
      float h=normalize(v).y;
      gl_FragColor=vec4(mix(vec3(.87,.967,.98),vec3(.085,.55,.97),smoothstep(-.08,.52,h)),1.);
      #include <colorspace_fragment>
    }`
  }))
  sky.castShadow=false
  scene.fog = new T.FogExp2(0xfff9ec,.041)
  scene.add(new T.HemisphereLight(0xfffaff,0xffd9c6,1.79))
  const sun = new T.DirectionalLight(0xfff2d7,2.25)
  sun.position.set(6,10,4)
  sun.castShadow=true
  sun.shadow.mapSize.set(2048,2048)
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:.5,far:27})
  sun.shadow.normalBias=.014
  sun.shadow.bias=-.00025
  scene.add(sun)
  const rim=new T.DirectionalLight(0xfff5cf,1.1)
  rim.position.set(-3,4,-5)
  scene.add(rim)
  function ground(c,w,d,y) {
    const disk=make(p,new T.CircleGeometry(1,128),c,0,y,0)
    disk.rotation.x=-PI/2
    disk.scale.set(w,d,1)
    disk.castShadow=false
  }
  ground(0x92d361,70,70,-.055)
  ground(0xffdfae,7.95,6.15,-.04)
  ground(0x9ad965,6.55,4.95,-.03)
  ground(0xffedc9,5.87,3.89,-.02)
  ground(0xf4c580,5.67,3.69,-.012)
  ground(0xffd894,5.54,3.56,0)
  for(let i=0;i<210;i++) {
    const a=rand()*PI*2, r=Math.sqrt(rand()), size=.009+rand()*.032
    egg(p,pick([0xffedb1,0xf2bb6f]),r*5.4*cos(a),.001,r*3.48*sin(a),size,.003,size*.76).castShadow=false
  }
  slide(p)
  function tree(x,z,h) {
    const g=group(p,x,-.06,z)
    g.scale.setScalar(h)
    const bark=0xa56942
    const c=pick([0x47ae65,0x72c542,0x239e76,0x94cb3d,0xffbd35,0x46b56b])
    rod(g,bark,vec(),vec(0,.64,0),.048)
    for (const s of [-1,1]) rod(g,bark,vec(0,.21,0),vec(s*.155,.52,0),.025)
    egg(g,c,0,.71,0,.273,.38,.265)
    egg(g,c,-.148,.56,0,.206,.246,.219)
    egg(g,c,.157,.623,.045,.19,.24,.21)
    shade(g,1,.68,.24).position.y=.01
  }
  for(let i=0;i<42;i++) {
    const a=i*2.4,r=10+rand()*8
    const x=cos(a)*r, z=sin(a)*r
    tree(x,z>7 && Math.abs(x)<7 ? z+7 : z,2.3+rand()*4.2)
  }
  for(const t of [[-5.6,-4,4.6],[5.1,-4,4.1],[-8,.5,3.2],[-6.1,5.3,3.9],[-1,-8.4,3.6]]) tree(...t)
  for(let i=0;i<32;i++) {
    const a=i*2.4,r=23+rand()*8
    egg(p,pick([0x57bec4,0x59c09b,0x6ec9c0]),cos(a)*r,-1,sin(a)*r,6,3+rand()*6,6).castShadow=false
    if(i%2) {
      const x=cos(a)*19,z=sin(a)*19,y=5+rand()*4
      for (let k=-1;k<=1;k++) egg(p,0xffffff,x+k*1.14,y,z+k*.55,1.45,k?.61:1.17,1.09).castShadow=false
    }
  }
  balloon(p,-2.28,4.78,-11,.85,0xff653c)
  balloon(p,12,5.35,-2,.63,0xff9838)
  balloon(p,1.5,5.2,14,.83,0xff6843)
  for(let i=0;i<126;i++){
    const a=i*2*PI/126,x=cos(a)*9.35,z=sin(a)*7.13
    if(Math.abs(x)<1.1) continue
    const fence=group(p,x,0,z)
    fence.rotation.y=Math.atan2(x/9.35**2,z/7.13**2)
    box(fence,cream,0,.37,0,.21,.83,.086)
    box(fence,cream,0,.42,-.055,.52,.129,.08)
    if(rand()<.62) egg(p,pick([0x38ab69,0x74c33c,0x2caa77]),x*1.13,.22,z*1.13,.81,rand()*.74+.44,.73)
  }
  function bench(x,z,angle){
    const b=group(p,x,0,z)
    b.rotation.y=angle
    for (const s of [-1,1]) {
      box(b,0x377878,s*.83,.21,0,.086,.54,.47)
      box(b,0x377878,s*.83,.62,-.226,.068,.75,.07)
    }
    for (let i=0;i<3;i++){
      box(b,0xe18038,0,.49,i*.18-.17,2.13,.071,.163,.018)
      if(i<2) box(b,0xe88d40,0,.74+i*.196,-.185,2.13,.17,.06,.015)
    }
    shade(b,3,1.12).position.y=-.022
  }
  bench(2.7,-4.45,-.31); bench(-6,1.56,1.95); bench(6,-1.29,-1.25)
  for (let i=0;i<56;i++) {
    const a=rand()*2*PI,r=rand()*.51
    const x=cos(a)*(5.95+r), z=sin(a)*(4.12+r)
    for(let j=-1;j<=1;j++) egg(p,0x63b730,x+j*.065,.035,z,.035,.116,.04).rotation.z=-j*.58
    if(i%2) {
      const c=pick([0xffffff,0xff8353,0xffdb3a])
      for(let k=0;k<5;k++) egg(p,c,x+.054*cos(k*PI*.4),.166+.053*sin(k*PI*.4),z,.042)
      egg(p,0xffab02,x,.166,z+.008,.039)
    }
  }
  batch(p)
}
