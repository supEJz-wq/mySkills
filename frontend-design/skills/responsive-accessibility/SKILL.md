---
name: responsive-accessibility
description: Implement and verify responsive layouts, semantic HTML, keyboard/focus behavior, screen-reader support and reduced-motion behavior. Use for adaptive or accessible frontend work and scoped reviews; observed checks do not alone establish full WCAG conformance.
---

# Responsive & Accessibility

## Purpose

Make the interface usable across relevant viewport, input, zoom, assistive-technology and motion conditions. Own responsive adaptation and accessible implementation details, using WCAG 2.2 AA criteria where applicable. A scoped review is not a claim of complete conformance.

## When to activate

Use for adaptive layout, new/changed interactive or semantic UI, and accessibility defects/reviews. Select affected conditions for small changes; a full review covers representative pages, states and supported use conditions.

## Scope and boundaries

Own semantics, keyboard/focus, screen-reader support, names/errors, contrast, reflow, target size and reduced-motion behavior. Interaction-ux owns the user's complete flow; design systems records agreed values. Frontend-testing owns maintained automated tests; frontend-validation selects and consolidates checks/results, reusing the same evidence.

## Workflow

1. Inspect actual markup, existing accessible primitives, responsive styles and the supported browsers/content/tasks.
2. Identify affected layout and input states; select the relevant matrix conditions below.
3. Implement semantic HTML and content-first adaptation; choose native controls or proven accessible patterns before custom roles.
4. Exercise keyboard, layout, contrast and applicable zoom/AT/media conditions. Automated scans supplement manual observation.
5. Fix in scope, retest affected states and report exact conditions/evidence and gaps through frontend-validation.

## Implementation rules

### Responsive verification matrix

For a full responsive review, render the relevant matrix and capture screenshots as visual evidence. For a scoped change, test affected conditions and identify untested ranges. A resize alone does not establish layout quality; distinguish recorded screenshots from actual interaction/DOM observations rather than claiming one proves the other.

| Condition | Starting samples for a full review | Watch for |
| --- | --- | --- |
| Narrow reflow | 320 CSS px width for vertical content | Overflow, clipped text, controls; allowed essential two-dimensional content handled separately |
| Mobile | 375 × 812 and 430 × 932 | Real text wrapping, navigation, crops, on-screen keyboard where testable |
| Tablet | 768 × 1024 | Column/sidebar and nav transitions |
| Laptop | 1280 × 800 | First-screen hierarchy, container width, short panels |
| Wide desktop | 1920 × 1080 | Capped content, sharp media, readable measure |
| Breakpoint edges | Just below/above actual CSS transitions; add 1024/1440 when affected | Intermediate layouts, not only device presets |
| Resize text / zoom | Text up to 200%; reflow via a 1280px starting viewport at 400% zoom | Content/function retained; verify actual viewport and rounding |
| Short height | Landscape phone or constrained-height dialog | Reachable controls, scrolling and sticky elements |

These are coverage samples, not guarantees for every width or physical device. [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) and [resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) are distinct criteria; horizontal-writing alternatives and essential two-dimensional content need their applicable treatment.

Also check offered themes, relevant `prefers-reduced-motion` behavior, and printing when the content is meant to be printed (menus, CVs, invoices, articles). Do not add dark mode or a print stylesheet solely to fill a checklist.

### Horizontal scroll

At a narrow viewport, compare the root scroll width with its client width. A difference can identify page-level overflow; intentional scrollers and scrollbar rounding need separate inspection. A useful diagnostic for elements extending rightward is:

```js
[...document.querySelectorAll('*')]
  .filter(el => el.getBoundingClientRect().right > window.innerWidth + 1)
  .map(el => `${el.tagName}.${el.className} → ${Math.round(el.getBoundingClientRect().right)}px`);
```

Usual causes: fixed-width elements, unbroken long strings (add `overflow-wrap: anywhere`), `minmax(20rem, 1fr)` grids without `min(100%, 20rem)`, tables, absolutely-positioned decoration, and `100vw` inside a padded container (use `100%` instead).

### Breakpoint discipline

Add a breakpoint when the content breaks, not at a device width. A site built with intrinsic layout often needs two or three. Every breakpoint should be justified by a specific problem you can name.

Use container queries when a component's layout depends on its own width rather than the viewport's — cards in a sidebar versus cards in a main column, for example:

```css
.card-wrap { container-type: inline-size; }
@container (min-width: 30rem) {
  .card { grid-template-columns: 12rem 1fr; }
}
```

### Tables and data on small screens

In order of preference: allow horizontal scroll with the table's caption/first column sticky; restructure into definition lists at narrow widths; or summarise and link to the full data. Never hide columns silently, and never let a table's scroll container trap focus.

```css
.table-scroll { overflow-x: auto; }
.table-scroll table { min-width: 40rem; }
```

Confirm keyboard users can reach and scroll the region in supported browsers. Add `tabindex="0"` if otherwise needed and an accessible name/region role when useful; avoid redundant tab stops and landmark noise. Retain table/header semantics when restructuring.

### Touch and pointer

- Aim for comfortable primary targets around 44×44 CSS px where practical. [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) requires 24×24 CSS px or its actual spacing/equivalent/inline/user-agent/essential exceptions. No universal 8px gap substitutes for that test.
- No hover-only affordances: information revealed on `:hover` must also be reachable by focus and by tap. `@media (hover: hover)` for pointer-specific enhancement.
- Multipoint/path-based gestures need a single-pointer alternative where 2.5.1 applies; dragging needs a non-drag single-pointer alternative under 2.5.7, subject to their actual exceptions.
- Test with the pointer coarse: does the nav close when a user taps outside it? Do carousels have visible controls, not just swipe?

### Mobile navigation

Pick one and implement it properly:

- **Condensed header nav** (4–5 items, fits at 375px) — best when it genuinely fits. Don't force it.
- **Disclosure navigation** — a `<button aria-expanded="false" aria-controls="mobile-nav">` toggling normal links. Keep a logical tab sequence; support appropriate dismissal/focus return without imposing modal focus trapping or scroll locking. If the chosen design is a modal drawer, use the dialog pattern with deliberate initial focus, containment, inert background, and restored scrolling/focus on close. Coordinate the full flow with [Interaction UX](../interaction-ux/SKILL.md).
- **Bottom action bar** — for app-like sites; keep it to 3–5 actions and don't cover content (add `padding-bottom: env(safe-area-inset-bottom)` and bottom padding on the page).

Common defects: the toggle has no accessible name; `aria-expanded` never updates; focus stays behind the closed panel; the panel is only visually moved offscreen and its links remain in the tab order; the close button is under the fold.

### Fluid type and spacing

```css
h1 { font-size: clamp(2.25rem, 1.5rem + 3.75vw, 4.5rem); }
```

Check clamp endpoints, intermediate wrapping and zoom behavior. The example caps the heading at 2.25–4.5rem; other formulas can undersize or oversize it. Cap section padding when helpful, for example `padding-block: clamp(3rem, 2rem + 5vw, 6rem)`.

## Accessibility: WCAG 2.2 AA

Work through this in order. Earlier items cause more harm when missed.

### 1. Keyboard (2.1.x, 2.4.x)

- [ ] Every control is keyboard-reachable in a meaningful order. Composite widgets may use one Tab stop plus arrow-key navigation; do not force every option into the Tab sequence.
- [ ] Keyboard focus is visible and not entirely hidden by author-created content. Aim for a clear ≥2px indicator with ≥3:1 adjacent contrast as a design target; do not present it as the exact AA rule. Check [Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), focus-not-obscured and applicable non-text-contrast criteria separately.
- [ ] No `outline: none` without a replacement. `:focus-visible` styling present.
- [ ] No keyboard traps: Tab and Shift+Tab can leave every component. Modals trap intentionally and `Esc` escapes.
- [ ] No keyboard-only operation requiring timing or dexterity; no key chords without an alternative.
- [ ] Custom widgets have correct roles and key handling (tabs: arrows; combobox: arrows + Enter + Esc; disclosure: Enter/Space).
- [ ] Focus not obscured by sticky headers or cookie bars — add `scroll-margin-top` to heading targets and ensure focus scrolls into view.
- [ ] Repeated content has an effective bypass mechanism; a working early skip link is a useful default for site navigation.

Complete the selected journey using keyboard navigation/activation and record any point requiring a pointer. Keyboard testing and screen-reader browse-mode navigation are distinct checks.

### 2. Structure and semantics (1.3.1, 2.4.x, 4.1.2)

- [ ] A clear page-level heading and logically nested headings describe structure. A single `h1` is a useful convention, not itself a universal WCAG pass/fail rule.
- [ ] Landmarks present: `banner`, `navigation` (labelled when there are several), `main`, `contentinfo`.
- [ ] Lists are lists, tables are tables with `<th scope>`, quotes are `<blockquote>`, dates use `<time>`.
- [ ] Every control has an accessible name from a real `<label>`, `aria-label`, or content — check with an inspector, not by eye.
- [ ] `aria-*` used only where HTML falls short. Wrong ARIA is worse than no ARIA.
- [ ] `lang` on `<html>`; `lang` on passages in another language.
- [ ] Reading order in the DOM matches visual order (check with CSS disabled).
- [ ] Dynamic content changes announced: `role="status"` for polite, `aria-live="assertive"` sparingly.

### 3. Contrast and color (1.4.3, 1.4.1, 1.4.11)

- [ ] Body text ≥ 4.5:1 against its background. Measure it — don't eyeball it.
- [ ] Large text (≥24 CSS px, or ≥14pt bold, approximately 18.667 CSS px) ≥3:1; do not round a smaller size into the exception.
- [ ] Visual information needed to identify authored controls/states or understand graphics meets applicable 3:1 adjacent-color contrast; decorative/inactive and other criterion exceptions are distinct. See [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- [ ] Text over images is measured against the worst-contrast region behind each text color across relevant crops/states. Add a scrim, backing or another treatment if required for legibility; none is mandatory if contrast already holds.
- [ ] No information conveyed by color alone. "Required fields in red" needs an asterisk or text. Chart series need patterns, labels, or direct annotation. Error states need perceivable text/programmatic identification; an icon is optional.
- [ ] Placeholder text meets contrast (placeholders at 40% grey almost never do) and is never the only label.
- [ ] Disabled states are exempt from contrast minimums, but still need to look disabled.

Tools: browser devtools contrast picker, the installed automated checker where applicable, or a computed check. Record actual foreground/background values and the calculated ratio; do not copy an example's asserted result. See the [color reference](../../references/color-system.md) for an sRGB calculation helper and its limitations.

### 4. Zoom, reflow, and text (1.4.4, 1.4.10, 1.4.12)

- [ ] Up to 200% text resize retains content/function. Reflow at the equivalent 320 CSS px width (for vertical content, e.g. a 1280px starting viewport at 400% zoom) avoids two-dimensional scrolling except content that requires that layout for meaning/use.
- [ ] 320px viewport: same.
- [ ] No fixed-height containers that clip text.
- [ ] [Text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) overrides applied (line-height 1.5×, paragraph spacing 2×, letter-spacing 0.12×, word-spacing 0.16×) cause no loss of content:

```css
/* Temporary user-style test: apply all four together, inspect, then remove. */
* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
p { margin-block-end: 2em !important; }
```

- [ ] Nothing depends on hover to be usable.
- [ ] No `user-scalable=no` or `maximum-scale=1` in the viewport meta — this blocks zoom and is a common violation:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### 5. Forms (3.3.x)

- [ ] Every field has a persistent visible label. Placeholder is not a label.
- [ ] Required fields identified in text, not by color or an unexplained asterisk.
- [ ] Purpose attributes where applicable (`autocomplete="email"`, `name`, `tel`, `postal-code`) — this is 1.3.5 and it materially helps mobile users.
- [ ] Errors identified in text, associated with the field (`aria-describedby`, `aria-invalid="true"`), and announced.
- [ ] Failed submission exposes errors without losing context; a focused error summary with field links or focus on the first invalid field is useful for multi-error forms. Check the native/framework validation behavior before adding competing focus handlers.
- [ ] Nothing is lost on error: entered values preserved.
- [ ] 3.3.7 Redundant Entry: previously entered information in the same process is auto-populated or available for selection unless a criterion exception applies.
- [ ] 3.3.8 Accessible Authentication: cognitive-function tests need a compliant alternative, assistance mechanism or applicable exception. Support password managers and copy/paste; do not block paste into password fields.
- [ ] Session timeouts warned about, or state preserved.

### 6. Motion and media (2.3.x, 2.2.x, 1.4.2)

- [ ] `prefers-reduced-motion` respected; parallax, autoplay carousels, and large scroll-driven animations disabled or simplified.
- [ ] Avoid flashing; assess any necessary flashing media against 2.3.1 frequency and general/red-flash thresholds rather than assuming every flash is equivalent.
- [ ] Auto-playing moving content over 5 seconds can be paused, stopped, or hidden (2.2.2). Carousels need pause controls.
- [ ] No auto-advancing carousels without user control; they break reading and screen-reader use.
- [ ] Media has the applicable captions, transcripts and audio description/equivalent for its content and live/prerecorded context. Captions alone do not describe essential visual information.
- [ ] No audio that plays automatically.

### 7. Content and predictability (2.4.x, 3.2.x)

- [ ] Link text describes the destination. "Read more" ×6 on one page is indistinguishable out of context — add visually-hidden context or use `aria-label` on the link.
- [ ] Page titles unique and descriptive.
- [ ] 3.2.6 Consistent Help: repeated human-contact, self-help or automated-contact mechanisms appear in the same relative order where the criterion applies. Ordinary site search is not automatically a help mechanism.
- [ ] 3.2.4 Consistent Identification: the same component labelled and styled the same everywhere.
- [ ] No context changes on focus or on input (3.2.1, 3.2.2) — don't auto-submit a form on `change` without warning.
- [ ] Abbreviations expanded on first use.
- [ ] Reading level appropriate; complex content explained.

### 8. Assistive technology spot-check

Automated tools catch only a subset of issues. Do a manual pass; do not attach a fixed coverage percentage to an unmeasured audit.

**Screen reader (VoiceOver on macOS/iOS, NVDA or JAWS on Windows, TalkBack on Android):**

- Tab through the page. Is the announcement for each element sensible — name, role, state?
- Navigate by headings. Does the outline make sense?
- Navigate by landmarks. Are they present and labelled?
- Read a form. Are labels, required states, errors, and help text announced?
- Open a modal. Is focus moved, is the background hidden, does it announce?
- Check images. Is alt text meaningful, and is decorative content silent?
- Check tables. Are headers associated with cells?

**Other:**

- Windows High Contrast / `forced-colors` mode: do icons and borders survive? Use `forced-color-adjust: none` sparingly and only where needed.
- `prefers-color-scheme: dark`: is it designed, not inverted? Do images and logos work?
- Speech control (Voice Control / Dragon): can elements be targeted by their visible label? Name must match the visible label (2.5.3 Label in Name).
- Browser zoom to 400% with devtools closed, on a real window.

### Forced-colors and dark mode

```css
@media (forced-colors: active) {
  .button { border: 1px solid ButtonText; }
  .icon   { fill: currentColor; }
}
```

In forced-colors mode, shadows and many authored colors are overridden; URL-based images can remain while non-URL background images such as gradients may be removed. Test actual content in supported browsers. Anything conveyed only by those is lost — borders and text must carry the meaning.

## Common failure modes

- Claiming full WCAG conformance from a scan, screenshot, or one keyboard journey.
- Applying modal focus trapping to a disclosure menu, hiding focused content or replacing native semantics with incomplete ARIA.
- Treating a 44px design target as the exact AA minimum, removing useful table content to stop overflow or disabling zoom.
- Testing only default states, one preset width, or line-height alone for the four-property spacing override.

## Completion criteria

Record the changed scope, actual browsers/viewport/zoom/input/AT conditions, observations, measured contrast where checked, fixes and rechecks. Mark unavailable or unexercised checks accurately using [frontend-validation](../frontend-validation/SKILL.md). A scan covers only its rules; do not infer screen-reader announcements from DOM inspection. Remaining defects are classified by actual impact using validation's severity definitions.

For supported localization, verify script coverage, natural reading/focus order, direction-dependent layout, mixed-direction user content and translated error/help text; logical inline/block properties help without requiring every icon to mirror. Test appropriate composition/paste/autofill behavior, and preserve a full-value path for important truncated content on keyboard/touch. Use the [content stress cases](../../references/design-delivery-playbook.md) and [browser input/lifecycle cases](../../references/browser-delivery-playbook.md) where relevant; do not add locales as a condition of quality.

## Related skills and references

[Interaction patterns](../../references/interaction-patterns.md) supplies flow examples; [frontend-validation](../frontend-validation/SKILL.md) and its [testing guide](../../references/frontend-testing-guide.md) own automation. [Color system](../../references/color-system.md) and [typography guide](../../references/typography-guide.md) contain practical visual examples; this skill owns their accessible-use requirements.
