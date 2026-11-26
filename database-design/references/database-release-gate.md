# Database Release Gate

Database-specific evidence requirements for the [database root](../SKILL.md) and [software-quality](../../software-quality/SKILL.md). The canonical four-status assessment, check results, severity/finding states and exception precedence live in [release-and-ci](../../software-quality/references/release-and-ci.md), and the shared backend JSON record format lives in [security-release-gate](../../backend-design/references/security-release-gate.md).

## Required database review

Before recommending high-risk database work ready, record actual objects/files and engine/version/tooling; schema/integrity; manual security review; applicable automated results; effective runtime-role/authorization behavior; migrations/repair/restore; relevant performance; open findings and limitations. Trace backend entry/identity/validation/resource limits to actual queries and persistence.

Both manual implementation review and applicable automated verification are mandatory. Mocks, source review, generated DDL and configured scanners are distinct from actual engine/role/runtime evidence. No compatible engine, permission or test tool is an evidence gap, not a reason to mark a required check not applicable. Apply PASS WITH EVIDENCE, FAIL, INCOMPLETE or CONDITIONAL RISK ACCEPTANCE per [release-and-ci](../../software-quality/references/release-and-ci.md) across engine/role/schema/recovery evidence.

Do not invent independent approval, silently waive a finding, certify security or authorize production execution from this record. Recommend qualified independent human review when risk/impact requires it. A material change invalidates affected evidence.

## Optional database evidence helper

`node scripts/check-database-review.mjs <record.json>` reuses the sibling backend evaluator and adds the requirements below. It reads bounded local JSON, never connects to a database and does not execute tests/migrations. Keep backend-design as a sibling or update the integration deliberately; a missing helper is an integration blocker.

Start with the backend schema-version-1 record, including its required high-risk domains and findings/acceptances. Add a `database` object:

| Field | Required evidence description |
| --- | --- |
| `engine`, `version` | Actual tested engine/product and version; unknown technology cannot support a pass |
| `driverOrOrm`, `migrationTool` | Actual tooling, or explicit justified absence such as direct driver/no schema change |
| `schemaRevision` | Actual schema/catalog/migration snapshot, distinct from the code revision |
| `reviewRevision` | Must equal `scope.revision`, binding this metadata to the reviewed code/config snapshot |
| `runtimePrincipal` | Actual restricted connection identity or embedded execution context; not a claim of RLS/roles where unsupported |
| `objects` | Nonempty array of actual reviewed table/collection/index/role/policy/routine/operation identifiers |

Include current `required=true` checks using these domains and methods:

| Domain | Method | Applicability |
| --- | --- | --- |
| `db-manual-review` | manual-inspection | Actual completed inspection mandatory; passed record's `databaseObjects` must cover all declared objects |
| `db-schema-integrity` | manual-inspection | Actual model/constraints/invariants; specific reviewed exclusions only |
| `db-security-permissions` | manual-inspection | Mandatory completed review of effective access/tenant/role/pool and engine-specific boundaries; failed controls remain separate records/findings |
| `db-query-review` | manual-inspection | Actual query/binding/output/resource paths or a specific justified exclusion |
| `db-concurrency` | manual-inspection | Review transaction/race/retry applicability; no environment is not an exclusion |
| `db-migration-recovery` | manual-inspection | Compatibility/destructive/security/repair/restore applicability, including applicable restore-test owner/cadence/freshness |
| `db-performance` | manual-inspection | Relevant cost/plan/resource impact, or reasoned lack of impact |
| `db-runtime` | manual-runtime | Actual relevant supported-engine/runtime-context observations, not mocks or source-only evidence |
| `db-automated` | automated | Applicable executed real-engine/security/regression evidence; no zero-discovery pass |

The mandatory manual, security, runtime and automated rows cannot be replaced with not-applicable. The other rows may use not-applicable only with the shared record's reviewer and specific actual rationale.

For `db-manual-review` and `db-security-permissions`, a passed row means the stated implementation inspection was actually completed, not that all reviewed controls are effective. Preserve a discovered ineffective control as its own current `required=true` check and linked finding, for example a `db-tenant-policy-control` manual-inspection check with expected denied access and an observed policy defect. Never hide that failure by only recording review completion.

A failed control check linked to valid scoped acceptance can support a conditional decision under the backend rules. A failed or missing mandatory review-completion row remains INCOMPLETE even with an acceptance: risk acceptance does not supply the missing inspection. This encoding keeps completed review, control effectiveness and accepted residual risk distinct.

Current `db-runtime` and `db-automated` records must also identify `databaseEngine`, `databaseVersion`, `databasePrincipal` and `schemaRevision` matching the declared tested environment. Use the actual runtime principal/context for these mandatory rows; put additional same-engine migration/admin/restore-role checks in separately named required domains with their actual provenance. Do not falsely identify a privileged or substitute-engine test as restricted runtime evidence.

Every current executed (`passed` or `failed`) database-domain (`db-` prefix) manual-runtime or automated check must name a nonempty `databaseObjects` subset of the declared reviewed objects. It must identify the declared engine/version/schema and a known actual `databasePrincipal`. Additional same-engine migration/admin/restore-role checks may name their actual distinct principal. Other-engine comparisons belong in a separate review record, never as current verification of this database. These fields establish traceability, not proof that every declared object received sufficient testing; the reviewer must inspect per-object/control coverage.

Executed automated database checks must record `testCount` as a positive safe integer: the actual assertions/cases executed, not a guessed count or number of discovered files. Missing counts remain INCOMPLETE; malformed/zero passed counts are rejected by the shared schema. A lint or configuration scan without case counts may be recorded under a separate backend evidence domain but cannot alone supply `db-automated` real-engine coverage. Apply this context/count requirement to additional database verification checks too, including fix rechecks.

Historical runs follow the shared `historical=true`, `required=false`, different-revision rules; they may support original findings but never current database domain coverage or fix verification. Source review, real runtime, current automation and historical observations remain separate.

## Helper limits and backend handoff

The helper preserves backend FAIL precedence and conditional/nonzero exits (0 pass, 1 fail, 2 incomplete, 3 conditional, 64 invalid input). Its result is provisional: strings cannot authenticate actual engine connections, artifact truth, actors, risk classification or authority. Trusted reviewers and protected CI must verify those. No helper pass establishes full database security or production readiness.

Attach database checks, findings, migrations/repair/recovery gaps and this scoped recommendation to the same backend record. Backend authorization/validation/admission, logging, integration/job effects and actual deployment review still apply. No duplicated whole release workflow or independent exemption policy is introduced.
