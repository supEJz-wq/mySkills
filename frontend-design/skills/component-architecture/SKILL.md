---
name: component-architecture
description: Design or refactor frontend component boundaries, composition, props, and state ownership in the existing stack. Use for oversized components, duplicated behavior, reusable UI, or feature composition; file placement belongs to project-structure and token design to design-systems.
---

# Component Architecture

## Purpose

Make components understandable and independently changeable without building a speculative UI framework.

## When to activate

Activate when composing a substantial feature, designing a reused component API, untangling coupled state, or splitting a component with several reasons to change. Small static markup does not require component extraction.

Read [component patterns](../../references/component-patterns.md) for ownership examples, API choices, and a refactoring checklist. Use [project structure](../project-structure/SKILL.md) for locations and [design systems](../design-systems/SKILL.md) for tokens and visual inventory.

## Scope and boundaries

Own component boundaries, composition, props, controlled/uncontrolled contracts, reuse decisions and local/shared state placement. Design systems owns visual values; project structure owns locations; API integration owns remote-state transport/cache. Accessibility requirements remain with responsive-accessibility.

## Workflow

1. Inspect the actual framework/version, component conventions, routing/rendering boundaries, styles, data access, and relevant tests. Trace a real caller and identify current exports and behavior before changing them.
2. Map each responsibility: page composition, feature logic/data orchestration, reusable presentation, local interaction. Identify the smallest owner of each state value and its consumers. Keep a short ownership note for complex features; no architecture document is needed for a button.
3. Split at cohesive responsibilities or meaningful independent behavior. Extract repeated contracts, not merely similar markup. A large semantic article may be simpler as one file; a short component coordinating unrelated requests may need separation. Do not enforce line counts or component-count quotas.
4. Define content/configuration inputs, events/callbacks, slots/children, state ownership, required semantics, and relevant failure states. Preserve supported native attributes, refs, and styling extension points where needed, without making arbitrary styling the primary API.
5. Implement a small boundary at a time. Preserve import/export contracts, stable item identity, CSS order, focus, and server/client restrictions. Put transport details under [API/data integration](../api-data-integration/SKILL.md), rather than a generic UI primitive.
6. Check affected consumers and meaningful states. Use [frontend validation](../frontend-validation/SKILL.md) for automated behavior coverage, preview, regression evidence, and final results.

## Implementation rules

- Prefer composition over a component with unrelated switches. Distinguish an application-specific composition from a reusable primitive; do not make every section part of a shared library.
- Keep state near its consumers. Lift shared state to the nearest common owner; derive values instead of copying props into state. Use the existing server-state cache for remote data. Use a context/store only for actual cross-tree ownership needs.
- Make controlled versus uncontrolled behavior explicit. Avoid two competing sources of truth or switching modes mid-lifecycle. Keep draft edits separate from committed values where the interaction requires it.
- Use semantic props and domain events such as `selectedId` and `onSelectionChange`. Small variant sets beat unrelated booleans. Prefer stable domain identifiers to array indices for reorderable or stateful items.
- Keep accessibility contracts intact across wrappers: accessible names, label/error IDs, focus targets, keyboard events, and native form submission. Do not nest interactive controls inside another interactive control.
- Separate domain decisions from presentation when it clarifies ownership, without a mandatory container/presenter pair, hook, interface, and service for every component. Pure static content may need no client state at all.
- Specify state lifetimes across item identity, route changes, unmount/remount and account switches. Preserve or reset drafts deliberately; a changing key must not accidentally discard editing/focus. Wrappers/portals/lazy boundaries must retain label IDs, form ownership, focus return and actual error/retry behavior. Check real callers with [content and state stress cases](../../references/design-delivery-playbook.md).

## Stack-aware example

For a filterable project index, the page owns committed query/filter/page state, a feature owns fetching and request states, `ProjectFilters` receives values and change events, and `ProjectList` receives validated items and renders actual empty/error behavior. The selected item ID is stored once; its title is derived from items rather than copied into separate state.

In React, express these through props/children and local state or the existing route/cache APIs. In Vue or Svelte, use the project's props/events/slots and reactivity idioms. In HTML or Astro without client interaction, keep static templates/static components and hydrate only the interactive portion when needed. Do not migrate frameworks to adopt the example.

## Service boundary

Frontend components own composition, interaction state, rendering, and feedback. Backend services own authoritative permissions, business invariants, durable changes, and private credentials. A hidden action, read-only prop, or client component boundary does not enforce authorization. Server-rendered component systems still need explicit authorization at data/mutation entry points.

## Common failure modes

- Extracting one-line wrappers to hit a component quota, or leaving a component oversized because it is used only once.
- Props that mirror every CSS declaration; numerous booleans permitting impossible combinations; wrappers swallowing native attributes or refs.
- Copying remote data into independent local/global stores, mutating props, duplicating derived state, or using effects/watchers to synchronize avoidable copies.
- Importing a feature's private implementation into shared UI; introducing circular barrels; moving server-only dependencies into client bundles.
- Adding memoization or a global store without a demonstrated need; confusing a folder reorganization with a better component contract.

## Completion criteria

Explain the boundaries and state owners changed, preserve supported consumers, and check the relevant states and accessibility contracts. Report actual lint/type/build/test/browser evidence and gaps; never infer a pass from code appearance. No unrelated API migrations, duplicate implementations, unused abstractions, or unnecessary dependencies should remain.
