---
name: frontend-performance
description: Measure and improve frontend loading, responsiveness, visual stability, asset delivery, bundles, and rendering in the existing stack. Use for slow pages, heavy media or JavaScript, rendering bottlenecks, performance budgets, or a requested performance review; require evidence before claiming an improvement.
---

# Frontend Performance

## Purpose

Improve the user's experience by finding measured bottlenecks and making proportionate changes.

## When to activate

Activate for a demonstrated slowdown, image/font-heavy page, new costly feature, bundle growth, or a performance review. Do not add profiling infrastructure or optimize every render for an ordinary copy edit.

Read the [performance checklist](../../references/performance-checklist.md) for measurement conditions, diagnostic examples, budgets, and before/after evidence. Use [frontend engineering](../frontend-engineering/SKILL.md) for general implementation and [frontend validation](../frontend-validation/SKILL.md) to consolidate findings.

## Scope and boundaries

Own measurement and justified loading, asset/font, bundle, rendering and interaction-cost improvements. Design systems defines visual tokens; responsive-accessibility defines adaptive/accessible behavior; backend/hosting owns origin/CDN configuration. Frontend-validation consolidates observed results.

## Workflow

1. Inspect the real framework/version, rendering mode, build scripts, assets, routes, dependencies, delivery configuration, and any existing analytics/budgets. Distinguish dev behavior from optimized production output.
2. Select representative pages and interactions. Record a baseline in the available production preview or test deployment: environment, tool/version, viewport, cache, network/CPU settings, data state, and repeated runs where needed to interpret noise.
3. Separate field measurements from lab diagnostics. Core Web Vitals concern LCP, INP, and CLS; field assessment uses the 75th percentile, segmented by device class. A single lab run or Lighthouse score is not field compliance, and Total Blocking Time is not INP.
4. Diagnose the largest observed cost: server wait, discovery/transfer, critical rendering, main-thread work, layout shifts, slow event handlers, repeated requests, or unnecessary component work. Use network/performance traces, existing bundle reports, and framework profilers when available.
5. Change the smallest relevant cause. Prefer removing waste, right-sizing media, delaying noncritical work, and reusing framework capabilities before adding dependencies or caches. Preserve accessibility, content visibility, design intent, and functional behavior.
6. Remeasure under comparable conditions. Check affected routes/interactions and regressions, then report baseline/result, units, artifacts, uncertainty, and unmeasured field/server behavior. Do not claim an improvement if no comparable measurement was made.

## Implementation rules

- Images: right-size variants for actual rendered widths/density, accurate `sizes`, useful formats/fallbacks for supported browsers, intrinsic dimensions/aspect ratio, and deliberate art direction. Keep the actual LCP image discoverable and avoid lazy-loading it. Lazy-load appropriate offscreen media; do not mark every image high priority.
- Fonts: load the families, weights, subsets, and scripts actually needed; preserve language coverage/licensing. Choose display/fallback metrics deliberately and preload only genuinely critical resources. Do not trade readable text for invisible-content performance tricks.
- JavaScript/CSS: use the existing framework/bundler's route/feature splitting, measure import cost, and defer genuinely noncritical widgets. Avoid tiny chunks with new waterfalls, eager imports defeating lazy boundaries, and custom CSS extraction that breaks cascade or causes unstyled flashes.
- Rendering: measure before adding memoization, virtualization, workers, or a store. Remove duplicate state/effect loops and oversized subscriptions first. For a genuinely large list, weigh virtualization against search, semantics, focus, and content discoverability.
- Interaction work: keep urgent input feedback responsive; move independent expensive processing off the critical path using the stack/platform facilities supported by the project. Prefer transform/opacity for motion; layout-changing animation still costs layout even when measurement code is absent.
- Delivery: inspect caching/compression and CDN behavior where accessible. Use immutable caching for content-addressed static assets, not a blanket rule for HTML or personalized data. Treat byte/request budgets in the [performance checklist](../../references/performance-checklist.md) as project starting points with explicit units and exceptions, not universal standards.
- Include relevant repeat navigation, long sessions, background/resume and data refresh when the workload requires them. Diagnose accumulating listeners, retained objects, streams, third-party work or repeated requests before adding a cache/worker. Preserve usable recovery after code/asset failures and the actual supported-browser scope using [browser delivery](../../references/browser-delivery-playbook.md).

## Stack-aware example

If a gallery route loads a large chart/editor dependency on the home page, inspect the bundle/import graph. Place that dependency behind the existing route or interaction boundary only if it is not required initially, and provide a usable loading/error state. Compare home-page initial bytes and loading behavior before/after, then open the gallery directly to catch a new waterfall or failed chunk.

For static HTML, optimizing image discovery and removing an unused widget may be enough. Astro/island architectures can limit client hydration; React applications can use established lazy route boundaries and profiler evidence; server-rendered frameworks need attention to both server response and client hydration. Inspect installed APIs before prescribing version-specific configuration.

## Frontend and backend boundary

Frontend owns asset requests, client bundles, layout stability, and browser work. Origin response time, query cost, compression/headers, CDN policy, and service limits may require backend/hosting changes. Report those findings and implement only the authorized layer; do not add a client cache that leaks private data or disguise slow service responses with a fake success state.

For a Three.js scene, coordinate glTF/KTX2 budgets, pixel-ratio capping and loop pausing with [threejs-3d](../threejs-3d/SKILL.md), comparing the poster and scene paths on representative hardware and measuring asset transfer, frame cost and cleanup after repeat navigation via the [3D implementation guidance](../../references/design-delivery-playbook.md#implement-and-verify-the-3d-layer).

## Common failure modes

- Reporting a Lighthouse score as all-browser or field performance; measuring only dev mode; changing throttling/cache between comparisons.
- Lazy-loading the hero, preloading every font, shipping full-resolution gallery assets, or installing an animation library for a minor effect.
- Memoizing everything, splitting every component, hiding content until animation completes, or using a skeleton to conceal an endless request.
- Declaring CLS zero from image dimensions alone, or declaring INP passed without interaction measurements.

## Completion criteria

Document the bottleneck, justified change, and comparable measurements actually obtained. Verify affected behavior, content, accessibility, and layout; list existing budgets met/missed and field/tool/hosting gaps. Use Passed/Failed/Not tested/Blocked accurately. No performance or browser pass may be inferred from a code edit or a build alone.
