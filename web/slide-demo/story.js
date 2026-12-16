import * as T from 'three'
import {vec,ease,mix} from './shapes.js'
import {park} from './park.js'
import {person,animateChild,animateDad} from './actors.js'

const $=id=>document.getElementById(id)
const canvas=$('park')
const scene=new T.Scene(), camera=new T.PerspectiveCamera(38,1,.025,130)
let renderer
try {
  renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
} catch(error) {
  $('fail').textContent='无法启动 3D 场景，请在支持 WebGL 的浏览器中开启硬件加速。'
  throw error
}
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
park(scene)
const kid=person(scene,true), dad=person(scene,false)
let time=0, view=1, playing=true, dragging=false, last=performance.now()
const duration=Number($('seek').max)
const buttons=[...document.querySelectorAll('.group button')]

function frame(t) {
  const portrait=1-ease(.55,1.45,camera.aspect)
  const close=ease(1.52,6.99,t)
  const glide=ease(10.45,13.86,t)
  const settle=ease(13.7,15.82,t)
  const pos=camera.position
  const target=vec()
  kid.head.visible=view!==0
  dad.head.visible=view!==2
  if(view===1) {
    // A wide establishing shot, then a slow dolly to the platform and a tracking shot.
    target.set(-.15-.62*close+3.72*glide+.37*settle,1.29+1.12*close-1.51*glide,.54*(1-close))
    pos.set(-4.18+7.09*close+2.31*glide-1.04*settle,2.46+1.14*close-1.77*glide,10.91-6.79*close+1.22*glide-1.1*settle)
    const track=portrait*(1-close)
    target.x=mix(target.x,kid.body.position.x+.45,track)
    target.y=mix(target.y,kid.body.position.y+.36,track)
    pos.x=mix(pos.x,kid.body.position.x-.89,track)
    pos.z=mix(pos.z,6.3,track)
    camera.fov=37+portrait*24
  } else if(view===3) {
    const walk=ease(5.2,10.7,t)
    const head=dad.head.getWorldPosition(vec())
    const focus=kid.head.getWorldPosition(vec())
    pos.copy(head).add(vec(1.38+1.38*walk,1.21,3.67-.79*walk))
    target.lerpVectors(head,focus,.64)
    target.z-=.19
    target.x+=.72*(1-walk)
    camera.fov=47+portrait*25
  } else {
    const actor=view===0?kid:dad
    actor.eye.getWorldPosition(pos)
    if(view===0) {
      target.set(0,-.35+.1*close+.18*glide-.23*(ease(9.61,10.4,t)-ease(11.15,12.33,t)),1).applyQuaternion(kid.head.getWorldQuaternion(new T.Quaternion())).add(pos)
      camera.fov=87+portrait*23+10*(1-close)
    } else {
      kid.head.getWorldPosition(target)
      target.y-=.24-.18*glide
      camera.fov=54+portrait*23+glide*26
    }
  }
  camera.lookAt(target)
  camera.updateProjectionMatrix()
  camera.projectionMatrix.elements[9]=-Math.min(.21,$('deck').offsetHeight/innerHeight*.82)
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}

function draw() {
  animateChild(kid,time)
  animateDad(dad,time,kid)
  frame(time)
  renderer.render(scene,camera)
  $('seek').value=time
  $('seek').style.setProperty('--p',100*time/duration+'%')
  $('stamp').textContent='00:'+String(Math.floor(time)).padStart(2,'0')
  $('wipe').style.opacity=!playing||dragging ? 0 : ease(15.55,15.97,time)+(looped?1-ease(0,.4,time):0)
}

function resize() {
  camera.aspect=innerWidth/innerHeight
  renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(2900000/(innerWidth*innerHeight))))
  renderer.setSize(innerWidth,innerHeight,false)
  draw()
}
function label(id,name) {
  $(id).title=name
  $(id).setAttribute('aria-label',name)
}
function choose(index) {
  view=index
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===view))
  draw()
}
function play(on) {
  playing=on
  if(!on) {
    $('wipe').style.opacity=0
    silence()
  }
  last=performance.now()
  label('play',on?'暂停':'播放')
  $('symbol').setAttribute('d',on?'M6 5h4v14H6zm8 0h4v14h-4z':'M6 4v16l13-8z')
}
buttons.forEach((button,i)=>{
  button.title=button.ariaLabel+' ('+(i+1)+')'
  button.onclick=()=>choose(i)
})
$('play').onclick=()=>play(!playing)
$('restart').onclick=()=>{silence();time=0;looped=false;play(true);draw()}
$('seek').onpointerdown=e=>{
  dragging=true
  $('seek').setPointerCapture(e.pointerId)
}
$('seek').onlostpointercapture=()=>{dragging=false;last=performance.now()}
$('seek').oninput=()=>{silence();time=Number($('seek').value);looped=false;draw()}
window.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey) return
  if(/^[1-4]$/.test(e.key)) choose(Number(e.key)-1)
  if(e.code==='Space'&&!e.repeat) {e.preventDefault();play(!playing)}
})
if(!document.fullscreenEnabled) $('full').hidden=true
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.addEventListener('fullscreenchange',()=>{
  const full=!!document.fullscreenElement
  label('full',full?'退出全屏':'全屏')
  $('corners').setAttribute('d',full?'M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4':'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5')
})

// Local synthesised footsteps, birds and a descending glissando.
let audio
const voices=new Set()
function silence() {
  for(const osc of voices) osc.stop()
  voices.clear()
}
function note(freq,end,length,volume) {
  const at=audio.currentTime
  const osc=audio.createOscillator(),gain=audio.createGain()
  osc.frequency.setValueAtTime(freq,at)
  osc.frequency.exponentialRampToValueAtTime(end,at+length)
  gain.gain.setValueAtTime(0,at)
  gain.gain.linearRampToValueAtTime(volume,at+.017)
  gain.gain.exponentialRampToValueAtTime(.0001,at+length)
  osc.connect(gain).connect(audio.destination)
  voices.add(osc)
  osc.onended=()=>voices.delete(osc)
  osc.start(at)
  osc.stop(at+length)
}
function cues(prev,t) {
  if(!audio || audio.state!=='running') return
  const cross=s=>prev<s&&t>=s
  for(let i=1;i<=9;i++) if(cross(.08+i*.55)) note(i%2?253:228,110,.15,.076)
  for(const s of [1.6,1.8,7.24,7.46,8.88,9.13]) if(cross(s)) note(1620,2550,.198,.027)
  if(cross(11.4)) note(810,202,2.12,.067)
  if(cross(13.88)) note(659,659,.57,.08)
  if(cross(14.09)) note(988,988,.82,.074)
}
$('sound').onclick=async()=>{
  audio??=new AudioContext()
  const active=$('sound').getAttribute('aria-pressed')!=='true'
  if(active) await audio.resume()
  else { silence(); await audio.suspend() }
  $('sound').setAttribute('aria-pressed',active)
  label('sound',active?'静音':'开启声音')
  $('waves').setAttribute('d',active?'M16 8q4 4 0 8m3-11q6 7 0 14':'m16 10 5 5m0-5-5 5')
}
document.querySelectorAll('button[aria-label]').forEach(b=>b.title ||= b.ariaLabel)
let looped=false
function tick(now) {
  if(playing&&!dragging&&!document.hidden) {
    const prev=time
    time+=Math.max(0,now-last)/1000
    if(time>=duration) {time%=duration;looped=true}
    cues(prev,time)
    draw()
  }
  last=now
  requestAnimationFrame(tick)
}
resize()
$('fail').remove()
window.addEventListener('resize',resize)
document.addEventListener('visibilitychange',()=>{silence();last=performance.now()})
last=performance.now()
requestAnimationFrame(tick)
