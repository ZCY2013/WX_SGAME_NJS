import * as THREE from 'three';
export class HubScreen {
  constructor(canvas) {
    const context = canvas.getContext(typeof WebGL2RenderingContext === 'undefined' ? 'webgl' : 'webgl2')
      || canvas.getContext('webgl');
    this.renderer = new THREE.WebGLRenderer({canvas, context});
    this.renderer.autoClear = false;
    this.overlayScene = new THREE.Scene();
    this.overlayCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }
  resize(width,height,ratio) {
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width,height,false);
  }
  render() { this.renderer.clear(); }
  present(canvas, useSRGB = false) {
    if (!this.texture) {
      this.texture = new THREE.CanvasTexture(canvas);
      this.texture.minFilter = THREE.LinearFilter;
      this.texture.magFilter = THREE.LinearFilter;
      this.texture.generateMipmaps = false;
      const material = new THREE.MeshBasicMaterial({ map: this.texture, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
      this.overlayScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
    }
    const colorSpace = useSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    if (this.textureWidth !== canvas.width || this.textureHeight !== canvas.height || this.texture.colorSpace !== colorSpace) this.texture.dispose();
    this.texture.colorSpace = colorSpace;
    this.textureWidth = canvas.width;
    this.textureHeight = canvas.height;
    this.texture.image = canvas;
    this.texture.needsUpdate = true;
    this.renderer.autoClear = false;
    this.renderer.render(this.overlayScene, this.overlayCamera);
  }
}

