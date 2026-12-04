import * as THREE from 'three';
export class HubScreen {
  constructor(canvas) {
    const context = canvas.getContext(typeof WebGL2RenderingContext === 'undefined' ? 'webgl' : 'webgl2')
      || canvas.getContext('webgl');
    this.renderer = new THREE.WebGLRenderer({canvas, context});
    this.renderer.autoClear = false;
    this.overlayScene = new THREE.Scene();
    this.planeGeometry = new THREE.PlaneGeometry(2, 2);
    this.overlayCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }
  resize(width,height,ratio) {
    this.renderer.setDrawingBufferSize(width,height,ratio);
  }
  render() { this.renderer.clear(); }
  shareSkiContext() {
    if (this.sharedSki || !this.renderer.capabilities.isWebGL2) return null;
    this.renderer.resetState();
    const surface = { gl: this.renderer.getContext(), canvas: this.renderer.domElement, release: () => {
      if (this.sharedSki !== surface) return;
      this.sharedSki = null;
      this.renderer.resetState();
    } };
    this.sharedSki = surface;
    return surface;
  }
  releaseBackground() {
    if (!this.background) return;
    this.overlayScene.remove(this.skiPlane);
    this.skiPlane.material.dispose();
    this.skiPlane = null;
    this.background.dispose();
    this.background.image = null;
    this.background = null;
  }
  present(canvas, useSRGB = false, sceneCanvas, redrawScene = true, redrawHud = true) {
    // The lobby can draw loading progress while the ski engine is between boot stages.
    if (this.sharedSki) this.renderer.resetState();
    if (sceneCanvas && !this.background) {
      this.background = new THREE.CanvasTexture(sceneCanvas);
      this.background.minFilter = THREE.LinearFilter;
      this.background.generateMipmaps = false;
      this.background.colorSpace = THREE.SRGBColorSpace;
      this.skiPlane = new THREE.Mesh(this.planeGeometry, new THREE.MeshBasicMaterial({
        map: this.background, depthTest: false, depthWrite: false, toneMapped: false,
      }));
      this.overlayScene.add(this.skiPlane);
    }
    if (this.skiPlane) this.skiPlane.visible = Boolean(sceneCanvas);
    if (sceneCanvas && redrawScene) {
      if (sceneCanvas.width !== this.sceneWidth || sceneCanvas.height !== this.sceneHeight) this.background.dispose();
      this.sceneWidth = sceneCanvas.width;
      this.sceneHeight = sceneCanvas.height;
      this.background.needsUpdate = true;
    }
    if (!this.texture) {
      this.texture = new THREE.CanvasTexture(canvas);
      this.texture.minFilter = THREE.LinearFilter;
      this.texture.magFilter = THREE.LinearFilter;
      this.texture.generateMipmaps = false;
      const material = new THREE.MeshBasicMaterial({ map: this.texture, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
      this.overlayScene.add(new THREE.Mesh(this.planeGeometry, material));
    }
    const colorSpace = useSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    if (this.textureWidth !== canvas.width || this.textureHeight !== canvas.height || this.texture.colorSpace !== colorSpace) this.texture.dispose();
    this.texture.colorSpace = colorSpace;
    this.textureWidth = canvas.width;
    this.textureHeight = canvas.height;
    this.texture.image = canvas;
    if (redrawHud) this.texture.needsUpdate = true;
    this.renderer.autoClear = false;
    if (useSRGB) {
      const gl = this.renderer.getContext(), ratio = this.renderer.getPixelRatio();
      this.renderer.setViewport(0, 0, gl.drawingBufferWidth / ratio, gl.drawingBufferHeight / ratio);
    }
    this.renderer.render(this.overlayScene, this.overlayCamera);
    this.sharedSki?.resume?.();
  }
}

