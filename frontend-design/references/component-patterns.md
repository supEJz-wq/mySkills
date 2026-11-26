# Component Patterns

Reference for [Component Architecture](../skills/component-architecture/SKILL.md). Use these ownership and API examples within the project's existing framework, not as a mandatory abstraction hierarchy.

## Boundary decisions

| Symptom | Useful change | Avoid |
| --- | --- | --- |
| One file coordinates queries, editing, and unrelated dialogs | Separate cohesive workflows and their state owners | Splitting every fragment into a wrapper |
| Repeated field label/error markup with the same contract | A field composition preserving IDs, labels, and native attributes | A universal form builder for two fields |
| Similar-looking cards represent different concepts | Share a layout primitive only if its contract is stable | Dozens of flags unifying incompatible content |
| Repeated request logic | Reuse an existing domain loader/query boundary | Fetching from a generic visual `Card` |
| Expensive shared updates | Inspect state ownership/subscriptions and profile | A new global store or memo on every component |

File length and usage count are clues, not extraction rules. A private component can be useful once; a single static page can remain a small number of files. Folder placement stays with [Project Structure](../skills/project-structure/SKILL.md).

## Worked ownership map: project browser

```text
ProjectsPage
  owns: committed query, sort, page/cursor through existing routing
  ProjectBrowser feature
    owns: request/cache subscription and mutation orchestration
    ProjectFilters
      owns: temporary input draft if apply/submit is intentional
      inputs/events: current filters, apply, reset
    ProjectList
      inputs: validated items, current selection ID, relevant status
      events: select project, retry
      ProjectCard
        inputs: project summary and real destination
```

This is a responsibility sketch, not six required files. A small local list can combine page and feature. If results are remotely paginated, filtering belongs to the service contract; do not imply complete client filtering of one fetched page.

Keep selected identity once and derive its display values. Keep editable drafts separate only when cancel/apply behavior needs them. In React, avoid redundant copies of values that can be computed from current inputs; use the existing router/cache where appropriate. This matches [React's state-structure guidance](https://react.dev/learn/choosing-the-state-structure).

## Contract example: selectable results

An illustrative TypeScript contract for a controlled view:

```ts
type ProjectSummary = { id: string; title: string; href: string };
type ProjectListProps = {
  items: readonly ProjectSummary[];
  selectedId: string | null;
  onSelectionChange: (id: string) => void;
};
```

The parent owns selection; the list emits an intention, not a second authoritative copy. Use native links for navigation and a real selection control only if selecting has its own purpose. Add loading/error props only if this view actually owns those states; a surrounding feature may render them instead. Type declarations do not validate external JSON.

For an uncontrolled input, an initial default plus a change event can suffice. For a controlled input, use the current value plus change event. Do not silently mix both models or reset user edits when a parent rerenders. Vue/Svelte equivalents use their established props/events/bindings conventions rather than copying React implementation details.

## Composition and extension

- Derive shared primitives from repeated behavior and stable semantics, not the desire for a full catalog.
- Use children/slots for meaningful variable structure. A component-specific `title` prop is still appropriate when the title is a stable content field; composition is not a reason to expose every internal element.
- Offer a small set of coherent variants. Preserve justified `className`/class, native attributes, `data-*`, event, and ref access according to the existing library's contract.
- Avoid a mandatory compound-component API for a simple card. Use it when independently composed subparts materially clarify real variation.
- Distinguish business rules, remote-state coordination, and reusable rendering without forcing each into a separate module. Keep shared UI independent of feature-private files.
- In SSR/component-server systems, keep server data and private dependencies server-side; pass serializable public inputs across supported boundaries. Do not add client hydration to static presentation just to reuse a stateful shell.

## Refactor review

Before generalizing a new primitive, compare actual consumers across relevant state, long/short content, localization, theme and error/pending behavior using [design delivery](design-delivery-playbook.md). Include layering and portal/form/focus ownership for overlays. Keep a stable API when similar visuals carry different domain semantics; matching screenshots alone do not justify a shared component.

- Trace at least one real consumer before and after changing the API.
- Preserve exports or migrate known consumers together; avoid duplicate old/new implementations.
- Preserve the component's native/accessibility contract, state transitions, CSS order and key identity. Detailed semantics/focus rules belong to [responsive-accessibility](../skills/responsive-accessibility/SKILL.md).
- Remove unreachable variants and duplicated state introduced by the change, while preserving unrelated work.
- Run relevant existing lint/type/build and behavioral checks; use preview/keyboard evidence for runtime contracts.
- Report changes and checks actually performed. A cleaner component tree does not prove working UI, better performance, or backend permission enforcement.
