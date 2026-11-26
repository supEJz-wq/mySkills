---
name: anti-ai-slop-qa
description: Review significant visual changes for generic or unconvincing design, craft defects and unsupported factual claims. Use for a visual/content audit or after new-site/redesign work; behavior-only fixes use focused validation without a compulsory redesign audit.
---

# Anti-AI-Slop QA

## Purpose

Find choices that carry no useful information about this subject and content that pretends to be factual without a basis. Evaluate the intended art direction against the implemented result, preserving defensible choices.

## When to activate

Use for a new site/redesign, significant visual/content changes, a requested audit or a reported template-like result. For a structure-only change, review affected presentation only if styles/assets changed or regressed. A behavior-only fix does not require competitor research or a redesign.

## Scope and boundaries

Own generic-design detection, visual craft and frontend factual integrity (applying [evidence-and-accuracy](../../../evidence-and-accuracy/SKILL.md) for general claim grounding). [Art direction](../design-art-direction/SKILL.md) defines the concept; [design systems](../design-systems/SKILL.md) defines reusable visual rules. [Responsive-accessibility](../responsive-accessibility/SKILL.md), [performance](../frontend-performance/SKILL.md) and [SEO](../seo-metadata/SKILL.md) own their technical criteria. [Frontend-validation](../frontend-validation/SKILL.md) owns functional checks, impact severity and consolidated evidence; reuse its broken-link/asset observations.

## Workflow

1. Inspect the brief, real content sources and changed pages. Select representative views/states with the responsive-accessibility matrix rather than imposing another viewport list.
2. Check unsupported factual claims first. Distinguish approved facts, honest illustrative/demo content and unresolved production content.
3. Review the signals below in context. Locate findings and explain their user/content consequence, not just a personal aesthetic preference.
4. Use relevant visual heuristics: grayscale for non-color hierarchy, blur for major composition, a brief first-screen reading for what/who/next, and the copy swap test for specificity. Optional competitor comparison requires actual references at comparable sizes. These are reviewer observations, not scientific originality scores or user-study results.
5. Remove content/effects only when redundant or distracting. There is no deletion percentage target. Keep useful sections and established brand patterns.
6. Fix in scope, capture relevant after-state evidence and pass technical issues to their owners. Record unrendered or unavailable checks as gaps.

## Implementation rules

### Content integrity

Trace published factual claims to approved user content or a source. Omit unsupported claims; in an explicitly unfinished draft, mark pending content visibly. Requested illustrative copy is allowed when it cannot be mistaken for factual proof.

**Never invent:**

- Statistics, counts, percentages, growth figures, or animated counters
- Testimonials, quotes, star ratings, or reviews
- Client names, logos, or "trusted by" rows
- Team members, headshots, job titles, or bios
- Awards, certifications, accreditations, press mentions
- Prices, plans, discounts, or availability
- Addresses, phone numbers, opening hours, map coordinates
- Company history, founding dates, or "since" claims
- Job listings, event dates, or product release dates
- Screenshots of a product that doesn't exist, presented as real
- Case study outcomes or metrics
- Legal-policy assertions presented as approved when no business policy was supplied; requested drafts must be identified as drafts needing owner review

**Placeholder format** — must be visibly a placeholder, never plausible fiction:

```html
<!-- right -->
<blockquote>
  <p>[Customer quote — pending approval]</p>
  <footer>[Name], [Role], [Company]</footer>
</blockquote>

<!-- wrong: this ships if nobody notices -->
<blockquote>
  <p>"This tool transformed our workflow completely."</p>
  <footer>Sarah M., Head of Operations</footer>
</blockquote>
```

The wrong version is dangerous precisely because it looks finished. Square brackets survive code review; plausible names do not.

**Also check:**

- [ ] Review unfinished-copy search hits in public output. Test fixtures, code examples, genuine names and requested demos are not automatically defects. Production factual claims must not contain unapproved placeholders; drafts may use visible pending labels.
- [ ] Image sources are real: actual product photography, actual screenshots, correctly-licensed stock, or generated images that are labelled as illustrative. No stock photos of models presented as the client's team.
- [ ] Logos represent authorized real organizations; illustrative concepts are labeled as such.
- [ ] Third-party claims ("featured in", "as seen on") are true and permissioned.
- [ ] Any demo data is clearly framed as demo data in the UI itself.
- [ ] Backend-dependent features that aren't wired are labelled as such, both in the UI and in your report to the user.

**Grep for the tells:**

```bash
rg -in 'lorem|ipsum|placeholder|todo|fixme|example\.com|john doe|jane doe|acme|foo\b|bar\b|lorem|coming soon|9,999|10,000\+|100k\+|1M\+' src/ public/
```

---

### Generic-design signals

Any of these appearing *by default* — not as a deliberate, justified decision — is a finding.

#### Layout

- Centered hero: eyebrow pill, two-line headline, one-sentence subhead, primary gradient button + ghost button side by side, product screenshot below on a perspective transform.
- Three feature cards in a row, equal width, each with an icon in a rounded square tile, a 3–5 word title, and a two-sentence description.
- Section order: Hero → Logos → Features → How it works (3 steps) → Testimonials → Pricing → FAQ → CTA → Footer. Exactly this, with no reason for any of it.
- Every section the same width, the same padding, the same centered `h2` with a short rule or pill label above it.
- Wavy or angled SVG dividers between sections.
- A "stats" row of four numbers with animated counters.
- Footer with four columns of links, most of them going nowhere.
- Bento grid of rounded boxes with tiny labels — the current default for anything technical.

#### Surface

- Indigo/violet/pink gradients, or a near-black background with one neon accent.
- Glassmorphism: `backdrop-filter: blur()` cards with 1px translucent borders, everywhere.
- Decorative blurred orbs or blobs floating behind content.
- Everything `rounded-xl` or `rounded-2xl`, including things that shouldn't be rounded at all.
- Large soft drop shadows on cards, plus shadows on elements inside the cards.
- Subtle noise/grain overlay applied globally as texture-by-default.
- Grid or dot-pattern background as the only "design" on a section.
- Rainbow or gradient text on a headline.
- Conic-gradient borders, animated gradient borders, shimmer sweeps.

#### Typography

- Inter (or Geist, or system-ui) as the only face, at default weights, with no scale decisions.
- One font, one size hierarchy that is barely a hierarchy — 16px body, 20px h3, 24px h2, 32px h1.
- Display type at 900 weight with default tracking, wrapping badly at mobile widths.
- Uppercase everything for "premium" effect.
- Body measure of 120+ characters because the container is full-width.
- Line-height of 1.5 applied uniformly from captions to display type.
- Emoji as icons.

#### Motion

- Every element fades-and-slides-up on scroll, with the same delay pattern.
- Parallax on the hero and on every image.
- Custom cursor with a follower dot.
- Magnetic buttons.
- Animated counters on every number.
- Marquee of logos scrolling continuously.
- Page transitions that delay content.
- Motion with no purpose and no reduced-motion fallback.

#### 3D and WebGL

- Decorative floating wireframe spheres, glass blobs or particle starfields unrelated to the product or subject.
- Plastic, blown-out or flat unlit scenes caused by missing `SRGBColorSpace`/tone mapping, harsh default lighting or uncalibrated PBR materials.
- Heavy bloom or post-processing washing out foreground DOM typography.
- Scroll-trapping `OrbitControls`, missing static poster/reduced-motion fallbacks or leaked WebGL contexts on repeat navigation.

#### Copy

These phrases are review signals when they replace specifics. Check the meaning in context; a legitimate technical term is not an automatic defect:

> unleash, unlock, elevate, empower, enable, seamless, effortless, frictionless, intuitive, robust, cutting-edge, state-of-the-art, next-generation, world-class, best-in-class, game-changing, revolutionary, supercharge, turbocharge, turbo-charge, dive deep, deep dive, in today's fast-paced world, in today's digital landscape, whether you're a X or a Y, say goodbye to, meet the future of, look no further, look no further than, take your X to the next level, it's not just X — it's Y, designed for the modern X, built for scale, from ideation to execution, at the intersection of, a passion for, we believe that, in an ever-evolving, navigate the complexities, harness the power of, tailored solutions, bespoke solutions, holistic approach, 360-degree, synergy, leverage (as a verb), streamline, optimize your workflow, unlock your potential

Also flag:

- **Em-dash overuse** and the rhythmic triple: "Fast. Reliable. Secure."
- **Rule of three everywhere** — three features, three steps, three benefits, three testimonials, three pricing tiers, three adjectives. Choose the count from the content; changing three items to four purely for novelty adds no value.
- **Hedged vagueness** — "helps you work smarter", "everything you need to succeed". If a sentence has no noun the reader can picture, it says nothing.
- **Second-person imperative stacking** — every headline a command.
- **Symmetry** — every paragraph exactly three sentences, every card title exactly three words. Real content is uneven.
- Sentences that could describe any product in any category. Apply the **swap test**: insert a competitor's name. If the sentence still works, rewrite it.

### Craft review

These aren't stylistic — they're errors that signal nobody looked closely.

- Misaligned elements: things 1–4px off a shared edge; inconsistent left margins between sections.
- Inconsistent spacing: 24px here, 28px there, 30px elsewhere, with no reason.
- Inconsistent icon sets: outline and filled mixed, two libraries, different stroke weights, different optical sizes.
- Inconsistent border radii across similar elements.
- Awkward heading wrapping that weakens comprehension or obscures content hierarchy.
- Poor paragraph wrapping; consider supported progressive enhancements without forcing text-wrap properties on every project.
- Headlines that wrap awkwardly at 375px (break at a preposition, hyphenate wrongly).
- Text over images failing contrast in the worst relevant region/crop; route the measured requirement to responsive-accessibility.
- Images stretched, cropped through a face or a product, or at the wrong aspect ratio.
- Public title/icon/sharing defaults that misrepresent the site: hand off to seo-metadata where applicable.
- Scrollbar styling that clashes, or a custom scrollbar that breaks on macOS.
- Missing visible focus: hand off to responsive-accessibility for the requirement and fix.
- Buttons of slightly different heights sitting in a row.
- Different shadow values on cards that should match.
- Type that doesn't align to a baseline or a consistent x-height relationship between paired faces.
- Loading state that jumps layout (CLS from images, fonts, or injected banners).
- Empty states that were never designed.
- Important truncated content without a usable full-value path; a hover tooltip alone does not establish keyboard/touch access.
- Dense data screens reduced to decorative metric cards while selection, filters, exceptions or row actions become harder to use.
- Long names, translated text, missing media or error states breaking a composition that works only with balanced sample copy.

---

### Finding categories

Retain the existing category identifiers for compatibility; they are not severity levels:

| Category | Meaning | Response |
| --- | --- | --- |
| **S1 — False** | Unsupported factual proof or misleading representation of a demo | Correct, omit, or visibly identify pending/demo status |
| **S2 — Generic** | Significant choice is interchangeable and weakens the intended direction | Explain the mismatch and revise when justified |
| **S3 — Craft** | Alignment, typography, image or consistency defect | Fix by impact; route accessibility/function defects to their owners |
| **S4 — Taste** | Defensible choice the reviewer would make differently | Record only if useful; avoid churn |

Use frontend-validation's Critical/High/Medium/Low for actual user-impact severity when needed. Do not assign an impact level from the visual category alone.

On substantial visual changes, review the first viewport, an interior section and one difficult content or UI state at wide and narrow widths. Ask which choices would look identical if the subject changed. Revise generic copy, repeated card or pill treatments, stock imagery, gratuitous motion and uneven hierarchy when they weaken the brief. Check the scan path, optical alignment, line breaks and image crops. When Three.js is used, coordinate with [threejs-3d](../threejs-3d/SKILL.md) and compare scene and poster for framing, lookdev fit and unobstructed actions using the [3D checks](../../references/design-delivery-playbook.md#implement-and-verify-the-3d-layer).

## Common failure modes

- Treating a gradient, system font, card grid or anonymous quote as automatic evidence of bad work.
- Forcing novelty, three findings, a competitor lineup or a remove-30% quota on every change.
- Claiming a screenshot proves interactions, or deleting valuable content to make the page feel sparse.
- Prohibiting every placeholder while simultaneously requiring visibly pending draft content.

## Completion criteria

Report finding category, location, reason, actual evidence, change and recheck result. No unsupported factual proof remains concealed as real; unresolved production content is identified explicitly. Visual choices serve the brief and prominent craft defects are addressed or outstanding with reasons. Do not claim distinctiveness, contrast, keyboard, performance or browser checks that were not observed. Use the [quality checklist](../../references/quality-checklist.md) only to index applicable evidence.

Use [design delivery](../../references/design-delivery-playbook.md) to compare intent with actual rendered content/states. Keep an established system font, familiar card pattern, symmetry or a justified gradient when it serves the task; no stylistic blacklist or originality score substitutes for a concrete finding. When visuals were not rendered, report the review as source/intent inspection rather than visual verification.
