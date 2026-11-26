# Design and Risk Decisions

Use with [the SDD skill](../SKILL.md) when translating behavior into contracts, data/UI flows or operational changes. Keep detail proportional; a copy edit rarely needs an architecture document.

## Inspect before choosing

Trace the actual affected UI, API, service, storage and asynchronous flows, including adjacent consumers, identities, caches and alternate entry points. Reuse existing architectural boundaries and supported libraries where adequate; for system-wide architecture blueprints, style selection, technology evaluation, C4/UML diagrams, ADRs or pre-implementation architecture gates, route to [architecture-engineering](../../architecture-engineering/SKILL.md). Preserve established technology unless the requested behavior or observed constraints justify a change.

Record important feature-level decisions with an ID, requirement links, considered alternatives, choice/status, rationale and consequences. A short comparison is enough for a consequential choice; do not invent discarded alternatives for every function. A proposal has no approver until an actual authorized decision occurs.

## Define boundaries and contracts

- UI: user journey, information/state transitions, loading/empty/error/success states, keyboard/focus behavior and relevant small-screen/long-content behavior. Route detailed design to [frontend](../../frontend-design/SKILL.md).
- API/services: input/output/error contracts, identity/authorization source, compatibility, cancellation/timeouts and effect ownership. Route to [backend](../../backend-design/SKILL.md).
- Data: invariants, uniqueness/relations, transaction boundaries, retention/deletion implications, alternate writers and migration coexistence. Route to [database](../../database-design/SKILL.md).
- Dependencies/jobs: trust boundary, delivery semantics, retry ownership, idempotency and failure recovery where relevant. Distinguish real-service verification from mocks.

Document only affected boundaries. Where a contract already exists, link it and record the delta instead of copying its full schema into another source of truth.

## Derive security and safety requirements

Identify assets, actors and permitted versus denied actions across trust boundaries. Check object/tenant authorization at the actual enforcement point, data minimization, validation/encoding, secret handling, resource bounds and observable denied effects where applicable. The spec should say what must be protected and how to verify it; domain skills supply detailed control design and testing.

Capture misuse and failure cases that follow from the feature's consequences. Record critical unknowns and risk owners. Synthetic isolated data and authorized targets are the default for verification. Proposed scans, load tests, migrations or provider actions need their real execution scope; writing a plan grants no extra authority. Do not include real secrets or personal data in specs, fixtures or evidence artifacts.

## Compatibility and recovery

For affected clients, persisted data, jobs and caches, identify supported old/new combinations and upgrade/rollout order. Breaking changes need a deliberate transition and user-visible impact, not a silent contract change. For irreversible effects, distinguish rollback of code from recovery of data/effects. Include bounded rollout, monitoring/stop criteria and recovery evidence when actually relevant, using [platform and release guidance](../../engineering-roles/references/production-release-checklist.md).

Unknown environments remain unknown. Do not invent a database engine, CI provider, recovery target or deployment configuration to fill a template. Resolve material feasibility with a bounded investigation; record observations separately from the chosen design. Use [design-plan.md](../assets/design-plan.md) when a separate artifact helps.
