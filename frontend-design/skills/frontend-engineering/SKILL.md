---
name: frontend-engineering
description: Implement and maintain frontend code within the existing framework, language, styling and dependency conventions. Use for implementation, error handling or code quality; specialist skills own component boundaries, interactions, data, accessibility and focused audits.
---

# Frontend Engineering

## Purpose

Turn the intended behavior and design into maintainable code that fits the actual project. Own stack-aware implementation standards, dependency decisions, module quality and error handling.

## When to activate

Use when writing or refactoring frontend code, choosing a stack for genuinely new work, or fixing implementation defects. A documentation-only task does not need a website scaffold.

## Scope and boundaries

Use [component architecture](../component-architecture/SKILL.md) for component APIs/state; [project structure](../project-structure/SKILL.md) for placement/moves; [design systems](../design-systems/SKILL.md) for visual values; [interaction UX](../interaction-ux/SKILL.md) for flows; [API integration](../api-data-integration/SKILL.md) for transport/cache. [Responsive-accessibility](../responsive-accessibility/SKILL.md) owns semantics, keyboard/focus, adaptive layouts and reduced motion. Implement those contracts here without reproducing their procedures.

## Workflow

1. Inspect repository instructions, relevant local changes, installed framework/language versions, entry points, scripts/lockfile, styles, rendering boundaries, data access and existing checks. Trace affected consumers.
2. Choose the smallest implementation that solves the stated problem. Preserve coherent existing conventions. For a new project, select technology from content, routing, state, rendering, hosting and maintenance requirements; explain material choices briefly.
3. Implement the actual semantic/content/interaction contracts using supported platform and framework facilities. Keep domain rules, rendering and service concerns understandable without forcing extra layers for each one.
4. Handle expected errors and cleanup at their owning boundary. Keep useful user context and recovery; avoid swallowing failures, render loops, stale async work and unhandled rejections.
5. Review affected consumers and remove task-created dead code, unused dependencies and duplicate paths. Coordinate proportionate check execution and retesting with [frontend-validation](../frontend-validation/SKILL.md).

## Implementation rules

- Extend the existing stack. Static HTML/templates may be sufficient for content; a stateful application can use its established framework. Neither page count nor the existence of props mandates a framework or a TypeScript migration.
- Evaluate dependencies by required behavior, installed alternatives, compatibility, maintenance, accessibility and cost. Short code is not inherently safer than a maintained primitive; complex controls should reuse sound existing implementations. Do not add tools merely to follow documentation examples.
- Use one coherent styling approach and the existing cascade order. Reuse design-system values; allow justified local optical/layout values. Prefer intrinsic layout over brittle fixed dimensions.
- Keep platform behavior intact: native form submission, real URLs, supported element attributes and framework rendering/lifecycle rules. Do not bypass the framework with ad hoc DOM manipulation unless the boundary requires it.
- Make state updates predictable and cleanup explicit. Component architecture owns state location; API integration owns remote-state races/caching. Do not hide inconsistent state with synchronization effects or a new global store.
- Error handling distinguishes expected validation/service failures from unexpected failures. Use the existing error boundary/reporting convention, avoid sensitive logs, and expose useful user feedback rather than raw internal responses.
- Choose module boundaries by responsibility and the existing style. No universal one-component-per-file or line-count rule. Name code by domain purpose, retain exact import casing, and avoid dead/commented-out implementations.
- Content must remain usable if optional enhancement, fonts or animation fail. Do not render essential copy permanently hidden while waiting for an observer. Keep service demos visibly identified; missing integration must not become hardcoded success.
- Respect initial HTML/hydration rules and request-scoped public serialization; use supported facilities for stable IDs, locale/time output and browser-only APIs. Do not blanket-suppress hydration warnings or ship server-only dependencies to fix a mismatch.
- For applicable runtime changes, handle failed chunks, denied storage, suspend/resume and cleanup through existing boundaries. Avoid repeated reloads, unbounded listeners/timers and permanent spinners. Record the actual supported-browser/build scope using [browser delivery](../../references/browser-delivery-playbook.md).

Intrinsic layout example; use existing token names in the real project:

```css
.results {
  display: grid;
  gap: var(--space-5);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
```

The inner minimum allows a column to shrink with its container. Check actual content/overflow through responsive-accessibility rather than inferring a layout pass from this declaration.

For Three.js work, hand lookdev, GPU disposal and scene lifecycle to [threejs-3d](../threejs-3d/SKILL.md), isolating scene loading, resize and teardown from application state so the route and primary actions remain usable while the renderer loads or fails. Follow the [3D implementation guidance](../../references/design-delivery-playbook.md#implement-and-verify-the-3d-layer).

## Common failure modes

- Replacing a router, styling system or request library for a narrow task.
- Assuming every project has npm scripts, TypeScript, Tailwind, hydration or a test runner.
- Duplicating specialist state/accessibility/performance procedures here, or treating a successful compile as a completed user flow.
- Silencing warnings/errors broadly, accepting stale snapshots, or leaving a fake success path behind.

## Completion criteria

The requested behavior fits the installed stack and supported contracts; task-created dead code and unjustified layers are removed. Report exact checks and remaining uncertainty through [frontend-validation](../frontend-validation/SKILL.md), which also owns meaningful automated tests. Use [security](../frontend-security/SKILL.md) for actual trust risks, [performance](../frontend-performance/SKILL.md) for measured costs, and [SEO](../seo-metadata/SKILL.md) for public delivery needs. None is a mandatory full audit for every code edit.
