// Three r162 draws the existing mountain meshes with the original GLSL. The terrain worker,
// shadow maps and post-processing passes all share the same GPU buffers and textures.
export function createMountainRenderer(surface, shaderSource, sizes) {
  const { graphics: T, renderer, gl } = surface;
  const camera = new T.Camera(), scene = new T.Scene(), registration = new T.Scene();
  const warmup = new T.Scene(), warmMesh = new T.Mesh(new T.BufferGeometry(), null);
  warmup.add(warmMesh);
  const materials = new Map(), geometries = new Map();
  const stripIndices = new Map();
  const blends = {
    alpha: [T.SrcAlphaFactor, T.OneMinusSrcAlphaFactor, T.OneFactor, T.OneMinusSrcAlphaFactor],
    premul: [T.OneFactor, T.OneMinusSrcAlphaFactor, T.ZeroFactor, T.OneFactor],
    add: [T.OneFactor, T.OneFactor, T.ZeroFactor, T.OneFactor],
    mul: [T.DstColorFactor, T.ZeroFactor, T.ZeroFactor, T.OneFactor],
    add4: [T.OneFactor, T.OneFactor, T.OneFactor, T.OneFactor],
    trans: [T.OneFactor, T.SrcAlphaFactor, T.ZeroFactor, T.OneFactor],
  };
  let submit, lastMaterial;
  scene.onAfterRender = () => submit();
  function frame(fn) {
    if (submit) return fn();
    submit = fn;
    lastMaterial = null;
    try { renderer.render(scene, camera); } finally { submit = null; }
  }
  function materialFor(p, alternate = false) {
    const key = p.id * 2 + Number(alternate);
    let material = materials.get(key);
    if (material) return material;
    const d = p.desc;
    let shader = d;
    if (d.name === 'terrain') {
      // The relief patch and clipmap have different vertex paths. Mountain
      // colors and rock relief come from the shared fragment shader's M.alp.
      shader = { ...d, vs: d.vs.replace('if (M.p.y < -0.5)', alternate ? 'if (true)' : 'if (false)') };
    } else if (d.name === 'sky') {
      // Modes 0, 2 and 3 share one program. Only the procedural fallback
      // needs the expensive ray marcher, which some drivers unroll at link time.
      shader = { ...d, fs: alternate ? d.fs.replace(/\bM\.cs\.w\b/g, '1.0')
        : d.fs.replace('if (M.cs.w > 0.5)', 'if (false)') };
    }
    const src = shaderSource(shader, 'glsl');
    const fields = {};
    const packed = {};
    for (const f of p.layout.fields) fields[f.name] = packed[f.name] = p.ubuf.subarray(f.off, f.off + f.size);
    const uniforms = { M: { value: fields }, u_ysign: { value: 1 }, u_fbh: { value: 1 } };
    for (const name of Object.keys(d.textures || {})) uniforms[name] = { value: null };
    const blend = blends[d.blend];
    material = new T.RawShaderMaterial({
      name: d.name, glslVersion: T.GLSL3,
      vertexShader: src.vs.slice(src.vs.indexOf('\n') + 1),
      fragmentShader: src.fs.slice(src.fs.indexOf('\n') + 1), uniforms,
      side: d.cull === 'none' ? T.DoubleSide : d.cull === 'front' ? T.BackSide : T.FrontSide,
      depthFunc: ({ equal: T.EqualDepth, lequal: T.LessEqualDepth, always: T.AlwaysDepth })[d.depthFunc] ?? T.LessDepth,
      colorWrite: d.colorMask !== false, polygonOffset: !!d.depthBias,
      polygonOffsetUnits: d.depthBias || 0, polygonOffsetFactor: d.depthBiasSlope || 2,
      blending: blend ? T.CustomBlending : T.NoBlending, toneMapped: false,
    });
    if (blend) [material.blendSrc, material.blendDst, material.blendSrcAlpha, material.blendDstAlpha] = blend;
    material.userData.textureNames = Object.keys(d.textures || {});
    material.userData.packed = packed;
    materials.set(key, material);
    return material;
  }
  function triangleStrip(first, count) {
    const key = first + '/' + count;
    if (!stripIndices.has(key)) {
      const IndexArray = first + count > 65535 ? Uint32Array : Uint16Array;
      const indices = new IndexArray(Math.max(0, count - 2) * 3);
      for (let i = 0; i + 2 < count; i++) {
        indices[i * 3] = first + i + (i & 1);
        indices[i * 3 + 1] = first + i + 1 - (i & 1);
        indices[i * 3 + 2] = first + i + 2;
      }
      stripIndices.set(key, indices);
    }
    return stripIndices.get(key);
  }
  function geometryFor(p, d, material) {
    const strip = p.desc.topology === 'strip', streams = d.vb || [], useInstances = d.instances != null;
    let key = p.id + '/' + (d.ib?.id || 0) + (d.ranges ? 'r' : '') + (useInstances ? 'i' : '');
    for (const stream of streams) key += '/' + stream.id;
    if (strip) key += ':' + d.count + '/' + (d.first || 0);
    let entry = geometries.get(key);
    if (entry) return entry;
    const geometry = useInstances ? new T.InstancedBufferGeometry() : new T.BufferGeometry(), instanced = [];
    for (const [i, spec] of (p.desc.buffers || []).entries()) {
      const stride = spec.attrs.reduce((n, a) => n + sizes[a[1]], 0);
      const stream = new T.GLBufferAttribute(streams[i].gl, gl.FLOAT, stride, 4, streams[i].size / (4 * stride));
      Object.assign(stream, { stride, isInstancedInterleavedBuffer: !!spec.instanced, meshPerAttribute: 1 });
      // Register the borrowed GL storage before Three resolves the interleaved views of it.
      geometry.setAttribute('stream' + i, stream);
      let offset = 0;
      for (const [field, type] of spec.attrs) {
        const name = 'a_' + field, attr = new T.InterleavedBufferAttribute(stream, sizes[type], offset);
        geometry.setAttribute(name, attr);
        if (spec.instanced) instanced.push({ name, offset, attr, alternate: new T.InterleavedBufferAttribute(stream, sizes[type], offset) });
        offset += sizes[type];
      }
    }
    if (d.ib) {
      const b = d.ib, bytes = b.indexBytes;
      geometry.setIndex(new T.GLBufferAttribute(b.gl, bytes === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, 1, bytes, b.size / bytes));
    } else if (strip) geometry.setIndex(new T.BufferAttribute(triangleStrip(d.first || 0, d.count), 1));
    let object;
    if (d.ranges) {
      // Terrain already computed the visible spans in this shared index buffer. Reuse
      // r162's multi-draw submission (and its single-draw fallback on mobile GPUs).
      object = new T.BatchedMesh(1, 1, 3, material);
      object.geometry = geometry;
    } else object = p.desc.topology === 'lines' ? new T.LineSegments(geometry, material) : new T.Mesh(geometry, material);
    object.frustumCulled = object.matrixAutoUpdate = false;
    geometry.setDrawRange(0, 0);
    registration.add(object);
    material.visible = false;
    try { renderer.render(registration, camera); } finally { registration.remove(object); material.visible = true; }
    lastMaterial = null;
    entry = { geometry, object, instanced, base: 0, borrowed: [...streams, d.ib].filter(Boolean) };
    geometries.set(key, entry);
    return entry;
  }
  function draw(p, d, target, height) {
    if (!submit) return frame(() => draw(p, d, target, height));
    const alternate = (p.name === 'terrain' && d.u.p[1] < -.5) || (p.name === 'sky' && d.u.cs[3] === 1);
    const mat = materialFor(p, alternate);
    const entry = geometryFor(p, d, mat), { geometry, object } = entry;
    const base = d.base || 0;
    if (entry.base !== base) {
      for (const a of entry.instanced) {
        const view = geometry.attributes[a.name] === a.attr ? a.alternate : a.attr;
        view.offset = a.offset + base * view.data.stride;
        geometry.setAttribute(a.name, view);
      }
      entry.base = base;
    }
    mat.depthTest = !!target?.depth && p.desc.depthTest !== false;
    mat.depthWrite = mat.depthTest && p.desc.depthWrite !== false;
    mat.uniforms.u_ysign.value = object.matrixWorld.elements[0] = target ? -1 : 1;
    mat.uniforms.u_fbh.value = height;
    if (d.u) {
      const fields = mat.uniforms.M.value;
      for (const f of p.layout.fields) {
        const value = d.u[f.name];
        if (value === undefined) continue;
        if (value.length === f.size) fields[f.name] = value;
        else {
          const dest = mat.userData.packed[f.name];
          dest.fill(0);
          if (typeof value === 'number') dest[0] = value;
          else for (let i = 0; i < Math.min(value.length, f.size); i++) dest[i] = value[i];
          fields[f.name] = dest;
        }
      }
    }
    for (const name of mat.userData.textureNames) {
      const tex = d.tex?.[name];
      if (!tex) continue;
      if (!tex.threeTexture) {
        tex.threeTexture = new T.Texture();
        renderer.properties.get(tex.threeTexture).__webglTexture = tex.gl;
      }
      mat.uniforms[name].value = tex.threeTexture;
    }
    mat.uniformsNeedUpdate = lastMaterial === mat;
    lastMaterial = mat;
    if (geometry.isInstancedBufferGeometry) geometry.instanceCount = d.instances;
    if (d.ranges) {
      object._multiDrawStarts = d.ranges.offsets;
      object._multiDrawCounts = d.ranges.counts;
      object._multiDrawCount = d.ranges.length;
    }
    const strip = p.desc.topology === 'strip' && !d.ib;
    geometry.setDrawRange(strip ? 0 : d.first || 0, strip ? geometry.index.count : d.count);
    renderer.renderBufferDirect(camera, scene, geometry, mat, object, null);
  }
  function releaseGeometry(entry) {
    // The engine owns the shared GL handles.
    entry.geometry.attributes = {};
    if (entry.geometry.index?.isGLBufferAttribute) entry.geometry.setIndex(null);
    if (entry.object.isBatchedMesh) entry.object.dispose();
    else entry.geometry.dispose();
  }
  return {
    frame, draw, state: renderer.state,
    prepare(p) {
      if (submit || materials.has(p.id * 2)) return;
      warmMesh.material = materialFor(p);
      renderer.compile(warmup, camera);
      if (p.name === 'terrain') { warmMesh.material = materialFor(p, true); renderer.compile(warmup, camera); }
    },
    finishWarmup() {
      // Three r162 defers reflection until the first draw, even after compile().
      // Resolve it after submitting all shaders, before a new effect enters view.
      for (const material of materials.values()) {
        renderer.properties.get(material).currentProgram?.getUniforms();
      }
    },
    forgetBuffer(b) {
      for (const [key, entry] of geometries) if (entry.borrowed.includes(b)) {
        releaseGeometry(entry); geometries.delete(key);
      }
    },
    dispose() {
      for (const entry of geometries.values()) releaseGeometry(entry);
      for (const material of materials.values()) material.dispose();
      materials.clear(); geometries.clear(); stripIndices.clear();
    },
  };
}
