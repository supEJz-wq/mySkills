---
name: frontend-design-director
description: Coordinate frontend website and web application work by routing to specialized design, engineering, 3D, security and validation skills. Use for new websites, landing pages, business sites, portfolios, redesigns, art direction, typography, color, design systems, UI components, React/Next/HTML/CSS/JS implementation, interaction UX, API data integration, responsive accessibility/WCAG, Three.js/WebGL/WebGPU 3D scenes, SEO metadata, frontend performance/Core Web Vitals, XSS/frontend security, anti-AI-slop visual QA and browser testing; preserve the project's stack and read matching specialist skills.
---

# Frontend Design Director

## Purpose

Coordinate distinctive, usable frontend work from the brief through observed verification. This file owns discovery, routing, stage selection, and the final account of the work. Specialists own their detailed procedures; references supply examples and checklists.

## When to activate

Use for a new website, a frontend feature, a focused fix, or a requested frontend review. For an existing project, inspect the relevant implementation before choosing a route. A copy edit or bug fix does not reopen the site's visual identity or justify a structural refactor.

## Scope and boundaries

Apply [evidence-and-accuracy](../evidence-and-accuracy/SKILL.md) to factual project claims and completion reports. Distinguish a design proposal/source observation from actual rendered/browser behavior, and keep unavailable verification visible. Use only the relevant accuracy guidance; this is not a reason to audit unrelated parts of a small task.

Resolve links relative to their containing file, independently of the website repository. Source paths inside examples belong to the website being edited. Read only selected specialists and relevant reference sections; related links are conditional handoffs, not recursive loading instructions.

Keep the existing YAML names and descriptions. This package's root name is intentionally preserved as `frontend-design-director`; the folder remains `frontend-design`. Do not rename invocation identifiers as part of a website task.

Website work does not imply creating backend services, choosing legal policies, deploying publicly, purchasing assets, or changing external accounts. Implement the authorized layer and identify real service/content dependencies. Follow the user's approval preference; optional design choices do not create a new approval gate.

## Workflow

**Discover → Plan → Design → Structure → Implement → Verify → Report.** Skip stages that do not help the requested change.

1. **Discover.** Read the request, repository instructions, relevant local changes, entry points, routes, manifest/lockfile if present, styles, assets, services, and available checks. Preserve established conventions and unrelated work. A static site may have no build system.
2. **Plan.** State the intended outcome, affected pages/features, acceptance conditions, and consequential unknowns. For a new site, establish purpose/type, audience, core pages and features, content/assets, visual preferences, and technology/deployment constraints. Infer answered points from the brief. Ask only for missing information that materially changes correctness; proceed with stated defaults for optional preferences.

   For substantial work, use [design delivery](references/design-delivery-playbook.md) to define observable hierarchy, density, state and content-stress outcomes. Establish supported browsers/languages and actual rendering/service boundaries; [browser delivery](references/browser-delivery-playbook.md) selects relevant failure/lifecycle cases. A dashboard, a content site and a transactional form need different composition and acceptance criteria.
3. **Design.** For a new site or requested redesign, establish a brief connecting audience/content to composition, imagery, type, palette, and interaction style. If direction is undecided, offer a few relevant options with a custom-answer path; offer up to three role-based palettes when color choice matters. A guided workflow can pause for the user's choice; delegated or immediate work proceeds with stated decisions. For focused modifications, retain the existing direction.
4. **Structure.** Choose locations and component/state boundaries only when new scope or a real maintenance problem requires them. Extend the existing stack; avoid speculative folders, abstractions, or dependency changes.
5. **Implement.** Use the selected owners below. Keep visible controls and service states honest. Use approved facts; omit unsupported claims or label pending/demo material visibly. Distinguish a prototype's simulated behavior from real delivery or persistence.
6. **Verify.** Use frontend-validation to select proportionate checks, coordinate specialist evidence, fix in-scope defects, and rerun affected checks. A static prototype, a small component, and a production application have different acceptance conditions. If a tool or integration is missing, continue independent checks and record the gap.
7. **Report.** State what changed and why, what was actually checked with results, open defects, and unverified behavior or dependencies. Never turn a build, screenshot, mock, or source review into a broader claim than its evidence supports.

## Specialist routing

Because many AI hosts auto-discover only root `SKILL.md` files, open and read each matching linked specialist `SKILL.md` file below (and any relevant `references/*.md` files it links) before designing, implementing, or reviewing. Do not rely on the one-line table summary alone, and do not load unrelated specialists.

| Trigger | Owner and responsibility |
| --- | --- |
| New visual identity or intentional redesign | [design-art-direction](skills/design-art-direction/SKILL.md): concept, mood, composition, imagery, hierarchy |
| Repeated visual decisions or inconsistent styling | [design-systems](skills/design-systems/SKILL.md): tokens, scales, visual variants and rules |
| Conversion-focused campaign/product page | [landing-pages](skills/landing-pages/SKILL.md): offer, CTA, objections, section sequence |
| Business/service site | [business-websites](skills/business-websites/SKILL.md): business IA, services, credibility, contact paths |
| Personal work or case studies | [portfolio-design](skills/portfolio-design/SKILL.md): curation, contribution, project storytelling |
| Writing or refactoring frontend code | [frontend-engineering](skills/frontend-engineering/SKILL.md): stack-aware implementation and maintainability |
| Component/API or state-boundary decision | [component-architecture](skills/component-architecture/SKILL.md): composition, props, reuse and state ownership |
| Scaffold, file placement or justified moves | [project-structure](skills/project-structure/SKILL.md): directories, naming, imports and safe migration |
| New or broken user flow/control | [interaction-ux](skills/interaction-ux/SKILL.md): behavior, feedback and recovery states |
| Real remote data or mutations | [api-data-integration](skills/api-data-integration/SKILL.md): transport, contracts, cache, pagination and races |
| Untrusted data, sessions, credentials or dependency risk | [frontend-security](skills/frontend-security/SKILL.md): frontend trust boundaries; server enforcement stays on the server |
| Layout adaptation or accessible implementation | [responsive-accessibility](skills/responsive-accessibility/SKILL.md): responsive behavior, semantics, keyboard/focus and assistive technology |
| Automated regressions, test maintenance or QA verification | [frontend-validation](skills/frontend-validation/SKILL.md): test layers, fixtures, browser checks, triage and consolidated evidence |
| Slow or costly loading/rendering | [frontend-performance](skills/frontend-performance/SKILL.md): measured assets, bundles, browser work and delivery costs |
| Public discoverability or sharing | [seo-metadata](skills/seo-metadata/SKILL.md): metadata, canonical/indexing policy, social assets and schema |
| Interactive 3D, WebGL or WebGPU scene | [threejs-3d](skills/threejs-3d/SKILL.md): Three.js lookdev, PBR lighting/materials, glTF/KTX2 budgets, GPU disposal and static fallbacks |
| Visual/content review after design changes | [anti-ai-slop-qa](skills/anti-ai-slop-qa/SKILL.md): generic-design detection, craft and factual integrity |

## Cooperation examples

- **New landing page:** art direction + design systems + landing-pages establish the argument and identity; engineering implements it, with component architecture when boundaries warrant it; responsive-accessibility and interaction-ux cover layout and real controls; visual QA and validation review the result. Add API, security, testing, performance or SEO for actual features and delivery needs.
- **Existing React application:** engineering starts from installed APIs and conventions. Add project structure only for placement/moves and component architecture only for boundary/state work; route other concerns from the changed feature.
- **Bug fix:** inspect and reproduce → identify the cause → make the smallest appropriate correction → add/update a meaningful regression test when warranted → run relevant checks → report the observed result and uncertainty. Skip design discovery for a behavior-only fix.
- **Contact submission:** interaction-ux owns the flow, API integration the request contract, responsive-accessibility the form's accessible behavior, security the trust boundary, testing any justified automation, and validation the consolidated result. Reuse evidence across these owners.

## Implementation rules

Prefer a few justified, subject-specific choices over automatic gradients, card grids, oversized heroes, or arbitrary motion. Art direction proposes the identity; visual QA challenges generic decisions. Existing familiar patterns are acceptable when they serve the audience.

Use the existing framework, package manager, accessible primitives, and service contracts. Do not introduce a dependency merely to copy a documentation example. Check installed versions and current primary documentation for version-sensitive APIs or standards.

Validate a representative real-content slice before propagating a new design system. Keep task completion, readable content, permission/error states, localization where supported and fallback behavior ahead of ornamental polish. Preserve approved direction; do not turn a request for higher quality into a forced redesign, framework migration, new locale, dark mode or offline feature.

For substantial visual work, identify a recognizable design choice grounded in the subject and carry it through composition, type, imagery, or interaction. Review a rendered slice with real content before repeating the pattern. Apply the [style and Three.js guidance](references/design-delivery-playbook.md#style-directions-and-threejs) across visual directions. Consider 3D during art direction and route Three.js lookdev, asset optimization, GPU lifecycle and fallback implementation to [threejs-3d](skills/threejs-3d/SKILL.md) when it adds meaningful spatial clarity or interaction. Keep focused changes proportional to their scope.

## Common failure modes

- Loading every specialist, repeating discovery questions, or blocking on an optional preference.
- Replacing a working stack or reorganizing files to match an example tree.
- Reporting attractive mock screens as functional integrations, or client guards as server security.
- Requiring a full-site audit for a narrow edit or treating a passed check as proof of unrelated quality.

## Completion criteria

The requested scope is implemented and assessed against its acceptance conditions. Use the evidence statuses referenced by [frontend-validation](skills/frontend-validation/SKILL.md). Address relevant navigation/forms, states, layouts, accessibility, data, browser errors, and available project checks; load security, performance and SEO checks when applicable. Record unresolved failures and unavailable checks explicitly. The [quality checklist](references/quality-checklist.md) is a compact coverage index, not an additional mandatory audit.

For high-risk frontend changes, both actual manual implementation/security review and applicable automated verification are mandatory. Risk includes authentication/session integration, protected or tenant data, untrusted rendering, credential/configuration exposure, uploads, consequential mutations and shared security dependencies. Trace actual browser-to-service flows and denied effects with frontend-security; use the shared [software-quality coordinator](../software-quality/SKILL.md) for cross-layer coverage and the final evidence-based gate. A serious open finding blocks an unqualified readiness recommendation; unavailable checks remain incomplete. Harmless visual/copy changes retain proportionate validation.
