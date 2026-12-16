import * as T from 'three'
import { vec,group,make,egg,box,rod,tube,align,ease,mix,shade } from './shapes.js'
import { angle, stepX, start, top, rail, ramp } from './park.js'

const { sin, cos, PI } = Math
const skin=0xffb37f, hair=0x452625, ink=0x2b1b24, white=0xfff7df
const blue=0x2865a2, yellow=0xffb408, green=0x008e83, tan=0xc28b60
const sides=[-1,1]

function face(body,child) {
  const head = group(body)
  if (!child) head.scale.setScalar(1.06)
  const eyes=[]
  egg(head,skin,0,0,0,.287,.279,.263)
  egg(head,hair,0,.047,-.067,.294,.277,.239)
  for(const s of sides) {
    egg(head,skin,s*.281,-.042,0,.054,.069,.053)
    egg(head,0xf08762,s*.31,-.04,.029,.019,.036,.017)
    egg(head,hair,s*.247,.072,.073,.049,.128,.072).rotation.z=s*.18
    egg(head,0xff8568,s*.159,-.083,.207,.05,.024,.013).rotation.y=s*.51
    const eye=group(head,s*.103,-.016,.244)
    eyes.push(eye)
    egg(eye,ink,0,0,0,.024,.037,.017)
    egg(eye,0xffffff,.006,.013,.015,.0075)
    egg(head,hair,s*.108,.058,.235,.042,.012,.008).rotation.z=-s*.13
    if(!child) {
      make(head,new T.TorusGeometry(.086,.009,8,40),0x30252a,s*.107,-.014,.266)
      rod(head,0x30252a,vec(s*.19,-.007,.263),vec(s*.292,.012,.015),.008)
    }
  }
  egg(head,0xffa373,0,-.052,.256,.026,.021,.019)
  tube(head,0x892f25,[vec(-.054,-.102,.238),vec(0,-.126,.233),vec(.054,-.102,.238)],.009,14)
  if (child) {
    for(const s of sides) {
      egg(head,hair,.114*s,.113,.184,.115,.041,.048).rotation.z=.38*s
      egg(head,0xed8a06,.214*s,.286,-.017,.091,.093,.061)
      egg(head,0xffc12b,.214*s,.286,.017,.06,.062,.039)
    }
    egg(head,yellow,0,.17,-.037,.311,.189,.29)
    egg(head,0xffa000,0,.143,.173,.298,.032,.211)
    egg(head,white,0,.242,.232,.058,.054,.014)
    egg(head,0xff712b,0,.242,.246,.031,.029,.01)
  } else {
    rod(head,ink,vec(-.024,-.014,.266),vec(.024,-.014,.266),.01)
    egg(head,hair,-.087,.219,.119,.224,.109,.122).rotation.z=.21
    egg(head,hair,.164,.183,.101,.135,.101,.121).rotation.z=-.49
    egg(head,hair,-.02,.279,.05,.205,.084,.125).rotation.z=.24
  }
  function blink(t) {
    const k=(t+(child?0:1.08))%3.26
    for (const eye of eyes) eye.scale.y=1-.94*Math.exp(-((k-1.85)**2)/.0036)
  }
  return {head,blink}
}

// Solve a two-link chain in the plane defined by the target and bend direction.
function limb(body,color,r,length,arm,child,s) {
  const a=vec(), b=vec(0,1,0)
  const upper=rod(body,color,a,b,r), lower=rod(body,color,a,b,r*.9)
  const root=egg(body,color,0,0,0,r)
  const joint=egg(body,color,0,0,0,r)
  const end=group(body)
  const cuff=rod(body,arm?(child?0xf28b06:0x006e68):white,a,b,r*.96)
  if(arm) {
    egg(end,skin,0,0,0,r*1.18,r*1.23,r*1.34)
    egg(end,skin,-s*r*.81,r*.5,r*.38,r*.54,r*.65,r*.72)
  } else {
    const shoe=child ? 0xf44728 : 0x28495a
    box(end,shoe,0,-.009,.033,r*2.12,r*1.39,r*3.25,.05)
    box(end,white,0,-r*.64,.033,r*2.17,r*.46,r*3.28,.018)
    box(end,white,0,r*.48,.062,r*1.56,.019,.035,.008)
  }
  return (from,to,bend,pitch=0)=>{
    const delta=to.clone().sub(from), dist=delta.length()
    delta.normalize()
    bend.addScaledVector(delta,-bend.dot(delta)).normalize()
    const height=Math.sqrt(Math.max(0,length**2-(dist/2)**2))
    const middle=joint.position.lerpVectors(from,to,.5).addScaledVector(bend,height)
    root.position.copy(from)
    end.position.copy(to)
    end.rotation.x=pitch
    align(upper,from,middle,r)
    align(lower,middle,to,r*.9)
    align(cuff,middle.clone().lerp(to,.64),middle.clone().lerp(to,.83),r*.96)
  }
}

export function person(scene,child) {
  const body=group(scene)
  const shirt=child?yellow:green, pants=child?blue:tan
  const torso=group(body)
  if(child) {
    box(torso,shirt,0,.195,0,.36,.324,.275,.119)
    egg(torso,0xff960b,0,.289,-.075,.212,.095,.156)
    box(torso,blue,0,.07,0,.372,.236,.284,.092)
    box(torso,blue,0,.166,.122,.238,.152,.058,.02)
    for(const s of sides) {
      tube(torso,blue,[vec(s*.098,.205,.131),vec(s*.117,.332,.077),vec(s*.117,.328,-.081),vec(s*.098,.139,-.128)],.024)
      egg(torso,white,s*.094,.218,.155,.017)
    }
    box(torso,0x4789be,0,.127,.157,.131,.071,.009,.004)
  } else {
    box(torso,tan,0,.01,0,.415,.213,.305,.083)
    box(torso,green,0,.258,0,.479,.533,.342,.136)
    box(torso,0x006f6c,0,.052,0,.464,.094,.333,.045)
    egg(torso,white,0,.5,.041,.156,.049,.13)
    egg(torso,skin,0,.555,0,.112,.134,.114)
    box(torso,0x0b746e,-.113,.32,.167,.108,.105,.015,.007)
  }
  const {head,blink}=face(torso,child)
  const arms=sides.map(s=>limb(body,shirt,child?.059:.077,child?.214:.318,true,child,s))
  const legs=sides.map(s=>limb(body,pants,child?.074:.092,child?.224:.385,false,child,s))
  const shadow=shade(scene,child?1.09:1.6,child?.82:1.23,.31)
  const eye=group(head,0,.013,.076)
  function pose(t,x,y,z,yaw,lean,look,pitch,roll) {
    body.position.set(x,y,z)
    body.rotation.y=yaw
    torso.rotation.x=lean
    head.position.set(0,child?.543:.781,child?.026:.045)
    head.rotation.set(pitch-lean,look,roll,'YXZ')
    blink(t)
    shadow.position.set(x,.008,z)
  }
  function leg(i,to,pitch) {
    legs[i](vec(sides[i]*(child?.1:.144),0,0),to,vec(.19*sides[i],0,1),pitch)
  }
  function arm(i,to) {
    const shoulder=vec(sides[i]*(child?.188:.24),child?.28:.44,0).applyQuaternion(torso.quaternion)
    arms[i](shoulder,to,vec(sides[i]*.74,-1,-.73))
  }
  return {eye,head,body,shadow,pose,arm,leg}
}

function foot(t,i) {
  const step=Math.floor(t)
  const prev=Math.min(9,Math.max(0,step-((step+i)%2)))
  const next=Math.min(9,step+1-((step+1+i)%2))
  const k=t-step, f=ease(.08,.94,k)
  const lift=next>prev ? sin(PI*f) : 0
  return vec(mix(stepX(prev),stepX(next),f),
    .245*mix(Math.min(8,prev),Math.min(8,next),ease(0,.68,k))+.078*lift,0)
}

export function animateChild(k,t) {
  const climb=Math.min(10,Math.max(0,(t-.15)/.55))
  const feet=[foot(climb,0),foot(climb,1)]
  const sit=ease(5.67,6.8,t), release=ease(10.42,11.09,t)
  const slide=ease(11.08,13.77,t)
  const reach=ease(13.44,14.24,t)
  const bob=sin(t*4)*.007
  const sideLook=1.14*ease(6.86,7.65,t)-2.25*ease(7.93,8.97,t)+1.11*ease(9.32,10.19,t)
  const cx=mix((feet[0].x+feet[1].x)/2-.036,start,sit)+3.47*slide
  const floor=ramp(cx)
  const stride=Math.abs(feet[1].x-feet[0].x)
  const cy=mix((feet[0].y+feet[1].y)/2+.482-.061*stride/.27,floor+.092,sit)
  const turn=angle*(1-ease(4.36,5.58,t))
  const lean=.12*(1-sit)-.22*sin(PI*slide)+.095*reach+bob
  k.pose(t,stepX(8)+(cx-stepX(8))*cos(turn),cy,(stepX(8)-cx)*sin(turn),PI/2+turn,lean,-.13+sideLook+.13*ease(5,6.6,t),
    .145-.075*ease(4.7,6,t)+.16*ease(9.6,10.3,t)-.49*ease(12.1,13.65,t),
    -.06*sideLook+.023*sin(t*3))
  k.shadow.visible=t<.6||t>11.2
  k.shadow.material.opacity=.27*(1-ease(0,.57,t)+ease(11.3,13.8,t))
  for(let i=0;i<2;i++) {
    const s=sides[i], f=feet[i]
    const footX=mix(f.x,start+.394,ease(5.67+i*.15,6.69,t))+3.47*slide
    const slope=Math.atan2(floor-ramp(cx+.4),.4)
    const down=ease(13.13,13.86,t)
    const ankle=vec(s*.106,mix(f.y+.066,ramp(footX)+.102+.044*sin(PI*slide)-.29*down,sit)-cy,footX-cx)
    k.leg(i,ankle,sit*(-.89+slope*.72+.97*down))
    const handX=Math.min(-.62,cx+.11+.3*ease(5.56,6.12,t))
    const grip=vec(s*.45,rail(handX)-cy,handX-cx)
    const seated=vec(s*.402,floor+.194-cy,.073)
    grip.lerp(seated,ease(6.09,6.66,t))
    const free=vec(s*(.422-.206*reach),.484+.1*sin(PI*slide)+.034*sin(7*t+s)-.17*reach,.19+.278*reach)
    k.arm(i,grip.lerp(free,release))
  }
}

// Move sideways to the run-out in eight pairs of steps, keeping each
// planted foot in world space while the body turns to follow the child.
function path(u) {
  return vec(mix(1.04,4.11,u)+.31*sin(PI*u),0,3.37*(1-u)+.24*sin(PI*u))
}
export function animateDad(d,t,k) {
  const walk=Math.min(1,Math.max(0,(t-6.25)/4.49))
  const bend=ease(10.74,13.52,t)
  const wave=ease(7.92,8.44,t)-ease(9.85,10.58,t)
  const meet=ease(13.13,14.32,t)
  const pair=Math.floor(walk*8), phase=walk*8-pair
  const {x,z}=path(walk)
  const y=.831-.312*bend-.043*sin(PI*phase)**2+.007*sin(t*3)
  const yaw=Math.atan2(k.body.position.x-x,k.body.position.z-z)
  const pitch=Math.atan2(y+.728-k.body.position.y-.52,Math.hypot(x-k.body.position.x,z-k.body.position.z))
  d.pose(t,x,y,z,yaw,.055+.181*bend,0,pitch,.043*sin(t*2.68))
  for(let i=0;i<2;i++) {
    const s=sides[i]
    const stride=s*sin(2*PI*phase)
    const advance=ease(i*.5,.5+i*.5,phase)
    const foot=path((pair+advance)/8).sub(vec(x,0,z))
    foot.applyAxisAngle(vec(0,1,0),-yaw)
    foot.add(vec(s*(.176+.094*bend),.079-y+.082*sin(PI*advance),.071*s+.106*bend))
    d.leg(i,foot,0)
    const hand=vec(s*(.296+.072*bend),-.145-.064*stride,.123-.141*stride)
    if(i===1) hand.lerp(vec(.516+.123*sin(10*t),.89,.236),wave)
    hand.lerp(vec(s*(.527-.316*meet),.291-.108*meet,.535+.176*meet),bend)
    d.arm(i,hand)
  }
}

