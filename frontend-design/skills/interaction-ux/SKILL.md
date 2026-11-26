---
name: interaction-ux
description: Implement real frontend interaction flows and feedback for navigation, forms, dialogs, dropdowns, tabs, search, filters, sorting, and pagination. Use when designing or fixing control behavior and state transitions; coordinate accessibility details and validation evidence with their specialists.
---

# Interaction UX

## Purpose

Make every affordance do the job its label promises, including correction, cancellation, and recovery.

## When to activate

Activate for a new interaction flow, a nonfunctional control, confusing navigation, or missing loading/empty/error/success behavior. Do not add interactions or motion merely to decorate a static page.

Use [interaction patterns](../../references/interaction-patterns.md) for control selection, state transitions, and realistic scenarios. [Responsive accessibility](../responsive-accessibility/SKILL.md) owns detailed keyboard, focus, contrast, reflow, and assistive-technology requirements; this skill owns the complete user flow.

## Scope and boundaries

Own control/navigation behavior, task flows, feedback and correction/recovery states. Responsive-accessibility owns semantic/keyboard/focus requirements; API integration owns transport, caching and mutations. Implement those contracts as part of the flow without duplicating their detailed procedures.

## Workflow

1. Inspect the existing stack, route model, component library, forms, state/cache approach, content, and available services. Reuse established accessible primitives when they fit; do not replace a working native control with a custom widget.
2. Define the user's goal, trigger, expected result, cancellation path, and recovery. Identify URL-shareable committed state versus transient drafts. Confirm business/validation rules from the real contract.
3. Select a semantic pattern: navigation link, action button, native select, disclosure, tabs, combobox, or modal dialog. A visual dropdown is not automatically an ARIA menu; a nonmodal disclosure must not trap focus.
4. Specify relevant idle, editing, loading, empty, error, and success states. Decide focus movement, announcement, disabled/pending behavior, and preservation of user input for each transition.
5. Implement behavior and feedback together. Coordinate requests and mutations with [API/data integration](../api-data-integration/SKILL.md). Keep frontend demos visibly honest when a service does not exist.
6. Exercise valid/invalid, repeated, interrupted, back/forward, keyboard, and narrow-layout paths. Use [frontend validation](../frontend-validation/SKILL.md) for automated tests, actual results and gaps.

## Implementation rules

- Links navigate to real destinations; buttons perform actions. Preserve modified-click/new-tab behavior for links. Use `type="button"` for non-submit buttons within forms.
- Navigation must work across breakpoints, direct route entry, history, and refresh. Hidden mobile panels must not leave stray tab stops. Modal drawers require modal focus behavior; simple disclosures retain normal page navigation.
- Forms use contract-based constraints and specific correction feedback. Prefer feedback on blur/submit when per-keystroke errors would interrupt editing; preserve values on failure. Keep invalid submission usable to explain corrections; guard duplicate in-flight mutations with clear pending feedback. Follow responsive-accessibility for labels, error associations and focus.
- Use a dialog only when the task warrants interruption; define close/cancel and focus behavior through responsive-accessibility. A confirmation states the consequence; avoid extra confirmation for reversible routine actions.
- Search/filter/sort/pagination must change actual results. Keep drafts separate from committed query state, clear stale page/cursor state when filters change, and make reset/empty-result recovery obvious. Debounce only when the interaction and service benefit, not every input by default.
- Sort according to the declared field/direction and stable tie-break rules when required. Paginate the dataset at the appropriate layer; do not filter only the currently loaded page while implying a global result.
- Feedback should reflect the operation: pending is not success, optimistic is not confirmed, and an empty result is not a network error. Announce meaningful asynchronous updates without repeatedly stealing focus or announcing each keystroke.
- Avoid arbitrary wait timers, hover-only access, inaccessible icon controls, and animation that delays basic actions. Respect reduced motion while preserving useful feedback.
- Respect IME composition, paste, autofill and password-manager input where applicable; do not submit or commit search prematurely during composition. For long-running tasks, distinguish progress, cancellation and uncertain server outcome rather than promising cancellation undoes a mutation.
- For tables/bulk actions, make selection scope and consequences explicit; preserve discoverable row actions, labels and recovery. Avoid click-anywhere rows containing nested controls. Use [design delivery](../../references/design-delivery-playbook.md) for dense content and [browser delivery](../../references/browser-delivery-playbook.md) for lifecycle/input interruption cases.

## Stack-aware example

For a case-study search, editing the field updates a local draft. Submitting commits the query and resets pagination; the existing route mechanism records it if sharing/history is intended. A server-backed index queries the service across the full dataset; a small static portfolio filters its complete local content without adding an API. Empty results expose a clear reset action. A failed request preserves the query and offers retry. Browser Back restores the prior committed query and page where supported.

Implement through native HTML forms/URLs when sufficient, the existing React router and components in a SPA, or the installed framework's enhanced-form/navigation conventions. Do not introduce a router or state library for one toggle.

## Frontend and backend boundary

Frontend owns discoverability, keyboard/focus, user-input assistance, and visible states. Backend owns authoritative validation, rate limits, permissions, global search/sort/page semantics, and durable submission. Client duplicate-submit guards improve UX but do not replace server idempotency. Do not promise delivery or saved data from a frontend-only simulation.

## Common failure modes

- A control changes its appearance but not its result; a form always displays success; a menu is accessible only by hover.
- Applying modal focus trapping to every dropdown, adding ARIA roles without keyboard behavior, or moving focus on every result update.
- Clearing a form after a failed request, hiding server errors, resetting filters unexpectedly, or sorting/paginating inconsistent subsets.
- Rebuilding a mature accessible primitive, or introducing a whole interaction library for behavior the platform already provides.

## Completion criteria

Each implemented control has a real outcome, coherent state transitions, usable keyboard/focus behavior, and clear recovery. Check relevant mobile layouts and service failures. Report actual interactions, viewports, browser/test results, and remaining gaps; never claim a flow works from markup inspection alone.
