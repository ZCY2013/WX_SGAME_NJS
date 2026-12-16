import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const vec = (x=0,y=0,z=0) => new T.Vector3(x,y,z)
export const mix = T.MathUtils.lerp
export const ease = (a,b,t) => T.MathUtils.smoothstep(t,a,b)
export function group(parent,x=0,y=0,z=0) {
  const g = new T.Group()
  g.position.set(x,y,z)
  parent.add(g)
  return g
}
const mats = new Map()
const sphere = new T.SphereGeometry(1,24,16)
const smallSphere = new T.SphereGeometry(1,10,7)
const foliage = new T.SphereGeometry(1,17,12)
const stick = new T.CylinderGeometry(1,1,1,16)
const cube = new T.BoxGeometry()
export function make(parent,geo,color,x=0,y=0,z=0) {
  if (!color.isMaterial && !mats.has(color)) mats.set(color,new T.MeshStandardMaterial({color,roughness:.73}))
  const m = new T.Mesh(geo,color.isMaterial ? color : mats.get(color))
  parent.add(m)
  m.position.set(x,y,z)
  m.castShadow = m.receiveShadow = true
  return m
}
export function egg(p,c,x,y,z,w,h=w,d=w) {
  const m = make(p,sphere,c,x,y,z)
  m.scale.set(w,h,d)
  return m
}
export function box(p,c,x,y,z,w,h,d,r=0) {
  const m = make(p,r ? new RoundedBoxGeometry(w,h,d,2,r) : cube,c,x,y,z)
  if (!r) m.scale.set(w,h,d)
  return m
}
const up = vec(0,1,0)
export function align(m,a,b,r) {
  const v = b.clone().sub(a)
  m.position.lerpVectors(a,b,.5)
  m.scale.set(r,v.length(),r)
  m.quaternion.setFromUnitVectors(up,v.normalize())
  return m
}
export const rod = (p,c,a,b,r) => align(make(p,stick,c),a,b,r)
export function tube(p,c,points,r,n=32) {
  return make(p,new T.TubeGeometry(new T.CatmullRomCurve3(points),n,r,12),c)
}

// Repeated park scenery shares geometry and a draw call even across colours.
export function batch(root) {
  const groups = new Map()
  root.updateMatrixWorld(true)
  root.traverse(m=>{
    if (!m.isMesh || ![sphere,cube,stick].includes(m.geometry) || !m.material.isMeshStandardMaterial) return
    if (m.geometry===sphere) {
      const radius=m.getWorldScale(vec())
      if (Math.max(radius.x,radius.y,radius.z)<.14) m.geometry=smallSphere
      else m.geometry=foliage
    }
    const key = m.geometry.uuid + m.castShadow
    if (!groups.has(key)) groups.set(key,[])
    groups.get(key).push(m)
  })
  for (const meshes of groups.values()) {
    const first = meshes[0]
    const inst = new T.InstancedMesh(first.geometry,new T.MeshStandardMaterial({roughness:.73}),meshes.length)
    inst.castShadow = first.castShadow
    inst.receiveShadow = true
    meshes.forEach((m,i)=>{
      inst.setMatrixAt(i,m.matrixWorld)
      inst.setColorAt(i,m.material.color)
      m.removeFromParent()
    })
    root.add(inst)
  }
}

let shadowTexture
export function shade(p,w,d,opacity=.27) {
  if (!shadowTexture) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const ctx = canvas.getContext('2d')
    const grad = ctx.createRadialGradient(64,64,0,64,64,64)
    grad.addColorStop(0,'#fff')
    grad.addColorStop(.45,'#fff8')
    grad.addColorStop(1,'#fff0')
    ctx.fillStyle = grad
    ctx.fillRect(0,0,128,128)
    shadowTexture = new T.CanvasTexture(canvas)
  }
  const m = make(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({
    map:shadowTexture,color:0x713b25,transparent:true,opacity,depthWrite:false
  }),0,.009,0)
  m.rotation.x = -Math.PI/2
  m.castShadow = m.receiveShadow = false
  return m
}
