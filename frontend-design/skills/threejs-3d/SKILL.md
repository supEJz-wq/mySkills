---
name: threejs-3d
description: Design, implement and verify high-craft Three.js (mrdoob/three.js) WebGL and WebGPU 3D web experiences with studio lookdev, calibrated PBR materials, optimized glTF assets, clean GPU lifecycle disposal, accessibility and static fallbacks. Use when adding or reviewing interactive 3D scenes; never add decorative 3D filler or block core content.
---

# Three.js 3D Experience

## Purpose

Own high-craft Three.js (`mrdoob/three.js`) scene engineering and visual lookdev so 3D elements strengthen subject storytelling, spatial clarity or interactive product understanding without hurting readability, accessibility or frame budgets.

## When to activate

Use when a website or web application includes, proposes or reviews a Three.js, WebGL or WebGPU 3D canvas, product viewer, interactive environment or spatial narrative. Do not force 3D onto pages where photography, illustration or clear typography communicates better.

## Scope and boundaries

Own 3D scene composition, Three.js module integration, camera/framing, PBR lighting/material lookdev, glTF/Draco/KTX2 asset budgets, render-loop/GPU disposal and 3D-specific fallback behavior. [Design art direction](../design-art-direction/SKILL.md) decides whether 3D reinforces the visual concept; [design systems](../design-systems/SKILL.md) supplies color/tone roles; [frontend engineering](../frontend-engineering/SKILL.md) owns app integration and error boundaries; [responsive-accessibility](../responsive-accessibility/SKILL.md) owns keyboard/reduced-motion/DOM semantics; [frontend performance](../frontend-performance/SKILL.md) owns transfer/INP/CLS measurement; [anti-ai-slop-qa](../anti-ai-slop-qa/SKILL.md) and [frontend validation](../frontend-validation/SKILL.md) inspect visual craft and rendered verification.

## Workflow

1. **Justify and art-direct the 3D scene.** Confirm with [design-art-direction](../design-art-direction/SKILL.md) what the user sees or does in 3D, using [style directions and Three.js](../../references/design-delivery-playbook.md#style-directions-and-threejs). Define focal length/FOV, framing for wide and narrow viewports, negative space for readable DOM typography and an art-directed static poster or HTML equivalent.
2. **Check stack and isolate integration.** Inspect the installed `three` version and framework conventions, consulting the official [Three.js repository](https://github.com/mrdoob/three.js/), [documentation](https://threejs.org/docs/) and [examples](https://threejs.org/examples/). Load the scene lazily (`dynamic import()` + `IntersectionObserver`) inside an isolated module/component so primary HTML, navigation and actions render immediately.
3. **Build studio-grade lookdev (color, lighting and PBR materials).** Configure modern color management (`SRGBColorSpace` for renderer output and color/albedo/emissive textures; linear space for roughness/metalness/normal/AO), filmic tone mapping (`ACESFilmicToneMapping` or `AgXToneMapping` with calibrated exposure), image-based lighting (`PMREMGenerator` with lightweight HDR/EXR or `RoomEnvironment`), intentional key/fill/rim light ratios, tightly bounded soft/contact shadows and physically calibrated `MeshStandardMaterial` / `MeshPhysicalMaterial` surfaces aligned to [design-systems](../design-systems/SKILL.md). Add selective post-processing only after base lighting holds up and without washing out DOM text.
4. **Optimize assets, draw calls and runtime lifecycle.** Use glTF 2.0 (`.glb`) with Draco/Meshopt geometry compression and KTX2/Basis Universal textures; cap pixel ratio (`Math.min(window.devicePixelRatio, 2)`); batch repeated geometry via `InstancedMesh` and shared materials; avoid per-frame allocations and clamp frame delta; render on demand where possible; pause loops when offscreen or `document.visibilityState === 'hidden'`; handle `ResizeObserver`, `webglcontextlost`/`webglcontextrestored` and complete `.dispose()` teardown on unmount/navigation.
5. **Ensure accessibility, interaction restraint and fallback parity.** Keep essential text, links and controls in real DOM with verified contrast; clamp `OrbitControls` (damping, polar/distance limits, `enableZoom = false` inside scrolling pages to avoid scroll-trapping); mark decorative canvases `aria-hidden="true"` and non-focusable; supply keyboard/button controls for interactive viewers; honor `prefers-reduced-motion` with a framed static view or user-initiated motion; reserve aspect-ratio space to prevent CLS.
6. **Verify scene and fallback separately.** Consult [threejs-guide.md](../../references/threejs-guide.md) and pass visual/craft checks to [anti-ai-slop-qa](../anti-ai-slop-qa/SKILL.md), transfer/frame benchmarks to [frontend-performance](../frontend-performance/SKILL.md) and rendered desktop/mobile, reduced-motion, scroll, asset-failure, resize and repeat-navigation verification to [frontend-validation](../frontend-validation/SKILL.md).

## Implementation rules

- Use `three` and `three/addons/...` imports matching the installed `three` release; reuse an existing framework wrapper (such as React Three Fiber) only when already installed or justified, without installing a wrapper for a single isolated canvas.
- Never ship uncompressed multi-megabyte `.obj`/`.fbx` or uncalibrated raw `4K` PNG textures when compressed `.glb` (Draco/Meshopt + KTX2) fits the budget.
- Keep `MeshBasicMaterial` / default harsh white `DirectionalLight` + `AmbientLight` flat shading out of realistic or editorial PBR scenes unless an intentional cel/low-poly direction justifies unlit shading.
- Never allow a 3D canvas to block scrolling, steal keyboard focus on decorative scenes, hide essential copy behind WebGL initialization, or leak `WebGLRenderer`/geometries/materials/textures across route transitions.
- Treat `WebGPURenderer` as progressive enhancement with an explicit WebGL or static-poster fallback according to the installed `three` version and target browsers.

## Stack-aware example

In a vanilla or framework app (React, Vue, Svelte, Astro), keep the route shell and primary CTA in semantic HTML/CSS with a sized container and static poster image first. Dynamically `import()` the Three.js scene controller only when the container enters view and WebGL is available, clamp `devicePixelRatio` to `2`, bind `ResizeObserver` and `visibilitychange`, expose HTML controls (e.g., camera preset buttons or pause toggle) for interactive viewers, and run a deterministic `.dispose()` teardown when unmounting. See [threejs-guide.md](../../references/threejs-guide.md) for the full lifecycle sketch and checklists.

## Frontend and backend boundary

Three.js runs on the client and owns rendering, local camera/interaction state and static asset decoding. Any remote model/config URLs, user-uploaded `.glb` assets or saved scene presets must obey [frontend-security](../frontend-security/SKILL.md) and server-side validation/storage authorization—never execute untrusted scripts or bypass CSP/CORS rules to fetch external 3D assets.

## Common failure modes

- Decorative floating wireframe spheres, neon blobs or particle starfields with no connection to the product or subject.
- Plastic, blown-out or murky scenes caused by missing `SRGBColorSpace`/tone mapping, uncalibrated IBL, default flat lighting or heavy bloom obscuring foreground typography.
- Scroll-trapping `OrbitControls`, missing `prefers-reduced-motion` handling, zero static fallback on WebGL/asset failure, or GPU memory leaks on repeat navigation.

## Completion criteria

The 3D scene strengthens the agreed visual concept with calibrated lookdev, bounded `.glb`/texture budgets, non-blocking DOM content/controls, clean GPU resource disposal, accessible reduced-motion/keyboard behavior and an art-directed static fallback. Rendered checks on desktop/mobile, failure recovery and repeat navigation are recorded separately through [frontend-validation](../frontend-validation/SKILL.md).

## Related references

- [threejs-guide.md](../../references/threejs-guide.md) — lookdev, PBR lighting, glTF/KTX2 asset budgets, lifecycle/disposal checklist and reference sketch
- [design-delivery-playbook.md](../../references/design-delivery-playbook.md#style-directions-and-threejs) — style-direction mapping and cross-package 3D delivery summary

