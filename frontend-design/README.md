# Frontend Design

A discovery-first frontend skill package for distinctive, accessible, responsive and functional websites and application interfaces. The [root coordinator](SKILL.md) selects from 17 specialists and 14 supporting references. It adapts the work to the request and existing stack; the package does not supply a website runtime or guarantee production readiness.

The sibling [software-quality package](../software-quality/SKILL.md) coordinates high-risk manual and automated review, backend/database seams, CI and evidence-based release decisions. Frontend validation keeps its existing domain responsibilities and proportionate checks. Run the repository-wide validator and its tests described in [software-quality/README.md](../software-quality/README.md); no frontend application/test runtime is bundled here.

## Package map

```text
frontend-design/
├── README.md
├── SKILL.md
├── skills/
│   ├── anti-ai-slop-qa/SKILL.md
│   ├── api-data-integration/SKILL.md
│   ├── business-websites/SKILL.md
│   ├── component-architecture/SKILL.md
│   ├── design-art-direction/SKILL.md
│   ├── design-systems/SKILL.md
│   ├── frontend-engineering/SKILL.md
│   ├── frontend-performance/SKILL.md
│   ├── frontend-security/SKILL.md
│   ├── frontend-validation/SKILL.md
│   ├── interaction-ux/SKILL.md
│   ├── landing-pages/SKILL.md
│   ├── portfolio-design/SKILL.md
│   ├── project-structure/SKILL.md
│   ├── responsive-accessibility/SKILL.md
│   ├── seo-metadata/SKILL.md
│   └── threejs-3d/SKILL.md
├── references/
│   ├── browser-delivery-playbook.md
│   ├── color-system.md
│   ├── component-patterns.md
│   ├── design-delivery-playbook.md
│   ├── frontend-security-checklist.md
│   ├── frontend-testing-guide.md
│   ├── frontend-validation-guide.md
│   ├── interaction-patterns.md
│   ├── performance-checklist.md
│   ├── project-structure-guide.md
│   ├── quality-checklist.md
│   ├── seo-checklist.md
│   ├── threejs-guide.md
│   └── typography-guide.md
└── scripts/
    └── reference-examples.test.mjs
```

## Responsibilities

| Specialist | Primary responsibility |
| --- | --- |
| [design-art-direction](skills/design-art-direction/SKILL.md) | Visual concept, composition, imagery, hierarchy and differentiation. |
| [design-systems](skills/design-systems/SKILL.md) | Canonical tokens, color/type/spacing scales and reusable visual rules. |
| [anti-ai-slop-qa](skills/anti-ai-slop-qa/SKILL.md) | Generic-design/craft review and factual integrity. |
| [landing-pages](skills/landing-pages/SKILL.md) | Conversion argument, offer, CTA, proof and section sequence. |
| [business-websites](skills/business-websites/SKILL.md) | Business IA, services, credibility, accurate practical details and contact paths. |
| [portfolio-design](skills/portfolio-design/SKILL.md) | Personal positioning, curation, contribution and case-study storytelling. |
| [frontend-engineering](skills/frontend-engineering/SKILL.md) | Stack-aware implementation, dependencies, error handling and maintainability. |
| [component-architecture](skills/component-architecture/SKILL.md) | Component boundaries, composition, props, reuse and state ownership. |
| [project-structure](skills/project-structure/SKILL.md) | Website file organization, naming, imports and safe file moves. |
| [interaction-ux](skills/interaction-ux/SKILL.md) | Controls/navigation/forms, user flows, feedback and recovery states. |
| [api-data-integration](skills/api-data-integration/SKILL.md) | Requests/contracts, cancellation/races, cache, pagination and mutations. |
| [frontend-security](skills/frontend-security/SKILL.md) | Frontend rendering/credential/session/dependency trust boundaries. |
| [responsive-accessibility](skills/responsive-accessibility/SKILL.md) | Responsive adaptation, semantic HTML, keyboard/focus, screen readers and reduced motion. |
| [frontend-validation](skills/frontend-validation/SKILL.md) | Proportionate checks, automated test strategy/code, fixtures/selectors, triage, retesting and consolidated evidence. |
| [frontend-performance](skills/frontend-performance/SKILL.md) | Measured load, asset/font/bundle, rendering and interaction cost. |
| [seo-metadata](skills/seo-metadata/SKILL.md) | Public metadata, crawlability, canonicals, social previews, robots/sitemaps and schema. |
| [threejs-3d](skills/threejs-3d/SKILL.md) | Three.js WebGL/WebGPU lookdev, PBR lighting/materials, glTF/KTX2 optimization, GPU disposal and fallbacks. |

## How routing works

Start with the root. Read only specialists justified by the task and the relevant sections of their references. A link is a conditional handoff, not an instruction to load every linked file. Requirement detail stays in its owning skill; references provide examples/checklists rather than competing workflows.

[Design delivery](references/design-delivery-playbook.md) connects the brief to real-content composition, dense application tasks, complete control states, localization/RTL and rendered acceptance evidence. [Browser delivery](references/browser-delivery-playbook.md) covers supported-engine hydration, direct routes, failed chunks/resources/storage, history/account transitions and actual privacy boundaries. They extend existing owners rather than introducing more specialists or a mandatory new framework.

Run `node --test frontend-design/scripts/reference-examples.test.mjs` from the skills repository root to check the maintained contrast calculation's known ratios, invalid input and non-rounded boundary behavior. These are documentation-example tests, not rendered accessibility or application tests. The [shared validation commands](../software-quality/README.md) also cover this package's inventory, metadata, links, tree and high-risk handoffs.

**Discover → Plan → Design → Structure → Implement → Verify → Report.** Skip unnecessary stages. The root handles discovery and coordination, website-type skills handle content/IA, implementation owners cooperate for real features, and validation consolidates actual evidence.

- **New site:** establish purpose/audience, pages/features, available content/assets, visual preferences and technology/deployment constraints. Reuse supplied answers. Offer a few useful direction/palette options only when undecided; allow custom answers and proceed with defaults for optional preferences. Design before substantial visual implementation, then structure/build and verify the agreed scope.
- **Existing site:** inspect repository instructions, relevant local changes, installed stack, conventions, affected consumers and checks. Preserve identity and architecture unless the requested problem warrants changing them. Route from the actual change.
- **Bug fix:** reproduce where possible, identify the cause, make the smallest correction, add a meaningful regression test when warranted, run relevant checks and report observed results. No full design questionnaire or compulsory site-wide audit.

For a landing page, combine direction/tokens with the conversion skill, implementation and relevant layout/interaction work; add visual QA and validation. Add data/security/testing/performance/SEO for actual requirements. A booking form needs interaction, request and trust-boundary cooperation; a static email link does not need a remote cache. The root contains the full routing table and cooperation examples.

## References

Read [color](references/color-system.md) and [typography](references/typography-guide.md) for design examples; [components](references/component-patterns.md), [structure](references/project-structure-guide.md) and [interaction patterns](references/interaction-patterns.md) for concrete architecture/flow examples. Focused [testing](references/frontend-testing-guide.md), [performance](references/performance-checklist.md), [security](references/frontend-security-checklist.md) and [SEO](references/seo-checklist.md) references support their owners. The [validation guide](references/frontend-validation-guide.md) supplies scenarios/reporting, and the [quality index](references/quality-checklist.md) points to applicable evidence.

The [style and Three.js guidance](references/design-delivery-playbook.md#style-directions-and-threejs) and [Three.js guide](references/threejs-guide.md) cover scene fit, studio lookdev, asset budgets, lifecycle disposal, static fallbacks and rendered checks.

## Format and loading

Every existing skill uses YAML frontmatter with string `name` and `description`, followed by Markdown instructions. Names are preserved, including the root identifier `frontend-design-director` inside the `frontend-design/` folder. Bodies use Purpose, When to activate, Scope and boundaries, Workflow, Implementation rules, Common failure modes and Completion criteria; extra examples/related links appear where useful.

Markdown links resolve from their containing file; source paths inside examples resolve in the website project. No package manifest, installer, runtime dependencies, host-specific agent metadata or documentation-tool configuration is included. Host discovery, nested-skill registration and installation behavior have not been tested. Make the complete folder available in the intended host's readable skill location and verify that it can read root-linked specialist files; do not assume recursive registration or advertise untested platform paths.

## Maintenance and verification

- Give each requirement one owner; replace copied procedures with contextual links. Keep specialist descriptions discriminating and references useful on demand.
- Retain metadata identifiers, valid relative links, useful examples and the package tree. Add files only for an actual uncovered need; update this map if the tree changes.
- Adapt examples to installed framework APIs, approved content and available services. Do not install dependencies, create accounts or buy assets merely to satisfy an example.
- Preserve frontend/server/hosting boundaries. A UI guard is not authorization, a mock is not persistence, and a source/build/scan check proves only what it exercised.
- Validate metadata, local links, code fences and this tree after edits; search changed instructions for duplicated ownership and contradictory gates. Test representative routing scenarios as well as file structure. Run available documentation checks; state missing tooling explicitly.
- Website completion reports use the statuses defined by frontend-validation and include actual commands/browser conditions, results and gaps. A static prototype, small component and deployed application need different evidence; never claim a check passed unless executed and observed.
