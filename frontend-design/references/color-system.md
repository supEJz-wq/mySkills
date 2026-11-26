# Color System

Supporting examples for [Design Systems](../skills/design-systems/SKILL.md) and [Art Direction](../skills/design-art-direction/SKILL.md). Use the sections needed for palette/ramp/theme decisions. [Responsive-accessibility](../skills/responsive-accessibility/SKILL.md) owns contrast and non-color-cue requirements; this reference provides calculation and implementation examples.

## Constructing a ramp

OKLCH can make lightness/chroma changes easier to reason about than HSL, but actual display gamut and contrast still need checking. Preserve the existing project's notation and browser requirements; neither OKLCH nor hex is mandatory for every system. Equal HSL lightness does not imply equal perceived brightness.

Illustrative warm ramp; inspect gamut and actual display values before use:

```css
/* L: lightness; C: chroma; H: hue angle. */
--clay-300: oklch(0.82 0.075 45);
--clay-500: oklch(0.64 0.135 42);
--clay-700: oklch(0.48 0.130 40);
```

Reduce chroma toward white/black if a ramp clips or acquires unwanted tints. Neutral roles may be pure grey or subtly tinted to connect with the subject; no hue is inherently more professional. Derive source colors from actual materials, packaging, imagery or existing brand rules, then adjust them for UI roles.

For browsers that support custom properties but not OKLCH, guard the modern value with a real property support query. A later arbitrary custom-property value is not rejected merely because the consuming color syntax is unsupported.

```css
:root { --color-accent: #b4552d; }
@supports (color: oklch(0.64 0.135 42)) {
  :root { --color-accent: oklch(0.64 0.135 42); }
}
```

The two values illustrate fallback delivery, not an exact color conversion. Check both palettes and pairs. See [MDN custom-property invalid values](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) and [feature queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@supports).

## Role inventory

Create only the roles the interface uses; design-systems owns their canonical definition and adoption.

| Role family | Useful examples | Decision |
| --- | --- | --- |
| Surfaces | base, raised, sunken, inverse | Explain containment/layering without assuming lighter is always better |
| Foregrounds | primary, muted, inverse | Secondary text still needs the applicable text contrast |
| Borders | decorative, control, strong | A decorative rule differs from the sole control-identifying edge |
| Brand/interaction | accent, hover, active, accent foreground | Distinguish action hierarchy without recoloring every element |
| Semantic | success, warning, danger, info | Add only real state roles, with text/non-color equivalents |
| Focus | indicator and any needed backing/offset | Verify visibility against the relevant adjacent surfaces |

A restrained accent can create hierarchy; multiple brand accents are valid when their roles are coherent. Approximate 60/30/10 or 85/10/5 distributions are optional composition sketches, not measurable quality gates. A monochrome brand is also valid.

## Contrast calculation example

For opaque six-digit sRGB hex values, calculate relative luminance and the ratio. Resolve transparency, actual computed colors and image backgrounds separately. Do not use OKLCH lightness as a contrast ratio.

```js
function luminance(hex) {
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) throw new Error('Use six-digit sRGB hex');
  const [r, g, b] = hex.slice(1).match(/../g).map(h => {
    const c = parseInt(h, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
// Log calculated results; never round up a value to make it meet a threshold.
console.log(contrast('#4a4a48', '#fafaf8'));
```

Typical traps: muted captions, text on a mid-tone accent, placeholder text, hover states, translucent overlays and responsive image crops. Measure the worst-contrast background for the actual text color; “lightest region” is only the relevant worst case for light text. Borders/graphics needed to identify controls or understand content use the accessibility owner's applicable non-text criteria; decorative edges are distinct.

The package's [reference-example tests](../scripts/reference-examples.test.mjs) execute this maintained example and verify known ratios, invalid inputs and a below-threshold value without rounding it into a pass. Run `node --test frontend-design/scripts/reference-examples.test.mjs` from the skills repository root. This checks opaque sRGB arithmetic only; it does not resolve alpha/image backgrounds, newer color spaces or audit a rendered interface.

Use visible text, shape, position or patterns to supplement color coding. An error does not require an icon in addition to useful text. Color-vision simulation can reveal collisions but does not replace actual contrast/non-color checks.

## Theme example

Dark mode is a deliberate set of role pairs, not a simple inversion. Test text, controls, images and the actual task. Near-black surfaces and softened whites can help some interfaces; pure black/white is valid when the intended design and tested readability support it. Do not dim evidence-critical photographs automatically.

Illustrative paired tokens with an explicit override for manual selection:

```css
:root {
  color-scheme: light;
  --color-bg: #faf7f2;
  --color-fg: #231f1c;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    --color-bg: #181818;
    --color-fg: #eeeeee;
  }
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --color-bg: #181818;
  --color-fg: #eeeeee;
}
```

Define the rest of the used roles in both modes. A manual toggle follows [interaction-ux](../skills/interaction-ux/SKILL.md): system default, explicit selection, suitable persistence and an announced state. Check startup behavior without hiding content until JavaScript runs. The explicit light choice must override a dark system setting as well as the reverse.

## Data color and gradients

- **Categorical:** distinguish groups by more than hue; direct labels, shapes or patterns help. A small set is easier to read; large category counts may need another encoding rather than a universal eight-color ceiling.
- **Sequential:** vary lightness along an ordered metric; label the direction.
- **Diverging:** use a meaningful central reference, with distinguishable sides.
- Existing color-vision-safe palettes can be a starting point. Test actual adjacent regions and labels; financial red/green meaning varies by audience, so label direction explicitly.
- A gradient may encode a range, lighting, layering, a text scrim or an intentional brand treatment. Do not add one merely because a surface feels empty.

Valid interpolation syntax with a simpler fallback; adapt to browser requirements:

```css
.range-key {
  background: linear-gradient(to right, #163e62, #cce2f3);
  background: linear-gradient(to right in oklch, #163e62, #cce2f3);
}
```

See [MDN linear-gradient syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient). Changing interpolation space alone does not guarantee a desirable midpoint or sufficient contrast.

## Presenting palette options

When choice helps, present a few distinct positions, each with its derivation, roles and intended character. One example, not a mandatory palette:

| Role | “Kiln” example | Job |
| --- | --- | --- |
| Surface | #FAF7F2 | Warm paper-like base |
| Foreground | #231F1C | Main copy |
| Muted | #6B625A | Secondary copy |
| Accent | #B4552D | Selected action/emphasis |
| Accent foreground | #FFF8F2 | Text on the accent |
| Decorative border | #E3DCD2 | Nonessential separation |

Calculate actual pairs rather than copying asserted ratios. The colors must fit approved assets, relevant states and contrast requirements. Reuse an approved palette instead of making the user choose again.

## Review prompts

Confirm actual roles and state pairs, theme/override consistency, useful non-color encodings, correct fallback behavior and measured contrast where tested. Feed evidence and gaps to frontend-validation; this reference adds no second sign-off gate or mandatory grayscale/competitor audit.
