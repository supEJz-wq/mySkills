# Typography Guide

Supporting examples for [Design Systems](../skills/design-systems/SKILL.md) and [Art Direction](../skills/design-art-direction/SKILL.md). Use the relevant sections for type decisions; [responsive-accessibility](../skills/responsive-accessibility/SKILL.md) owns legibility/zoom/contrast requirements and [performance](../skills/frontend-performance/SKILL.md) owns measured font loading.

Typography contributes identity and reading hierarchy through role, measure, spacing and script support. A carefully tuned system font can be appropriate; a distinctive face cannot compensate for unreadable copy or missing glyphs. Judge the actual content and audience rather than a font's popularity.

---

## 1. Choosing typefaces

### The decision

Start from the art direction's one-idea, not from a list of popular fonts. Ask what the subject is made of:

| Subject character | Type direction |
| --- | --- |
| Technical, precise, engineered | Grotesque or neo-grotesque sans; monospace for data and metadata; tight tracking |
| Editorial, literary, considered | Serif for display, humanist sans for UI; generous measure control |
| Warm, handmade, local | Humanist serif or a text-face with warmth; slightly loose tracking; avoid geometric sans |
| Luxury, restrained, expensive | High-contrast didone or a refined serif, large sizes, wide tracking on small caps |
| Playful, consumer, bold | Display face with character (rounded, quirky, or heavy); pair with a neutral text face |
| Institutional, trustworthy | Transitional serif or a sturdy grotesque; conservative scale; nothing fashionable |
| Futuristic, product-led | Geometric or techno-flavored sans for display; neutral sans for text; monospace accents |

### How many faces

- **One family, multiple weights** — the safest and often the strongest choice. Choose enough weight/width range for the intended hierarchy; regular/bold can be sufficient. Compare actual variable/static file cost rather than assuming one is cheaper.
- **Two families** — display + text when the contrast has a purpose. Similar classifications can work when roles, proportions and weights remain distinguishable.
- **Three families** — display + text + mono. Common and useful; the mono carries metadata, labels, and numbers.
- **Four or more** — need a specific content/brand/script purpose and an acceptable measured delivery cost; do not add families merely to create variety.

### Pairing principles

Pair by distinguishable roles and compatible proportions. Contrast can come from classification, era, structure or weight; a single superfamily or deliberately similar pair can also work when hierarchy remains clear.

Match on **x-height and colour** — the two things that make a pair feel related rather than colliding. If the display face's x-height is much smaller than the text face's, set the display larger to compensate. Check that the two faces produce similar "grey" (overall darkness) at their intended sizes.

Set a face at sizes where its strokes and spacing remain readable. Thin high-contrast details may need larger sizes; heavy display faces may need spacing adjustments. Judge the actual face and script rather than a universal cutoff.

### Concrete pairings

Names are starting points — verify licensing and availability before committing, and check that the face actually has the weights you need.

| Pairing | Character | Notes |
| --- | --- | --- |
| **Fraunces + Inter Tight** | Editorial, warm-modern | Fraunces has optical sizing and a wonk axis; use `wonk` for personality, `SOFT` low for formality |
| **Instrument Serif + Geist** | Sharp, contemporary | Instrument Serif is display-only, high contrast, distinctive at large sizes |
| **Newsreader + Source Sans 3** | Literary, calm | Newsreader is a genuine text serif with italics worth using |
| **Space Grotesk + IBM Plex Sans** | Technical, engineered | Plex family gives you a matching mono; coherent across three roles |
| **Bricolage Grotesque + Public Sans** | Characterful, institutional | Bricolage has width and optical axes; strong at display sizes |
| **Libre Caslon Text + Söhne/Inter** | Traditional, trustworthy | Caslon for warmth, neutral sans for UI |
| **Archivo Expanded + Archivo** | Bold, confident | Related family, different widths; verify actual roles and spacing |
| **Söhne Mono / IBM Plex Mono alone** | Brutalist, technical | A single monospace face throughout, used well, is a strong position |
| **GT Sectra / Tiempos + Neue Haas** | Premium, editorial | Licensed equivalents: Playfair Display (careful — overused), Source Serif 4 |

### Licensing

Check the actual license's web/desktop rights, any pageview/domain/self-hosting limits, and the correct license holder, including for open-source fonts. Hosted services and foundries have provider-specific terms; verify current entitlements and continuity requirements. Do not purchase assets without authorization.

Use licensed local files or a hosting/CDN service authorized for this use; do not copy or hotlink another site's files without permission.

### Variable fonts

One file, many axes. Use them when you need more than two or three weights, or when you want an axis as a design device (optical sizing, width, slant, wonk).

```css
@font-face {
  font-family: "Fraunces";
  src: url("/fonts/fraunces-variable.woff2") format("woff2-variations");
  font-weight: 100 900;        /* range, not a single value */
  font-style: normal;
  font-display: swap;
}
h1 {
  font-family: "Fraunces", Georgia, serif;
  font-variation-settings: "SOFT" 0, "WONK" 1, "opsz" 120;
}
```

`opsz` (optical size) should track the rendered size: low values for small text, high for display. Setting it manually and getting it wrong looks worse than leaving it automatic.

---

## 2. The scale

Generate from a ratio when helpful, then hand-tune. These are starting points, not page-type requirements:

| Ratio | Possible use |
| --- | --- |
| 1.125 | Dense UI with restrained size hierarchy |
| 1.200 | Reading/B2B content |
| 1.250 | Moderate marketing hierarchy |
| 1.333 | Strong editorial/project hierarchy |
| 1.500 | Deliberate display-led contrast |

Two useful tuning checks after generation:

- **Heading differentiation:** adjust size, weight or spacing if `h2` and `h3` are hard to distinguish; preserve semantic levels when content needs them.
- **Body-to-small step:** inspect captions and secondary copy at their actual size; add an intermediate role only if the content benefits.

Cap the number of steps you actually use. A marketing site needs about six: display, h2, h3, body-lg, body, small. A scale with eleven steps where you use seven is noise.

### Fluid sizing

Fluid sizing often helps display roles; fixed or fluid body sizes can both work. Choose from content and zoom behavior, with a meaningful rem-based range, rather than applying a universal 24px cutoff.

```css
--text-display: clamp(3rem, 1.8rem + 5.5vw, 6.5rem);   /* 48 → 104px */
--text-h2:      clamp(2rem, 1.6rem + 2vw, 3rem);       /* 32 → 48px  */
--text-h3:      1.5rem;                                /* 24px fixed */
--text-body:    1.0625rem;                             /* 17px fixed */
--text-small:   0.875rem;                              /* 14px fixed */
```

Check each clamp at relevant endpoints and intermediate states from the responsive-accessibility matrix; inspect the actual computed size — fluid scales routinely produce a display line that wraps to four lines on mobile or one absurdly long line on a wide monitor.

### Line-height

Line-height is a function of size and measure. There is no single correct value.

| Role | Size | Line-height | Why |
| --- | --- | --- | --- |
| Display | 64px+ | 0.95–1.05 | Tight; large type needs less leading, and tight leading reads as confident |
| Heading | 32–48px | 1.1–1.2 | |
| Subhead | 20–28px | 1.25–1.35 | |
| Body | 16–18px | 1.5–1.65 | Long-form reading needs air |
| Body (dense/UI) | 14–15px | 1.45–1.5 | |
| Small / caption | 12–13px | 1.4 | Tighter, because lines are short |
| Micro-label (uppercase) | 11–12px | 1.3 | |

Unitless line-height usually makes inheritance easier to control. Other units can be justified in constrained contexts; check actual wrapping and text-resize behavior.

### Tracking

- **Tune as size grows.** Some display type benefits from tighter tracking; inspect the actual face rather than assuming default spacing is wrong. −0.01em at 24px, −0.02em at 48px, −0.03em to −0.04em above 72px. Heavy weights need more tightening than light ones.
- **Loosen as size shrinks and as case rises.** Small text needs +0.005em. Uppercase labels and small caps need +0.06em to +0.14em as a starting point; script and typeface behavior vary.
- **Body text:** start with the face's intended spacing. Change only for a demonstrated reading/script need; Latin tracking heuristics must not be applied blindly to connected or non-Latin scripts.
- **Monospace:** usually needs slight positive tracking at small sizes (+0.01em) and often negative at large sizes.

### Measure

Around **60–75 characters per line** is a useful Latin-prose starting point; narrower columns, dense UI and other scripts need their own checks. Measure the actual reading experience rather than turning a line-length heuristic into a universal conformance rule.

Constrain a prose measure in the existing styling system, then inspect the rendered result:

```css
.prose { max-width: 68ch; }
.prose--narrow { max-width: 52ch; }
```

`ch` is based on the width of `0`, not an exact count of characters in proportional or other-script text. A wide container can make prose difficult to follow; inspect actual lines, content and zoom instead of asserting a character count from viewport width alone.

If a section must be full-width, put the text in a narrow column inside it rather than stretching the text.

### Alignment

Start with the natural reading direction and alignment appropriate to the script. Long centered or poorly justified prose can impede scanning; inspect actual measure, spacing, hyphenation and supported language before choosing. Use logical alignment such as `start` when direction-dependent layout needs it. Short centered text or carefully typeset justified content is not an automatic defect.

---

## 3. Line-level craft

These details are individually small and collectively the difference between "set" and "typed".

```css
h1, h2, h3 { text-wrap: balance; }   /* evens out heading lines */
p          { text-wrap: pretty; }    /* avoids orphans/widows */

.prose {
  hyphens: auto;                      /* only with lang set correctly */
  hanging-punctuation: first allow-end;
}
```

- **`text-wrap: balance`** can help short headings where supported. Check actual wrapping and cost; do not apply it globally or rely on it to repair unsuitable copy/measure.
- **`text-wrap: pretty`** can improve paragraph endings where supported; it is a progressive enhancement rather than a guaranteed orphan/widow fix.
- **Awkward final lines** — inspect actual heading/paragraph endings. Supported `text-wrap: pretty` or a measure adjustment may help. Use nonbreaking ties sparingly; they can cause overflow or unsuitable grouping in translated/narrow content. Traditional orphans/widows at column/page breaks are a related but distinct typesetting issue.
- **Heading wrapping** — use affected widths from the responsive-accessibility matrix. Adjust measure, type size or copy if wrapping harms comprehension. Use manual breaks/nonbreaking spans sparingly and check translated text and narrow reflow.
- **Hanging punctuation** — a progressive enhancement with browser/script limitations. Do not use a blanket negative indent as a guaranteed fallback; check list markers, bidirectional content and wrapped lines before any local optical correction.
- **Punctuation** — use the content's language/style convention. Typographic quotes/dashes can improve prose; preserve literal straight quotes in code and other contexts where they carry meaning.
- **Non-breaking spaces** where a break would be wrong: `10&nbsp;kg`, `€50&nbsp;per&nbsp;month`, `Dr&nbsp;Smith`, and between a number and its unit.
- **Numerals** — use `font-variant-numeric: tabular-nums` (`tnum`) for tables, prices, dashboards, and anything that must align vertically. Use oldstyle figures (`onum`) in body prose if the face has them and the design is editorial — their varying heights and descenders can blend with lowercase text. Never mix: tabular in one column and proportional in the next.
- **Capitalisation** — don't title-case everything. Sentence case for UI labels and body headings reads as modern and is easier to scan; title case for display headlines where the design wants formality. Choose one convention and apply it. Avoid long all-caps passages when they reduce scanning or readability; short labels can still work.
- **Ampersands, §, ¶, †** — display faces often have beautiful ones. Using them is a cheap distinctiveness win.

---

## 4. Font delivery handoff

The [performance checklist](performance-checklist.md) owns delivery, preload, file budgets and fallback-metric examples. Pass the actual families, weights, languages/scripts and licensing constraints to that owner. Variable fonts are useful when their axes or combined weight cost help; do not assume every variable file is smaller.

Keep a sensible local/generic fallback, for example:

```css
--font-sans: "MySans", "Helvetica Neue", Arial, system-ui, sans-serif;
--font-serif: "MySerif", Georgia, "Times New Roman", serif;
--font-mono: "MyMono", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace;
```

## 5. Review prompts

Check role hierarchy, measure, actual wrapping, script/language coverage, number alignment and capitalization against the content. Use the responsive-accessibility matrix for layout/zoom conditions rather than another fixed viewport list. Inspect fallbacks when font requests are blocked and coordinate measured layout shifts with performance. Record licensing/availability or runtime gaps explicitly; no typography example is proof that a site was rendered or its contrast measured.

Use [design delivery](design-delivery-playbook.md) for translation/RTL, long names, missing content and dense application states. Exact choices follow the actual typeface, script, supported browser and product task; the numerical examples above are starting points, not mandatory brand rules.
