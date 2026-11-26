---
name: landing-pages
description: Plan conversion-focused landing pages around a real audience, offer, primary action, evidence and objections. Use for campaign/product pages or a weak conversion argument; general visual direction and implementation belong to their specialists.
---

# Landing Pages

## Purpose

Make the case for one primary action using a specific audience, a real offer and the evidence needed to act. Own messaging hierarchy and section sequencing rather than a universal landing-page template.

## When to activate

Use for signup, demo, purchase, enquiry or waitlist pages, and for improving an existing page's argument. A multi-purpose business site may use this skill for one campaign page without applying a single funnel to the entire site.

## Scope and boundaries

Own conversion goals, traffic context, offer/CTA wording, trust signals and page sequence. [Art direction](../design-art-direction/SKILL.md) owns the visual concept; [design systems](../design-systems/SKILL.md) owns visual rules; [interaction UX](../interaction-ux/SKILL.md) owns control/form behavior. [Anti-AI-slop QA](../anti-ai-slop-qa/SKILL.md) owns generic-design and factual-integrity review. The root routes engineering and verification work as features require.

## Workflow

1. Define the primary action precisely, the actual reader, arrival context, current belief and blocking objection. “Backend team maintaining cron jobs; cold search traffic; unsure about integration cost” guides a page better than “developers; sign up.” Treat unsupported trial terms or audience claims as unknowns.
2. List candidate sections. For each, state what the reader needs to learn or believe and the objection it resolves. Omit sections without a job; do not build Hero → Logos → Features → Pricing → FAQ by habit.
3. Compose the opening so the reader can identify what it is, who it serves, why it matters and what happens next. Use a concrete mechanism/audience/outcome rather than a slogan. Treat five-second comprehension as a useful review, not a measured conversion claim.
4. Choose evidence formats from the content: real UI, an annotated screenshot, a feature table, an editorial explanation or a demonstration. Cards are appropriate for comparable items; do not force asymmetric novelty or identical icon tiles onto every feature.
5. Place offer details, proof and objection handling where they help the decision. Keep the primary action consistent; secondary routes can serve genuine alternate intent without competing equally.
6. Review the argument in scan order and at a narrow layout. Hand real controls to interaction-ux and relevant service work to API integration; validate implemented CTA destinations and offer states through frontend-validation.

## Implementation rules

- Use traffic context as a hypothesis about required explanation: unfamiliar visitors may need mechanism/proof, returning visitors may need terms and a short path. Page length follows the argument and actual evidence, not a rule based solely on “cold/warm/hot.”
- An optional eyebrow qualifies the audience; the headline explains the benefit/mechanism; a short subhead explains how; the CTA states the next step. These are content roles, not mandatory centered hero markup or word-count quotas.
- Headings should carry the argument when scanned. Keep paragraphs as short as their point permits. Vary information density when content needs it; a specification table and a product image need different space.
- Proof must be approved and attributable. With permission, use specific customer quotes or documented outcomes; when there is no customer proof, show the work, real founder expertise or a truthful build log. Omit an unsupported logo wall or metrics row. Follow the factual-integrity procedure in visual QA.
- Use actual pricing and terms when available. Show as many plans as the real offer needs; highlight a recommendation only with a defensible audience fit. Explain billing cadence, exclusions and total/annual pricing where relevant. Do not invent discounts, a trial length or “no card required.”
- FAQ content answers real objections in their blocking order. There is no required FAQ or question count. Cancellation, migration, security and limitations should be addressed when relevant and factual.
- Ask only for information needed at this step. CTA text should predict its actual outcome: “Request the pricing sheet” differs from “Start trial.” Decide usable form feedback with interaction-ux; accessible disclosure/form requirements belong to responsive-accessibility.
- Repeat the action at real decision points, not a fixed interval. Tracking is optional and follows the project's actual analytics/consent requirements; do not add it as a condition of page completion.
- Keep consequential offer terms and next-step expectations discoverable before commitment. Never use invented urgency/scarcity, hidden opt-ins or misleading action labels to make a funnel appear effective. Test long offer/error copy and real narrow-screen action visibility through [design delivery](../../references/design-delivery-playbook.md); more clicks or animation is not evidence of improved conversion.

## Common failure modes

- Invented proof, vague claims, an offer different from the destination, or a form that implies delivery without a service.
- Pricing/FAQ/section-count quotas and unrelated newsletter links interrupting the primary argument.
- Decorative screenshot mockups replacing evidence, or product detail hidden behind unnecessary tabs.

## Completion criteria

The audience/action/offer are clear, each section has a purpose, factual claims have an approved basis, and CTA wording matches real destinations. Review narrow-layout scan order and preserve relevant offer/objection detail. Actual behavior, responsive/accessibility checks and service limitations are reported by [frontend-validation](../frontend-validation/SKILL.md), with [interaction-ux](../interaction-ux/SKILL.md), [API integration](../api-data-integration/SKILL.md) and [SEO](../seo-metadata/SKILL.md) loaded for real needs.
