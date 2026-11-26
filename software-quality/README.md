# Software Quality

A shared test and release coordinator for the existing frontend, backend and database packages. It adds cross-layer coverage planning and evidence checks while keeping implementation, security and accessibility standards with their existing owners. Start with [SKILL.md](SKILL.md) and the actual application location.

The sibling [engineering-roles package](../engineering-roles/SKILL.md) coordinates senior specialist/Git reviews using these same technical owners and evidence rules. Role BLOCKED means shared release INCOMPLETE, never an additional pass or deployment approval.

The sibling [architecture-engineering package](../architecture-engineering/SKILL.md) owns pre-implementation architecture blueprints, C4/UML diagrams, ADRs and architecture gates; pre-implementation design gates do not replace this package's post-implementation verification.

The sibling [tdd-engineering package](../tdd-engineering/SKILL.md) owns test-first `Red → Green → Refactor` implementation, legacy characterization tests, test doubles, test-automation architecture, flaky-test engineering and advanced mutation/property-based testing.

The sibling [spec-driven-development package](../spec-driven-development/SKILL.md) links observable acceptance conditions and implementation tasks to actual check evidence. It reuses this quality plan and release contract; a reviewed specification or completed task table does not replace executed verification.

## Package tree

```text
software-quality/
├── README.md
├── SKILL.md
├── references/
│   ├── cross-layer-verification.md
│   ├── release-and-ci.md
│   └── test-strategy.md
└── scripts/
    ├── evaluate-quality-gate.mjs
    ├── evaluate-quality-gate.test.mjs
    ├── validate-repository.mjs
    └── validate-repository.test.mjs
```

## Responsibilities

The [shared accuracy standard](../evidence-and-accuracy/SKILL.md) governs factual claims and reported results. Backend/database packages route to it through this quality entry point; other coordinators link it directly. Reuse existing observed evidence and make material gaps visible rather than introducing another release decision or an audit for every small task.

- [Test strategy](references/test-strategy.md): risk-based unit/component/integration/contract/end-to-end selection, accessibility/performance/reliability evidence and secure fixtures/artifacts.
- [Cross-layer verification](references/cross-layer-verification.md): existing control owners and complete success/denial/failure/recovery journeys across trusted boundaries.
- [Release and CI](references/release-and-ci.md): shared four-status assessment, quality plan schema, CI trust boundaries and revision-bound evidence.

High-risk work requires both actual manual implementation review and applicable automated verification. Missing relevant runtime/tools remains incomplete. Critical/High findings and ineffective required controls block an unqualified pass by default; actual authorized exceptions stay conditional. A passing local helper cannot authenticate evidence, certify security or authorize deployment.

## Local commands

Run from the repository root with a compatible installed Node runtime; all JavaScript helpers use built-ins only:

```text
node software-quality/scripts/validate-repository.mjs
node --test engineering-roles/scripts/evaluate-engineering-review.test.mjs frontend-design/scripts/reference-examples.test.mjs software-quality/scripts/evaluate-quality-gate.test.mjs software-quality/scripts/validate-repository.test.mjs backend-design/scripts/evaluate-release-gate.test.mjs backend-design/scripts/validate-package.test.mjs database-design/scripts/check-database-review.test.mjs database-design/scripts/validate-package.test.mjs
node software-quality/scripts/validate-repository.mjs --check-report
node software-quality/scripts/evaluate-quality-gate.mjs <application-review-record.json>
```

`--check-report` reads `audits/SOFTWARE-QUALITY-VERIFICATION.json`. It is the mandatory final check after any edit to a package source: exit 1 for stale fingerprints must be fixed in the same change, never treated as a warning. See [evidence maintenance](../README.md#evidence-maintenance).

The repository validator checks required inventory, nonempty files, supported skill metadata, exact package trees, current local references, domain/quality handoffs and optional current audit fingerprints/count consistency. It also runs the existing backend/database package validators. These are package checks, not application tests; structural links cannot prove enforcement or threat coverage.

The quality gate composes the existing backend evaluator and, for high-risk database scope, its database extension. Add the [quality-plan fields](references/release-and-ci.md) to the same record. It rejects incomplete/stale/mocked runtime claims, missing manual/automated coverage, undeclared quality domains and false complete journeys assembled from partial checks. Its result remains provisional; protected review/CI verifies actual evidence and authority. Exit codes are 0 pass, 1 fail, 2 incomplete, 3 conditional, 64 invalid.

The existing illustrative SQLite checks remain available as `database-design/scripts/test_sqlite_example.py` using an installed Python with supported sqlite3. They are not an application database audit or proof for another engine. The official skill-creator validator additionally needs PyYAML; report missing dependencies instead of pretending it ran.

## Maintenance

Keep participating packages as siblings. Preserve frontend's existing `frontend-design-director` identifier. Add a specialist only for a distinct responsibility; extend a current owner/reference otherwise. Update trees, handoffs and tests with changes. Keep actual application policy/environment explicit; no CI provider, test runner, database or production setting is selected by this package.

Repository audit reports live in `audits/` outside routine skill loading; [audits/CURRENT.md](../audits/CURRENT.md) labels the active record and the historical snapshots. Current fingerprints in the active record identify the inspected package snapshot; older reports remain labeled historical. Relevant edits require affected rechecks and refreshed current evidence. Installation and automatic host discovery are separate, untested actions; see [HOST-INTEGRATION.md](../HOST-INTEGRATION.md).
