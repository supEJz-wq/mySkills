---
name: business-websites
description: Plan business-site information architecture, service presentation, credible evidence, accurate business details and contact paths. Use for local/service businesses, agencies, hospitality or B2B sites; SEO, interaction and integration procedures stay with their specialists.
---

# Business Websites

## Purpose

Make a real business understandable and contactable: what it does, who it serves, what supports trust, and how to take the next step. Own business-specific content and information architecture.

## When to activate

Use for business/service, agency, hospitality and B2B websites or a focused improvement to their services, credibility or enquiry paths. Reuse the brief and existing business records rather than asking for facts already supplied.

## Scope and boundaries

Own page purposes, business information, services, proof and contact priorities. [Art direction](../design-art-direction/SKILL.md) derives the identity from actual assets; [interaction-ux](../interaction-ux/SKILL.md) owns booking/contact/navigation behavior; [SEO](../seo-metadata/SKILL.md) owns metadata, schema and crawlability. [Anti-AI-slop QA](../anti-ai-slop-qa/SKILL.md) owns the factual-integrity audit. Service integration and frontend security are separate specialist concerns.

## Workflow

1. Inventory approved facts and assets: trading name, actual offer, audiences/service area, addresses or public contact channels, hours, pricing policy, logo/photos, languages and proof. Mark consequential missing information; omit unavailable public details rather than inventing them or requiring a private address.
2. Map the visitor's practical questions to pages. Create a separate service/location page only when distinct content and a user need support it. Keep the existing route model and avoid thin duplicate pages.
3. Choose a clear enquiry/contact path and relevant alternatives. Decide which practical details need immediate visibility on mobile; make menu/booking access prominent for hospitality and service coverage/contact prominent for local trades.
4. Present services with real scope, suitability, process, exclusions and expectations. Support claims with permissioned work, named expertise, verifiable credentials or attributable reviews.
5. Plan the handover: identify the content owner and a single maintained source for hours, menus, prices, people and location details. Document updates using the project's existing authoring mechanism.
6. Review content accuracy and task completion, then coordinate the actual site checks with frontend-validation and the relevant implementation specialists.

## Implementation rules

Choose IA from the business's actual needs; these are examples, not mandatory page counts:

| Business | Useful starting IA | What earns another page |
| --- | --- | --- |
| Local/service | Home, Services, About, Work, Contact | Distinct service scope or a real location with specific details |
| Agency/studio | Home, Work, Services/Approach, Studio, Contact | A maintained journal or substantial case study |
| Restaurant/hospitality | Home, Menu, Book, About, Visit | A genuine event/private-hire offer with current information |
| B2B | Capabilities, Sectors, Case studies, About, Contact | An audience with different questions and real evidence |

- Use plain, recognizable navigation labels. Prioritize common tasks and reduce competing items when necessary; no universal item-count quota. Semantic/keyboard navigation rules belong to responsive-accessibility.
- Contact paths use supplied destinations: telephone links with an internationally usable dial string, mail links where appropriate, existing booking/WhatsApp channels or a real enquiry service. Show response-time promises only if approved. A footer-only contact path may be inadequate for urgent mobile users.
- A form requires a real destination or a visibly identified demo. Use [interaction-ux](../interaction-ux/SKILL.md) for the flow and [API integration](../api-data-integration/SKILL.md) for an endpoint. Never expose private mail credentials or claim simulated delivery.
- Credibility comes from actual people, work, service detail and verifiable credentials. Approved anonymous quotes can be legitimate where privacy requires them; do not treat absence of a public full name as proof of fabrication. Stock imagery must not impersonate the actual team or work.
- Derive visual source material from real premises, materials, signage and product assets when available. Missing photography can justify a modest illustration/type-led approach or a shoot recommendation; it does not block implementation or authorize buying assets.
- For real locations, keep name/address/phone/hours consistent across the visible pages and structured content. Each branch page needs branch-specific facts; avoid mass town-name swaps. Keep a home/service-area business's privacy needs intact.
- Pass approved local details and public-page intent to SEO. Do not paste fictional address/geo/review JSON-LD from an example. Schema/metadata delivery and validation belong to that owner.
- Keep mutable content in the existing CMS/data/templates as appropriate. Document where a maintainer changes it; do not add a CMS solely to satisfy this skill.
- Verify the practical task when a map, booking widget, image or external service is unavailable: retain supplied contact/location details and an honest recovery path. Avoid adding a third-party embed when a simple approved link meets the need. Review stale hours/offers, long translated details and mobile/keyboard access using [design delivery](../../references/design-delivery-playbook.md).

## Common failure modes

- Fabricated addresses, hours, staff, credentials or history; stock models represented as staff; stale menus or availability.
- Industry-generic copy that never describes the actual service, hidden practical information, or beautiful contact controls with no destination.
- Thin service/location pages, forced static-generation migrations, or private details published for supposed SEO completeness.

## Completion criteria

Important business facts are approved or explicitly pending, service pages answer actual questions, and the intended contact path is clear. Content has an identified update location/owner. [Frontend-validation](../frontend-validation/SKILL.md) records checks of real contact/booking paths, relevant public metadata and responsive/accessibility behavior, with missing content/service/deployment evidence stated plainly.
