---
name: design-art-direction
description: Establish a subject-specific visual concept, composition, hierarchy, and imagery direction for a new website or intentional redesign. Use before significant visual implementation; design-systems owns token values and anti-ai-slop-qa evaluates the result.
---

# Design Art Direction

## Purpose

Define what the design is about and use that idea to guide visual choices. An organizing idea should explain the composition, not merely name a fashionable style.

## When to activate

Use for a new site, a requested redesign, or a visual identity that lacks direction. Preserve an established identity for focused behavior fixes. Use the root discovery answers rather than restarting a questionnaire.

## Scope and boundaries

Own concept, mood, composition, visual hierarchy, imagery direction and signature devices. [Design systems](../design-systems/SKILL.md) turns the direction into tokens/scales; [anti-AI-slop QA](../anti-ai-slop-qa/SKILL.md) evaluates the implemented choices. The relevant website-type skill owns page content and sequencing. This skill proposes a direction, not a competitor-copying template or a factual business narrative.

## Workflow

1. Write down the actual subject, audience/task, intended feeling, and one organizing idea. Use supplied facts. A hypothetical scenario can explain a direction, but must not become invented company history or proof.
2. Derive contrasts from that idea: scale, weight, density, color count/temperature, geometry, imagery or motion. Choose the few that clarify hierarchy; dramatic size, asymmetry, or animation is optional. Check the first screen at a small laptop height as well as wide desktop.
3. Name a few signature devices and a restraint budget. Devices must communicate something: numbering for a sequence/catalog, a metadata rail for useful metadata, a material treatment tied to the subject. Restraint means omitting effects that compete with content, not enforcing one aesthetic everywhere.
4. Propose palette roles, type character, grid/density, imagery/crop treatment and motion intent as one direction. If the user is undecided, offer a small set of relevant alternatives; up to three distinct palettes can help. Reuse approved colors/fonts when present. Delegate exact values and accessibility checks to their owners.
5. Capture a short brief. In a guided workflow obtain the requested choice; with delegated/immediate implementation, state assumptions and proceed. Translate the chosen direction into a few concrete implementation decisions.

## Implementation rules

Good organizing ideas derive from the subject:

| Idea | Choices it can generate | Check before using |
| --- | --- | --- |
| Field guide | Specimen plates, entries, marginal notes | Entries/labels encode real content |
| Engineering datasheet | Tabular numbers, rules, diagram-led evidence | Density serves the reader's task |
| Transit signage | Clear hierarchy, pictograms, prominent destinations | Wayfinding remains understandable |
| Museum/archive label | Object-first imagery, captions, isolation | The actual work is available to show |
| Bakery's daily board | Compact daily inventory, clear sold-out states | Availability is real and current |

Contrast can be quiet or dramatic: an airy introduction followed by a dense specification table can distinguish a page without giant type. A signature should survive beyond hue: coherent typography, a useful index, or a characteristic image crop. Use few devices consistently rather than decorating every block.

Extract principles from references and re-derive them for this content. Honor an explicit user request to match a reference; do not silently substitute a different aesthetic. Use real approved imagery where available; licensed stock or illustrative imagery can fill honest non-factual roles. Never portray stock people as the actual team or an invented product screenshot as a shipped product.

Motion is optional. If chosen, state its purpose and hand off reduced-motion/keyboard behavior to [responsive-accessibility](../responsive-accessibility/SKILL.md), with measurement through performance when cost warrants it.

Choose density from the task: operational screens may need readable tables, persistent filters and concise controls; editorial or portfolio work may need larger artifacts and reading rhythm. Do not apply a marketing hero to every application view. Before repeating a new direction, render one representative content-rich slice and a difficult state at affected sizes; examine hierarchy/crops/readability against the brief and revise only demonstrated mismatches. [Design delivery](../../references/design-delivery-playbook.md) supplies the acceptance and content-stress cases.

Choose a visual decision specific to the subject, such as a product silhouette, recurring editorial crop or a grid informed by the work itself. Show how it carries through the lead composition, an interior section and the narrow layout. Use [threejs-3d](../threejs-3d/SKILL.md) and the [style and Three.js guidance](../../references/design-delivery-playbook.md#style-directions-and-threejs) to determine whether a 3D scene reinforces that idea.

## Common failure modes

- A brief consisting only of “modern, clean, premium” with no content-specific decisions.
- Requiring three palettes, extreme display sizes, a signature animation or a novelty quota regardless of the task.
- Numbering non-sequential content, adding ornamental labels, or copying a reference's full section structure without checking the argument.
- Reopening approved art direction during a small fix.

## Completion criteria

The brief names subject/audience, organizing idea, hierarchy, imagery, palette/type roles, useful signature devices and restraint. The choices explain how this content will work at relevant sizes. Optional preferences are resolved by user choice or a stated assumption; token implementation and final visual review have clear owners.

## Related skills and references

Read [color-system](../../references/color-system.md) for palette examples and [typography-guide](../../references/typography-guide.md) for type character/pairings when those decisions are needed. The root coordinates discovery and approval preferences.

Illustrative brief, not project facts:

```text
SUBJECT   Specialty roastery; subscription and wholesale enquiries.
AUDIENCE  Café owner evaluating supply on a phone.
IDEA      Field guide: real coffee entries, specimen photos, useful notes.
HIERARCHY Product first, supply details second, enquiry action visible.
SIGNATURE Entry metadata rail on wide screens; captioned plates.
RESTRAINT No decorative counters, no motion before content is readable.
SYSTEM    Warm paper/ink roles; text-led typography; compact mobile entries.
```
