# Design Delivery and Content Resilience

Use with [art direction](../skills/design-art-direction/SKILL.md), [design systems](../skills/design-systems/SKILL.md), [interaction UX](../skills/interaction-ux/SKILL.md) and [visual QA](../skills/anti-ai-slop-qa/SKILL.md). This reference connects their decisions to an actual implemented result. It adds no new design style, viewport standard or compulsory document for a small fix.

## Make quality observable before polishing

For substantial new work, record the user's main task, approved content/assets, required routes/states, existing visual constraints, supported browsers/languages and actual service boundaries. Choose observable acceptance conditions rather than labels such as premium or polished. Keep this in the existing brief or task record; reuse answered requirements.

| Decision | Useful acceptance condition | Evidence |
| --- | --- | --- |
| Information hierarchy | Reader can find the offer, relevant work or next task without decorative obstruction | Actual rendered scan path at affected sizes; user study only if one occurred |
| Composition | Grid, type, imagery and density support this content and survive narrow/short views | Representative views plus real long/short content |
| Interaction | The labeled task completes and has understandable rejection/recovery | Actual actions, keyboard/focus and service boundary |
| Repeated system | Shared roles and states remain coherent across real consumers | Canonical tokens, affected components, themes and state comparisons |
| Delivery | Direct entry and refresh work with actual assets and useful failure states | Production-preview/served observations, separately from source/build |

Build a representative slice with real content and one important interaction before propagating a large new system. Include a difficult state such as a long error or empty dataset. Fix the underlying hierarchy/state contract before applying the pattern to many screens. Preserve an approved reference when matching it is the actual request; novelty is not a requirement.

## Style directions and Three.js

Choose composition and imagery from the subject and audience. Evaluate the 3D opportunity for any direction, including styles outside this table.

| Direction | Design choice | Possible Three.js use |
| --- | --- | --- |
| Editorial or minimalist | Establish a strong reading order and intentional image crops | One inspectable object beside readable captions |
| Product or commerce | Show real materials, dimensions and practical comparisons | Rotation, material variants or an assembly view |
| Cinematic or immersive | Frame a subject-specific focal point with clear navigation | An environment or spatial narrative |
| Brutalist, retro or playful | Carry one graphic rule through type, grid and controls | A low-poly or pixel-inspired scene using the same rules |
| Portfolio or gallery | Give actual work enough scale to read and credit the contribution | An interactive model supported by stills and a description |
| Dashboard or technical | Prioritize labels, exceptions, comparisons and actions | A spatial model with a corresponding list, table or summary |

### Implement and verify the 3D layer

Delegate Three.js (`mrdoob/three.js`) lookdev, PBR lighting/materials, `.glb`/KTX2 asset budgets, lazy loading, lifecycle `.dispose()` cleanup, accessibility and static-poster fallbacks to [threejs-3d](../skills/threejs-3d/SKILL.md) and [threejs-guide.md](threejs-guide.md). Keep essential text, navigation and controls in real DOM, verify scene and fallback separately across wide/narrow sizes, reduced motion, asset failure, resize and repeat navigation, and pass rendered checks to [frontend-validation](../skills/frontend-validation/SKILL.md).

## Match density and structure to the product

| Surface | Prioritize | Avoid |
| --- | --- | --- |
| Marketing/content | Specific argument, credible evidence, readable sections and clear action | Mandatory feature-card/FAQ/pricing sequences or decorative empty sections |
| Dashboard/admin | Task hierarchy, readable data, meaningful status, filters and authorized actions | Turning every metric into a nested card or hiding important columns for appearance |
| Forms/settings | Grouping, labels/help, draft/committed distinction and recovery | Placeholder-only labels, unexplained disabled actions or clearing failed input |
| Catalog/search | Scanable comparison, real facets/order/page semantics, useful empty state | Filtering only a remote page while implying a full dataset |
| Work/gallery | Large meaningful artifacts, useful captions and actual contribution | Tiny unreadable mockups, excessive chrome or invented evidence |

For tables, distinguish row navigation, selection and row actions; avoid nested interactive targets. Scope bulk actions to visible/selected/all-matching records explicitly, show their consequences and respect server permissions. Preserve semantics, keyboard access, content and the existing accessibility owner's narrow-screen strategy. Charts need a usable explanation or data alternative appropriate to their purpose, not just attractive colors.

## Stress the real content contract

Select cases relevant to the actual feature rather than testing every possible locale on a single-language static page:

- Long and short headings, legitimate long names/URLs, missing optional fields, no image, broken media and varied aspect ratios. Layout must not depend on perfectly even copy.
- Zero, one, many and maximum-supported items; large/negative/zero quantities where valid; unavailable values and explicit unknown totals. Avoid implying precision or completeness that the API does not supply.
- Loading, empty, permission-denied, invalid, partial and failed states. Skeletons reserve plausible space; they do not invent final content or hide an endless request.
- Supported languages/scripts, translation expansion, mixed-direction identifiers, actual date/number/currency formats and timezone meaning. Locale formatting does not perform currency conversion or validate a business rule.
- User text resizing, relevant zoom/input/AT conditions and reduced motion using the [existing accessibility matrix](../skills/responsive-accessibility/SKILL.md). Do not repeat a second viewport checklist here.

Use explicit `lang`/`dir` where needed and logical inline/block properties for direction-dependent layout. Preserve natural DOM reading order; mirror directional controls only when their meaning requires it. Isolate mixed-direction user content with suitable platform markup. [MDN logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values) explains the layout model; actual supported scripts still need rendered inspection.

Truncate only when the task retains meaning and a usable way to obtain the full value exists where necessary. A hover tooltip alone is insufficient for touch/keyboard access. Wrap or scroll the appropriate content region instead of forcing an entire page to overflow. Nonbreaking spans/manual line breaks need checks at real narrow and translated widths.

## Complete the visual system through states

For each actually reused control/composition, define only relevant states: default, hover, focus-visible, pressed/selected, disabled, pending, invalid and success. Assign clear semantics and accessible behavior; state is not a reason to multiply component variants or global tokens. Review intended themes, forced-colors and font/media fallbacks with the owning specialists.

Use a consistent icon family and optical sizing; label unfamiliar or consequential icon-only actions. Define overlays/sticky elements through a small layering policy so focus, menus, notices and dialogs remain reachable. A z-index escalation contest is not a layering system. Keep motion tied to continuity or feedback, interruptible where necessary, and readable without animation.

## Review implementation against intent

Compare the agreed direction with actual rendered routes/states at recorded conditions. Find concrete hierarchy, crop, spacing, state or content failures; distinguish those from taste. A screenshot documents appearance at that instant, not keyboard behavior, integration or a successful submission.

For maintained screenshot tests, use controlled fixtures, environment/fonts and reviewed baselines. Investigate the changed region before accepting it; do not set a broad threshold that hides real regressions or demand pixel identity across unrelated browser/platform renderers. Existing brand patterns, system fonts, cards and gradients can all be good decisions when they serve the task.

Pass the original expected outcome, actual evidence, finding impact and recheck to [frontend-validation](../skills/frontend-validation/SKILL.md). If no browser/rendering is available, describe implemented design intent and leave appearance/runtime unverified. Do not score a design as original or user-tested without corresponding evidence.
