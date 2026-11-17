// Shared Three.js renderer for browser games and WeChat Mini Games.
// The geometry builders still describe the same worlds; Three owns GPU resources,
// cameras, materials, fog and the CanvasTexture HUD composition.
import * as THREE from 'three';

export class ThreeWorld {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    if (!canvas.addEventListener) canvas.addEventListener = () => {};
    if (!canvas.removeEventListener) canvas.removeEventListener = () => {};
    const context = options.renderer ? null :
      (canvas.getContext(typeof WebGL2RenderingContext === 'undefined' ? 'webgl' : 'webgl2', { antialias: true, alpha: false })
      || canvas.getContext('webgl', { antialias: true, alpha: false }));
    if (!options.renderer && !context) throw new Error('此设备无法创建 WebGL 画布。');
    this.renderer = options.renderer || new THREE.WebGLRenderer({ canvas, context, antialias: true });
    this.renderer.autoClear = false;
    this.scene = new THREE.Scene();
    const background = options.background || [0.37, 0.56, 0.65];
    this.scene.background = new THREE.Color(...background);
    if (options.fog) this.scene.fog = new THREE.Fog(this.scene.background, ...options.fog);
    this.camera = new THREE.PerspectiveCamera(options.fov || 58.66, 1, options.near || 0.5, options.far || 6500);
    this.material = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false });
    this.dynamic = this.makeMesh();
    this.fixed = this.makeMesh();
    this.overlayScene = new THREE.Scene();
    this.overlayCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.texture = null;
  }

  makeMesh() {
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.material);
    mesh.frustumCulled = false;
    mesh.visible = false;
    this.scene.add(mesh);
    return mesh;
  }

  geometry(mesh, vertices, dynamic) {
    const count = vertices.length / 6;
    if (!count) { mesh.visible = false; return; }
    mesh.visible = true;
    let positions = mesh.geometry.getAttribute('position');
    let colors = mesh.geometry.getAttribute('color');
    if (!positions || positions.count < count) {
      mesh.geometry.dispose();
      mesh.geometry = new THREE.BufferGeometry();
      const capacity = dynamic ? Math.max(256, 2 ** Math.ceil(Math.log2(count))) : count;
      positions = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3);
      colors = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3);
      if (dynamic) { positions.setUsage(THREE.DynamicDrawUsage); colors.setUsage(THREE.DynamicDrawUsage); }
      mesh.geometry.setAttribute('position', positions);
      mesh.geometry.setAttribute('color', colors);
    }
    for (let i = 0; i < count; i++) {
      const from = i * 6, to = i * 3;
      for (let j = 0; j < 3; j++) {
        positions.array[to + j] = vertices[from + j];
        colors.array[to + j] = vertices[from + j + 3];
      }
    }
    positions.needsUpdate = colors.needsUpdate = true;
    mesh.geometry.setDrawRange(0, count);
  }

  setStatic(vertices) { this.geometry(this.fixed, vertices, false); }
  setDynamic(vertices) { this.geometry(this.dynamic, vertices, true); }

  resize(width, height, ratio = 1) {
    this.renderer.setPixelRatio(Math.min(ratio, 2));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  render(position = { x: 0, y: 0, z: 0 }, target, roll = 0) {
    this.camera.position.set(position.x, position.y, position.z || 0);
    if (target) this.camera.lookAt(target.x, target.y, target.z);
    else this.camera.rotation.set(0, 0, roll);
    this.renderer.resetState();
    // The original games use linear vertex colors. Preserve their palette.
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.autoClear = false;
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
  }

  present(canvas) {
    if (!this.texture) {
      this.texture = new THREE.CanvasTexture(canvas);
      this.texture.minFilter = THREE.LinearFilter;
      this.texture.magFilter = THREE.LinearFilter;
      this.texture.generateMipmaps = false;
      const material = new THREE.MeshBasicMaterial({ map: this.texture, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
      this.overlayScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
    }
    if (this.textureWidth !== canvas.width || this.textureHeight !== canvas.height) this.texture.dispose();
    this.textureWidth = canvas.width;
    this.textureHeight = canvas.height;
    this.texture.image = canvas;
    this.texture.needsUpdate = true;
    this.renderer.autoClear = false;
    this.renderer.render(this.overlayScene, this.overlayCamera);
  }
}

export const revision = THREE.REVISION;
