# Frontend Performance Checklist

Reference for [Frontend Performance](../skills/frontend-performance/SKILL.md). Use it to measure a real bottleneck and document changes, not to produce a score without evidence.

## Measurement record

For each measured page/journey, record the URL/build, dev versus production, tool/browser version, date, viewport/device class, network/CPU settings, cache state, data/service conditions, run count, metric units, and evidence artifact. Separate a local observation from a field dataset. Repeat noisy comparisons under equivalent conditions and report a representative summary without hiding outliers.

| Signal | Useful interpretation | Limitation |
| --- | --- | --- |
| Field LCP / INP / CLS | Real-user loading, interaction, and stability | Requires sufficient real observations and scope/device segmentation |
| Lab trace or Lighthouse navigation | Reproducible diagnosis of load and main-thread work | A single navigation does not represent all real interactions or field outcomes |
| Interaction trace | Work around a specific click/type/navigation | Covers the scenario actually exercised, not every journey |
| Bundle/import report | Shipped modules, chunk boundaries, duplication | Byte size alone does not establish execution or UX cost |
| Network/resource inspection | Discovery, transfer, caching, failures | Local infrastructure can differ from production delivery |

The current good Core Web Vitals thresholds are LCP ≤2.5s, INP ≤200ms, and CLS ≤0.1 at the field 75th percentile, segmented across mobile/desktop. Lab values and field results must be reported separately; TBT is a diagnostic, not a substitute INP result. Verify evolving metric definitions against [web.dev's Web Vitals guidance](https://web.dev/articles/vitals).

## Diagnose before choosing a fix

| Observation | Investigate | Candidate change, if evidence supports it |
| --- | --- | --- |
| Slow initial content despite small assets | Redirects, service/origin wait, render blocking | Address the actual delivery/rendering boundary |
| Large image arrives late | Resource discovery, CSS/JS-dependent URL, priority | Make the actual LCP resource discoverable and appropriately prioritized |
| Large transfer for small rendered media | Variant widths, `sizes`, density, format | Right-size responsive assets, preserve quality and crops |
| Text shifts on font arrival | Fallback metrics, display choice, used weights | Match fallback metrics and load only useful font resources |
| Slow typing/list updates | Long handlers, repeated derived state, broad subscriptions | Reduce critical work and narrow ownership; profile before memoization |
| Home page imports rare heavy feature | Import graph and eager re-exports | Split the appropriate route/feature, check direct entry and error state |
| Many small sequential chunks | Dependency waterfalls, over-splitting | Regroup useful boundaries and verify initial/next-route costs |

For LCP, distinguish server delay, resource discovery/transfer, and render delay before optimizing image bytes alone. See [web.dev's LCP diagnosis](https://web.dev/articles/optimize-lcp).

## Images and media

- Identify the actual LCP candidate in relevant viewports; it may be text rather than an image.
- Use intrinsic dimensions/aspect ratio to reserve space, but still measure shifts caused by fonts, injected content, and controls.
- Match responsive candidates and `sizes` to actual layout; preserve alt text and deliberate crops. Check supported image formats and fallback behavior.
- Do not lazy-load the LCP/critical above-fold image. Use native lazy loading for suitable offscreen media; avoid preloading an entire gallery.
- Avoid autoplay/background video when still imagery meets the need. Defer heavy embeds with an accessible activation path where appropriate.

Illustrative responsive image for a layout with a 960px content cap; adapt `sizes`, variants, and priority to actual measured layout:

```html
<img src="/images/studio-960.webp"
     srcset="/images/studio-480.webp 480w, /images/studio-960.webp 960w, /images/studio-1920.webp 1920w"
     sizes="(min-width: 1000px) 960px, calc(100vw - 40px)"
     width="1920" height="1280"
     alt="The studio's printing press beside the workshop windows"
     fetchpriority="high">
```

Use high priority only if this image warrants it; the example is not an instruction to generate those assets or mark every media item critical.

## Fonts, CSS, and JavaScript

- Inventory downloaded families/weights/subsets; preserve scripts/languages and licensed use. Verify readable fallback when font requests fail.
- Preload only a small set of actually critical resources. The chosen display strategy must not hide necessary text or create unacceptable shifts.
- Reuse the installed framework's CSS delivery and splitting. Hand-inlining all CSS or delaying all styles can worsen caching, cause flashes, or break ordering.
- Inspect duplicate modules, locale packs, icon imports, editor/chart code, and third-party widgets before adding an analyzer dependency.
- Apply lazy boundaries around real routes/features, not every primitive. Verify fallback, failed-chunk recovery, direct entry, and subsequent navigation.
- Profile rendering before memoization/virtualization/workers. A reusable list with 12 items rarely needs the same treatment as a live table with thousands.
- Keep useful feedback and semantics intact; do not hide content, accessibility features, or errors to improve a score.

## Budgets and delivery

Use the site's existing budgets first. This reference is the package owner of optional starting budgets; they are not universal app requirements. Record whether bytes are raw, compressed transfer, per-route initial, or total; do not compare unlike units. Make exceptions explicit and tie them to actual requirements.

Inspect compression/cache headers on the actual relevant deployment when possible. Hashed public static assets may support long immutable caching; HTML freshness, service data, private responses, and identity-bound caches need separate policies. Server/CDN changes require the corresponding authorized configuration, not a client-side assumption.

### Optional budget starting points

Use only applicable rows and define scope. Here kB = 1,000 bytes and MB = 1,000,000 bytes; raw JS is emitted uncompressed source, while font/page figures are transferred bytes for the stated route/load. Exclude cache ambiguity by recording the measurement conditions.

| Signal | Illustrative planning target | Notes |
| --- | --- | --- |
| LCP / INP / CLS | ≤2.5s / ≤200ms / ≤0.1 | Good field thresholds described above; lab evidence is separate |
| TTFB | ≤0.8s | Planning target; diagnose origin/network boundaries |
| Initial JS / total route JS | ≤200kB / ≤400kB raw | Content sites may need much less; app requirements can justify more |
| Webfonts | ≤100kB transferred | Account for actual used files, scripts and warm/cold conditions |
| Total route transfer | ≤1.5MB marketing; ≤0.8MB content | Illustrations, video and product needs may justify exceptions |
| Requests | ≤60 per initial load | Count is diagnostic, not a user-experience score |

Reserve space for media and measure actual image/font/injected-content shifts. A font-attributed CLS sub-budget such as 0.05 can help a project investigate font shifts; it is not a separate Web Vital threshold or automatically measurable attribution. Never infer zero CLS from dimensions alone.

### Font example

Choose font-display and preload from actual readability, language and load requirements. Avoid blank essential text; font-display: block is not the default solution for display faces. Preload only resources shown to be critical. Self-hosting or authorized hosting can both fit the project. Preserve the real script coverage when subsetting.

```css
/* Illustrative metrics only: derive overrides from the actual chosen pair. */
@font-face {
  font-family: "Text Fallback";
  src: local("Arial");
  size-adjust: 107%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
body { font-family: "MyTextFace", "Text Fallback", system-ui, sans-serif; }
```

Block font requests and check legible fallback; compare actual load/shift results before claiming improvement.

## Before/after evidence

When the reported problem concerns long sessions or repeated navigation, measure the actual lifecycle: retained objects/subscriptions, pending work, third-party execution and recovery after asset failures. Select cases from [browser delivery](browser-delivery-playbook.md); a cold-load score alone cannot diagnose progressive memory growth or stale deployment chunks.

Report: bottleneck and artifact; change and reason; comparable conditions; measured baseline/result; affected routes/interactions checked; budget outcome; and remaining field/server/browser gaps. If no performance tool was available, describe a source-level improvement as unmeasured. Do not invent values, a Lighthouse run, field compliance, cross-browser results, or a regression-free claim.
