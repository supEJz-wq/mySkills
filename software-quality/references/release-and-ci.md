# Unified Release Evidence and CI Gates

Use with [software-quality](../SKILL.md). This reference is the canonical owner of the shared four-status release assessment, check-result vocabulary, finding severity/lifecycle and exception precedence. The [backend release contract](../../backend-design/references/security-release-gate.md) defines the shared JSON schema and backend domains, and the [database extension](../../database-design/references/database-release-gate.md) adds high-risk persistence domains.

## Canonical assessment, checks and findings

| Result | Meaning |
| --- | --- |
| PASS WITH EVIDENCE | Required applicable reviews and executed checks cover the final stated scope, with no unresolved blocking finding |
| FAIL | An unaccepted confirmed Critical/High finding or ineffective required control remains |
| INCOMPLETE | Required review/execution/independence/coverage is missing, stale, blocked or inconsistent |
| CONDITIONAL RISK ACCEPTANCE | Required evidence is complete and a specific residual risk has an actual authorized scoped human exception; this remains nonzero |

- **Check results:** `passed` (executed and met expectation), `failed` (executed and did not), `not-tested` (relevant but unexercised), `blocked` (prevented before meaningful assertion by missing tool/environment/access), `not-applicable` (explicitly outside real scope with reviewer rationale).
- **Finding severity & lifecycle:** `critical`, `high`, `medium`, `low` by demonstrated impact and actual exposure (suspected concerns remain labeled as such; Critical/High confirmed findings or ineffective required controls block readiness). Finding states: `open`, `changed-unverified`, `fixed-verified`, `accepted`.
- **Independence & precedence:** High-risk security fixes require a real separate reviewer/process inspecting the final fix with artifact evidence; same-author rechecks are not independent approval. FAIL takes precedence over unrelated missing evidence; missing mandatory review/verification takes precedence over conditional acceptance. An exception covers only its linked findings/control and snapshot, with consequences, compensating controls, authority/decision evidence and expiry. Never self-approve acceptance or call a local structural result deployment authority.

## Quality plan extension

The optional `scripts/evaluate-quality-gate.mjs <record.json>` reads the bounded backend schema-version-1 record. Add `quality` with `reviewRevision` equal to `scope.revision`, unique `layers` from frontend/backend/database and a `requirements` array containing exactly one entry for each domain below. Layers include affected dependencies needed to establish the claim, not only edited files. Add the database metadata/checks when high risk includes database.

Each requirement has `domain`, `applicable` boolean, `reason`, `reviewer` and unique `checkIds` array. A reviewed exclusion uses `applicable=false` and an empty array; missing tools/services/time are not valid exclusions. Applicable entries name current `required=true` evidence whose domain is `quality-<domain>` and whose methods supply the table's coverage. Different requirements may link different checks without repeating execution.

| Domain | Required methods when applicable | Scope |
| --- | --- | --- |
| correctness | automated | Meaningful valid/invalid behavior; always applicable |
| contracts | automated | Producer/consumer/version seams |
| end-to-end | automated | Important complete journeys; cannot be excluded for multiple affected layers |
| accessibility | manual-runtime and automated | Applicable frontend behavior; use existing standard/AT plan |
| performance | automated | Real measurement against actual requirements |
| reliability | automated | Fault/retry/recovery/invariant evidence |
| migration-recovery | manual-inspection and automated | Applied changes and safe recovery verification |
| test-data | manual-inspection | Fixture, target, secret and artifact lifecycle; mandatory for high risk |
| ci-delivery | manual-inspection and automated | Pipeline/config review plus actual revision-bound verification; mandatory for high risk |

Executed quality-domain checks include unique `layers` within the plan. Automated checks record positive safe-integer `testCount` as actual cases/assertions, including the smoke/regression cases exercised through CI; lint/build or an empty job is insufficient. Existing scans/builds can remain supporting backend-domain evidence. Every referenced check must be current and passed, or an executed failure covered by valid acceptance of all its linked findings. Not-applicable checks cannot satisfy an applicable requirement.

For executed runtime-sensitive checks (`quality-end-to-end`, `quality-accessibility`, `quality-performance`, `quality-reliability`, `quality-migration-recovery`, and automated `quality-ci-delivery`), add `execution` with `boundary="real"`, `target`, `runtime`, `version`, and `revision` equal to the reviewed artifact snapshot. Use sanitized target identifiers, never credentials. A mock/source-only check can be supporting evidence but cannot satisfy a claim about real runtime behavior. A CI run may name its actual isolated test runtime, not falsely claim production delivery.

When end-to-end applies, `quality.journeys` is nonempty. Each journey has unique `id`, nonempty `layers` and `checkIds` referencing the plan's current automated end-to-end checks. At least one linked check must traverse every layer claimed for that journey; do not assemble unrelated unit passes into an imaginary full journey. Together journeys cover all plan layers. For a non-applicable end-to-end domain use an empty journey array.

## CI and deployment controls

Use the actual project's runner/package manager and supported tool versions. Stage checks by risk and dependency: static/types/build and dependency/secret checks; meaningful unit/contract tests; isolated supported-service integration/migrations; browser/accessibility and important end-to-end/failure cases; applicable performance/recovery and delivered-configuration checks. Capture command, discovery, actual result, artifact and final revision. Mark an unavailable job blocked rather than letting a skipped job satisfy a requirement.

Protect required checks and review settings outside editable evidence files. Keep untrusted contributions separate from privileged credentials, production networks and deployment identities; use minimal permissions, reviewed/pinned dependencies and protected environments as supported. Never concatenate untrusted event text into shell commands. Keep caches/artifacts separated across trust levels and prevent untrusted artifacts from being promoted without validation. [GitHub's secure-use reference](https://docs.github.com/en/actions/reference/security/secure-use) provides provider-specific examples; translate the control to the actual CI provider.

Bind promoted artifacts, tests, configuration and migrations to the reviewed snapshot. Define rollout/health checks and rollback versus forward repair through existing [deployment operations](../../backend-design/skills/backend-deployment-operations/SKILL.md) and [safe database changes](../../database-design/references/safe-change-runbook.md). Verify delivered headers/roles/routes when that claim is in scope; local tests do not establish production configuration. Real release execution needs its actual authorization.

## Local helper limits

The quality evaluator composes existing backend/database decisions, then checks declared quality requirements and journey links. Exit codes stay 0 pass, 1 fail, 2 incomplete, 3 conditional and 64 invalid. It cannot infer omitted layers/threats, judge semantic applicability, authenticate actors/artifacts or verify that a CI job actually ran. Trusted reviewers must challenge those claims.

The repository validator checks supported Markdown/metadata/link/tree contracts, required package inventory and optional current audit fingerprints. Run it with `--check-report` to reject stale/malformed current package-audit evidence. Historical reports are labeled as snapshots and never supply current application-release evidence. Structural/behavioral helper tests establish only local tool behavior, not application security or production readiness.
