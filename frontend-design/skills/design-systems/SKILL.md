---
name: design-systems
description: Translate an approved visual direction into reusable tokens, typography and spacing scales, color roles, borders, elevation, motion values, and visual variants. Use for design foundations or inconsistent styling; component contracts and state ownership belong to component-architecture.
---

# Design Systems

## Purpose

Encode repeated visual decisions so related screens stay consistent. Build the smallest system the actual interface uses; retain existing token conventions unless changing them solves an identified problem.

## When to activate

Use for a new visual foundation, repeated styling decisions, theme work or inconsistent existing styles. A local one-off adjustment need not create a full token library.

## Scope and boundaries

Own token definitions, scales, visual states/variants, radius/border/elevation rules and visual consistency. [Art direction](../design-art-direction/SKILL.md) owns the concept; [component architecture](../component-architecture/SKILL.md) owns extraction, composition, props and state; [project structure](../project-structure/SKILL.md) owns file locations. [Responsive-accessibility](../responsive-accessibility/SKILL.md) owns layout adaptation and accessible implementation requirements; this skill records their agreed values.

## Workflow

1. Inspect the approved direction, actual content and existing token/style sources. Identify repeated values and inconsistencies before adding a parallel system.
2. Define used type roles with per-role size, leading and tracking; then spacing and container roles. Generate a scale if helpful and tune it against real headings, labels and prose.
3. Map palette primitives to semantic roles. Include foreground/background pairs and interaction states actually used; coordinate contrast verification with responsive-accessibility.
4. Choose coherent radius, border, elevation and motion values. Distinguish a role-based exception from arbitrary drift; do not force square corners, shadows or a single accent on every brand.
5. Inventory recurring visual patterns and their meaningful variants. Hand boundary/API decisions to component architecture instead of creating components to fill a catalog.
6. Implement in the existing styling system, migrate affected consumers, and inspect representative states/themes. Remove superseded values only after callers migrate.

## Implementation rules

- Keep one canonical token source; document or generate other representations from it. Preserve the project's CSS cascade and supported theme facilities. Do not copy a version-specific Tailwind/config example into a different installed version.
- Components consume semantic roles such as `--color-fg-muted`, not duplicated raw colors. A small site can define these directly; a larger palette may separate hue primitives and semantic aliases.
- Use named spacing roles/steps for recurring relationships. Keep heading-to-copy gaps tighter than unrelated section gaps. Section rhythm can vary with content density; uniform spacing is acceptable when it supports the content.
- Ratios such as 1.125 for dense UI, 1.2 for reading, or 1.333 for strong display hierarchy are starting points. Tune to the typeface, language, viewport and content. Long prose often benefits from a measure around 60–75ch; short labels and tables have different needs.
- Use fluid sizes only where their interpolation and zoom behavior help. Check endpoints and intermediate wrapping; no size threshold universally prohibits fluid text.
- Elevation should explain layering, not decorate every nested box. A radius scale may differ by component size/role while remaining coherent. Motion tokens encode chosen timing/easing; behavior and reduced-motion rules belong to their owners.
- Document meaningful visual variants (for example, primary/secondary/danger and small/medium). Do not multiply a catalog by treating every hover/focus state as an independent variant. Component architecture decides the public prop/slot API.
- Reuse tokens for shared decisions. A unique illustration coordinate, hairline, or measured optical correction can remain local with a reason; do not create a global token for every number or forbid justified arbitrary utilities.
- Inventory relevant default, focus-visible, selected/pressed, disabled, pending, error and success states across actual consumers. Record layering/overlay ownership and icon conventions where repeated; avoid multiplying variants or adding a global token for every state. Verify required themes, font fallbacks and supported language expansion with [design delivery](../../references/design-delivery-playbook.md).

Illustrative two-layer token excerpt; values and pairs must be verified for the actual design:

```css
:root {
  --ink-900: #231f1c;
  --paper-50: #faf7f2;
  --color-bg: var(--paper-50);
  --color-fg: var(--ink-900);
  --color-fg-muted: #6b625a;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-section: clamp(3rem, 2rem + 4vw, 6rem);
  --radius-control: 0.25rem;
  --duration-feedback: 150ms;
}
```

## Common failure modes

- Adding speculative tokens/components instead of reconciling actual consumers.
- Competing CSS/JS/design-file sources, duplicate theme systems or color names that change meaning by mode.
- Prescribing a palette notation, font count or component quota independent of requirements.
- Truncating important content to preserve an example layout or assuming tokenization proves contrast.

## Completion criteria

Affected screens use the canonical values and coherent visual variants. Relevant content lengths, modes and control states are inspected; contrast evidence comes from the accessibility checks actually run. Report any unmigrated consumers or unavailable rendered checks rather than calling the system verified from token existence.

## Related skills and references

[Typography guide](../../references/typography-guide.md) contains type pairing, role scales and line-level examples. [Color system](../../references/color-system.md) contains role-based palette/ramp/theme examples. Use [performance](../frontend-performance/SKILL.md) for measured font/asset cost, not an automatic new loading pipeline.
