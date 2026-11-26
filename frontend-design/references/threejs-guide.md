# Three.js Lookdev, Performance and Lifecycle Guide

Reference for [threejs-3d](../skills/threejs-3d/SKILL.md). Consult the [Three.js repository](https://github.com/mrdoob/three.js/), [documentation](https://threejs.org/docs/) and [examples](https://threejs.org/examples/) for exact APIs in the installed `three` release; do not assume deprecated pre-r152 `encoding` properties or copy unverified version-specific imports.

## Lookdev and visual quality checklist

- **Color management and tone mapping:** Keep `THREE.ColorManagement.enabled = true` (default in modern Three.js), set `renderer.outputColorSpace = THREE.SRGBColorSpace`, and tag color/albedo/emissive maps as `THREE.SRGBColorSpace` while keeping roughness, metalness, normal and AO maps in linear (`NoColorSpace`). Enable `THREE.ACESFilmicToneMapping` or `THREE.AgXToneMapping` and tune `toneMappingExposure` so highlights roll off smoothly without clipping.
- **IBL and three-point lighting:** Provide natural reflections with `PMREMGenerator` from a lightweight `.hdr`/`.exr` environment or `RoomEnvironment`, paired with a purposeful directional/spot key light, soft fill/hemisphere balance and a subtle rim light to separate silhouettes from the background. Never rely solely on harsh uncalibrated `AmbientLight`.
- **PBR material calibration:** Use `MeshStandardMaterial` or `MeshPhysicalMaterial` with believable roughness contrast (avoid uniform `roughness: 0` mirror plastic or flat `metalness` guesses), subtle normal/roughness detail maps where close-up inspection occurs, and restrained clearcoat/transmission/sheen only for materials that physically exhibit them.
- **Shadows and grounding:** Scope directional shadow frustums tightly (`shadow.camera.left/right/top/bottom/near/far`), size `shadow.mapSize` only as needed (often `512`–`1024`), tune `shadow.bias` / `shadow.normalBias` to eliminate acne/peter-panning, or use lightweight contact-shadow planes when real-time shadow maps are too costly on mobile.
- **Camera framing and DOM legibility:** Choose an intentional focal length/FOV (commonly `30`–`45` deg for product/architectural clarity rather than distorting wide-angle defaults), frame subjects asymmetrically when DOM headlines share the viewport, and keep quiet background contrast behind text.
- **Post-processing restraint:** Earn bloom, depth-of-field or subtle film grain only after base lookdev works; never let bloom bleed over foreground text or drop frame rates below interactive targets on mobile hardware.

## Asset and performance budgets

| Concern | Target practice | Watch out for |
| --- | --- | --- |
| Geometry format | glTF 2.0 (`.glb`) compressed with Draco or Meshopt | Shipping raw `.obj`/`.fbx` or multi-million-triangle CAD exports |
| Textures | KTX2 / Basis Universal compressed textures sized to rendered pixels (`512`–`2048`) | Uncompressed `4K`/`8K` PNGs saturating mobile VRAM |
| Pixel ratio | `Math.min(window.devicePixelRatio, 2)` (lower to `1.5` under sustained frame drops if needed) | Rendering full `3x`–`4x` mobile DPR on heavy shaders |
| Draw calls & instancing | Merge static geometry sharing materials; use `InstancedMesh` for repeated elements | Hundreds of separate mesh/material draw calls |
| Render loop | Render on demand (`invalidate`) for static/orbital viewers; pause via `IntersectionObserver` + `visibilitychange` | Continuous 60fps `requestAnimationFrame` spinning GPU when offscreen or hidden |
| Per-frame GC | Pre-allocate `Vector3`, `Matrix4`, `Quaternion`, `Color` outside `tick()`; clamp `delta` (`Math.min(dt, 0.05)`) | Allocating vectors/objects every frame or exploding physics after tab switch |
| Renderer tier | Default `WebGLRenderer` with static poster fallback; use `WebGPURenderer` only progressively with WebGL/poster fallback | Assuming WebGPU availability across all visitor devices |

## Lifecycle, disposal and resilience checklist

- **Lazy boundary:** Dynamic-import the Three.js bundle after critical HTML/CSS/poster paint, preferably when the canvas approaches the viewport.
- **Responsive resize:** Drive `camera.aspect`, `camera.updateProjectionMatrix()` and `renderer.setSize(width, height, false)` from a `ResizeObserver` on the container element (not only `window.resize`) with non-zero aspect-ratio reservation to avoid CLS.
- **Context loss recovery:** Listen for `webglcontextlost` (`event.preventDefault()`) and `webglcontextrestored`, pausing loops during loss and swapping gracefully to the static poster if recovery fails.
- **Complete teardown:** On unmount or route exit, cancel `requestAnimationFrame`, disconnect `ResizeObserver` and event listeners, dispose `controls`, traverse the scene to dispose geometries, materials and every texture slot (`map`, `normalMap`, `roughnessMap`, `metalnessMap`, `aoMap`, `emissiveMap`, `envMap`), dispose `PMREMGenerator`/render targets, and call `renderer.dispose()`.
- **Controls and accessibility:** If using `OrbitControls`, enable damping (`enableDamping = true`), bound polar angles and min/max distance, set `enableZoom = false` on scrollable pages so wheel scrolling isn't hijacked, set `aria-hidden="true"` and `tabindex="-1"` on decorative canvases, provide explicit DOM buttons/keyboard controls for interactive viewers, and respect `prefers-reduced-motion: reduce`.

## Illustrative vanilla Three.js lifecycle sketch

Adapt imports, types and controls to the project's installed `three` version and framework:

```js
export async function mountThreeScene(container, { reducedMotion = false } = {}) {
  const THREE = await import('three');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 1.2, 4.2);

  // Add subject meshes, PMREM environment and key/fill/rim lighting here.
  container.appendChild(renderer.domElement);

  let rafId = 0;
  let visible = true;
  let contextLost = false;

  const resize = () => {
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.render(scene, camera);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  const onVisibility = () => {
    visible = document.visibilityState === 'visible';
    if (visible && !reducedMotion && !contextLost && !rafId) loop();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const onContextLost = e => { e.preventDefault(); contextLost = true; cancelAnimationFrame(rafId); rafId = 0; };
  const onContextRestored = () => { contextLost = false; resize(); if (!reducedMotion && visible) loop(); };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

  function loop() {
    if (!visible || contextLost || reducedMotion) { rafId = 0; return; }
    rafId = requestAnimationFrame(loop);
    renderer.render(scene, camera);
  }
  if (!reducedMotion) loop();

  return () => {
    cancelAnimationFrame(rafId);
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
    renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
    scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
      for (const mat of mats) {
        for (const v of Object.values(mat)) if (v && typeof v.dispose === 'function') v.dispose();
        mat.dispose();
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
```

