# Browser Delivery, Failure and Lifecycle Verification

Use with [frontend engineering](../skills/frontend-engineering/SKILL.md), [API integration](../skills/api-data-integration/SKILL.md), [security](../skills/frontend-security/SKILL.md), [performance](../skills/frontend-performance/SKILL.md) and [validation](../skills/frontend-validation/SKILL.md). Select the relevant cases for the actual rendering/deployment model. This is not a requirement to add SSR, offline storage, a service worker or another test runner.

## Establish the supported environment

Record actual framework/version, static/SSR/SPA/island rendering, base path/origin, production build, supported browser versions and existing polyfill/feature strategy. Check standards support before using newer CSS/HTML/browser APIs. Prefer a usable platform fallback; neither a compatibility percentage nor viewport emulation proves behavior on another browser/device.

Map initial HTML, hydration/public serialized state, route/data loaders, chunks/assets, API credentials, storage/cache and any third-party widgets. Separate browser-delivered public configuration from server-only dependencies and secrets. Test the production output when the claim concerns delivery; a development server may mask route or asset defects.

## Runtime evidence matrix

| Condition | Expected outcome to define and observe | Important boundary |
| --- | --- | --- |
| Direct nested entry, refresh, history and base path | Correct route/status/assets and coherent URL/state | Hosting rewrites/status versus client navigation |
| Slow or failed code chunk after a deployment | Useful retry/reload guidance without an automatic reload loop or lost unsaved work | Asset retention/versioning and existing router/error boundary |
| Initial server/client render | Stable content/IDs and controlled hydration, no leaked public payload | Actual SSR framework rules; do not hide warnings with blanket suppression |
| Font/image/widget failure | Readable content, useful alternative and stable important controls | Rendered fallback, not merely a CSS declaration |
| Denied/quota-limited browser storage | Core task remains usable or limitation is explicit | No assumptions that local/session storage always works |
| Offline, reconnect, timeout or service failure | Honest pending/error/stale state, draft preserved appropriately, bounded recovery | Network availability is not proof an API is reachable |
| Suspend/resume and Back/Forward restoration | Fresh enough authorized state, no duplicate subscriptions/effects | Browser lifecycle, identity/cache policy and actual server enforcement |
| Account/tenant switch and late response | No prior identity's private result or success action reaches the new session | Request identity generation, cache partitioning and service policy |
| Repeated mount/navigation | Timers/listeners/observers/streams cleaned up; no growing duplicate work | Actual lifecycle and resource observations |

Use deterministic request/asset fixtures for failure cases and authorized real services for claims about server enforcement/persistence. Do not turn an injected expected failure into a general product-error claim. Capture expected/observed state, actual browser/build, mock/real boundary and evidence.

## Hydration and progressive delivery

Keep initial output deterministic where the framework requires it. Follow its supported facilities for IDs, dates/locale/timezone, random values and browser-only APIs. Do not render one user's cached data into another request or serialize private fields merely because they are available server-side. A server component is not automatically an authorization boundary.

Retain useful content and native form/link behavior when optional enhancement fails. For features whose core task truly requires JavaScript, provide a comprehensible failure/recovery path rather than promising full no-JavaScript support. Keep disabled/pending states finite and avoid content permanently hidden behind animation or an observer.

Failed chunks need coordination with actual deployment caching and asset version retention. Do not clear arbitrary user storage, disable cache policy, force insecure content or repeatedly reload to conceal the error. Offer recovery consistent with preserving drafts and actual data safety; changing hosting configuration remains within its real authorization scope.

## Identity, caches and browser history

Treat HTTP cache, application query cache, browser history/bfcache and service-worker storage as different mechanisms. Clearing a query cache alone does not establish that an old page cannot reappear. Test logout/revocation and Back/Forward on supported browsers using the actual sensitivity policy. Revalidate or restrict stale protected UI as needed, and retain server checks on every protected operation.

[Browser bfcache guidance](https://web.dev/articles/bfcache) documents restoration from preserved page state. Do not assume every history navigation reloads or that one cache header has identical behavior in every engine/version. Use the framework/platform lifecycle facilities and actual observations rather than a universal unload handler.

If a service worker/offline feature already exists, review cache classification, updates, stale chunks, private-response retention, logout/account switching and cleanup. Do not add offline caching by default or claim that showing an old successful page means its data is current. Draft persistence also needs purpose, sensitivity, expiry and recovery ownership.

## Inputs, privacy and third parties

Exercise composition input where applicable: IME text must not trigger premature submission/search while the composition is unfinished. Preserve supported paste, autofill and password-manager behavior. Browser validation and parsing follow the actual locale/field contract; do not replace names or dates with a Latin-only regex to fit a layout.

Third-party analytics, chat, maps, videos and embeds may affect interaction latency, layout, accessibility and data disclosure. Inventory actual recipients and initialization/storage behavior; use the project's approved consent/privacy requirements without inventing a legal policy. A fallback or blocked embed must leave an honest usable task path. Do not expose input values, sensitive routes or identity data in telemetry/screenshots just to diagnose a UI problem.

## Close the delivery review

Reuse the [frontend evidence template](frontend-validation-guide.md) and the [shared quality gate](../../software-quality/SKILL.md). Report source/build, rendered appearance, interaction, real-service integration, AT, browser/device coverage and deployed controls as distinct evidence. Recheck the final revision after fixes. Missing production preview, browser, device, AT, service or permissions remains an explicit limitation; it cannot become an inferred pass.
