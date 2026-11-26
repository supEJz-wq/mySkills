# Role Evidence and Shared Decision Contract

Use with [engineering-roles](../SKILL.md). Reuse the existing [backend record](../../backend-design/references/security-release-gate.md), [database extension](../../database-design/references/database-release-gate.md) and [quality plan](../../software-quality/references/release-and-ci.md); do not copy or fabricate their results.

## Human review record

Record selected role, actual reviewer/actor type, scope/acceptance criteria, inspected files/configuration, final snapshot, authorized environment/actions, expected/observed effects and sanitized artifacts. Separate manual inspection, automated execution, actual runtime, assumptions, untested areas, unavailable tools and accepted residual risks. Automatic tests can execute at runtime; preserve both their method and real boundary.

List exact commands/tool versions when available, discovered/executed cases, failures, skipped checks and limits. A configured pipeline, source file, screenshot, mock or green build proves only what it exercised. Checks that never reached assertions because of missing tooling/access are blocked; ambiguous coverage is incomplete, not passed. A reviewed genuine exclusion needs its actual reason and reviewer.

Findings retain IDs, confirmed/suspected status, severity rationale, location, realistic scenario, evidence, remediation, recheck and final state. Evidence must match the final source/config/schema/artifact revision. Preserve genuine pre-fix evidence as historical; it cannot supply current verification or conceal an unresolved current failure.

## Optional role evaluator

`node engineering-roles/scripts/evaluate-engineering-review.mjs <record.json>` reads the bounded shared schema-version-1 record and adds role evidence checks. It never invokes Git, executes tests, probes a service or deploys. Add:

| Field | Content |
| --- | --- |
| `engineering.purpose` | `scoped-review` for a limited assessment, or `release-readiness` for the combined application quality gate |
| `engineering.reviewRevision` | Equal to `scope.revision` |
| `engineering.requiredRoles` | Nonempty unique array of the supported role skill identifiers (`senior-code-reviewer`, `secure-git-workflow`) selected by actual risk |
| `engineering.reviews` | Exactly one review for each selected role, with `role`, actual `reviewer`, current `revision`, nonempty inspected `files` and unique `checkIds` |

Each role review references current `required=true` checks in the same record. All declared review files must lie within `scope.files` and be covered by passed manual-inspection checks identifying that reviewer. Across role reviews, inspected files cover the declared scope. Existing domain evidence can be reused; a new role label does not imply another person reviewed it.

High-risk role reviews must also link applicable executed automated evidence with positive safe-integer `testCount`. A current executed failure can be used as control evidence only when all linked findings have valid scoped acceptance under the shared gate. Missing/blocked/not-applicable/optional/stale evidence cannot supply executed coverage. Manual inspection completion itself must be passed; acceptance cannot manufacture that inspection.

For `release-readiness`, the quality plan and applicable database extension remain required. A `scoped-review` uses the backend gate and applies the database extension when database metadata is present; it never claims whole-application readiness. Preserve actual scope/risk and do not omit database scope/metadata to bypass relevant checks.

Selecting `secure-git-workflow` also requires `engineering.git` with `available=true`, `reviewRevision` matching scope, actual `head`, `branch` (or explicit detached-state description), `baseRevision` (actual comparison base or justified absence), `statusArtifact`, and `inspected.staged`, `inspected.unstaged`, `inspected.untracked` all true. No repository/access leaves a gap; do not invent state. Strings cannot authenticate that the recorded inspection occurred.

The helper returns the shared disposition as `releaseAssessment`. A required current blocked check can produce role `assessment=BLOCKED` with exit 2 when the shared result is otherwise incomplete; all other gaps remain visible. Known unaccepted failure stays FAIL. Exits are 0 pass, 1 fail, 2 incomplete/blocked, 3 conditional, 64 invalid input.

## Truth and independence limits

The evaluator validates supplied record consistency, not artifact truth, scope completeness, actual Git/provider state, signer/reviewer identity or approval authority. Actual trusted review and protected CI must verify those. Multiple roles may be performed by one identified reviewer; independence requires the genuinely separate verifier/process specified by the existing security-fix contract.

Use the repository validator with `--check-report` for current package-audit fingerprints/count consistency. This is a separate local package check, not application review or deployment permission. No local record establishes complete security, scalability, accessibility conformance or production readiness.
