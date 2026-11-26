# Interaction Patterns

Reference for [Interaction UX](../skills/interaction-ux/SKILL.md). Select a control by the user's job and semantics before choosing styling or a component library.

## Choose the pattern

| Job | Starting point | Behavior to preserve |
| --- | --- | --- |
| Navigate to another resource | Real anchor with `href` | Correct destination, history, modified click/new tab |
| Perform an action | Native button | Keyboard activation, accessible name, pending/disabled state |
| Reveal nearby content | `details`/`summary` or disclosure | Expanded state, usable keyboard, hidden content removed from tab order |
| Choose one of a short set | Native select/radios | Current selection, label, keyboard behavior |
| Switch related panels in place | Tabs when tabs fit the mental model | Selected state, associated panel, arrow/focus model |
| Choose from suggestions while typing | Existing accessible combobox | Input/active option/selection distinction, arrows/Enter/Escape |
| Interrupt with a focused task | Modal dialog if interruption is justified | Name, initial focus, containment, dismissal, focus return |
| Show actions in a compact popup | Existing menu-button pattern if genuinely an action menu | Menu-specific keys and roles, not just a styled list |

Ordinary navigation links in a dropdown are often a disclosure, not an ARIA menu. Mobile navigation can remain a nonmodal disclosure; only a modal drawer needs modal background/focus treatment. Follow the [W3C modal pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) when a modal is actually appropriate; verify native/library behavior rather than layering competing focus handlers over it.

## Example: save an edited profile

| State/event | User feedback | Data/focus behavior |
| --- | --- | --- |
| Editing | Labels, help, current draft | Focus stays with user; draft is editable |
| Submit invalid input | Specific field errors and relevant summary | No mutation; focus reaches first error/summary |
| Submit valid input | Saving feedback; guard duplicate in-flight save | Preserve values; server validates again |
| Server field rejection | Correction guidance associated with field | Preserve draft and useful context |
| Transport failure | Save failed with recovery | Preserve draft; restore usable submission |
| Confirmed success | Saved feedback reflecting actual response | Reconcile authoritative values; avoid disruptive focus moves |
| Cancel | Return to prior context | Discard draft only according to the agreed interaction |

Pending state may temporarily disable submission or guard it in logic, with visible feedback; invalid fields alone should not create an unexplained permanently disabled submit. Client validation assists users; it does not replace server validation, authorization, or idempotency.

## Search, filters, sort, and pagination

Example: a service directory supports a submitted text query, region filter, name ordering, and pages of results.

1. A draft query changes while typing. Apply commits it if that is the chosen pattern; instant search may instead use a justified debounce.
2. Committed filters/sort reset page/cursor because the old page belongs to a different result set. Preserve shareable non-sensitive state with the project's actual URL mechanism when needed.
3. Hand query identity, request races and remote pagination to [API integration](../skills/api-data-integration/SKILL.md). A server-backed directory searches the authorized dataset; a small complete local directory may filter/sort locally.
4. Show current filter values and an obvious reset. Distinguish initial loading, background refresh, empty matching results, and a service failure.
5. Verify the API owner's stale-response protection for older queries. Keep a result count/status available to assistive technology without moving focus on every keystroke.
6. Pagination indicates the current position and unavailable actions appropriately. Preserve usable history and direct links where the product supports them; avoid announcing an invented total if the API supplies only a next cursor.

Do not use array sorting that mutates shared cached inputs unexpectedly. Stable sorting/tie-break behavior must match the contract. Cursor and offset pagination are not interchangeable; follow the actual service.

## Feedback and focus checks

- Loading indicators should describe what is pending; a disabled control needs a comprehensible reason.
- Empty states explain what happened and a useful next action. Avoid presenting a failed request as "no results."
- Success messages confirm the completed operation. A mocked request proves a demo state only; optimistic feedback must allow reconciliation/failure.
- Errors preserve user work and offer an appropriate recovery path; cancellation is not automatically an error.
- Focus moves for a meaningful context change, an invalid submission, or opening/closing a dialog, not merely because a result list refreshed.
- Hidden/removed controls, nested dialogs, responsive menu changes, and short viewport heights deserve explicit focus and scrolling checks.
- Reduced-motion mode keeps content and controls usable; feedback must not rely on animation or color alone.

## Practical verification scenarios

For dense data interfaces, explicitly test row navigation versus selection and separate row actions, selection scope across pages/filters, and pending/denied/partial bulk outcomes. Preserve current user context and server authorization. Use the [design delivery cases](design-delivery-playbook.md), and add [composition/storage/lifecycle cases](browser-delivery-playbook.md) only when the actual control uses them.

**Mobile menu:** open by keyboard, follow a real route, return, reopen and dismiss; resize across the nav breakpoint. Check expanded state, reachable links, focus, and scroll restoration for the selected pattern.

**Tabs:** activate a different tab using the pattern's keyboard model, confirm the intended panel and selected state, and confirm hidden-panel controls cannot receive focus. If a route is a separate page, consider navigation rather than tabs.

**Dialog:** open from a known trigger, traverse its controls forward/backward, cancel/close, confirm focus return, and reopen. A test that finds a visible dialog alone does not prove this lifecycle.

**Filter recovery:** apply a query with zero matches, reset, then simulate a failed service response and retry. Verify each state differs and that current input survives the failure.

Use [Responsive Accessibility](../skills/responsive-accessibility/SKILL.md) for deeper checks, [API Integration](../skills/api-data-integration/SKILL.md) for request orchestration, and [Frontend Validation](../skills/frontend-validation/SKILL.md) for durable automated coverage and the final evidence report. Load only the applicable companion.
