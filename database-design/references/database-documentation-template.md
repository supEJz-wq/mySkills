# Database Model Documentation Template

Supporting template for [schema-design](../skills/schema-design/SKILL.md) and [backup-recovery](../skills/backup-recovery/SKILL.md). Fill relevant parts from actual requirements/schema/evidence in the application's existing documentation. This is a reusable template, not a completed design or a requirement to create every section for a tiny change.

## Context and decisions

| Field | Record |
| --- | --- |
| Engine/environment | Actual engine/service/version/edition, topology, ORM/driver, pool and migration tooling; explicit unknowns |
| Scope/snapshot | Code/config/dependency snapshot and actual schema/migration revision |
| Workload/owners | Real operations, growth, sensitive classes, domains, source-of-truth and tenants |
| Important decisions | Chosen model, alternatives, constraints/tradeoffs, evidence and revisit trigger |

## Data dictionary and relationships

| Object / field | Meaning / authoritative owner | Type / null / default | Keys / constraints / relationship | Classification / lifecycle |
| --- | --- | --- | --- | --- |
| Use actual names | State one fact/entity/event | Include precision/time/collation meaning | State cardinality and what is engine-enforced | Approved purpose/access/retention owner |

Include an ER diagram or a concise relationship table as helpful. Distinguish current fact, historical snapshot and derived/read-model value. For each derived value record source, refresh/staleness, reconciliation and rebuild owner.

## Controls and operations

Record runtime/migration/report privileges and actual policy scope, backend action/tenant validation, pool context/reset, query/index reasons, constraints/transactions, migration compatibility/repair, resource/telemetry bounds and restore/retention procedures. Link to owners rather than copying their full skill instructions.

For meaningful security work, fill the actual principal/object/allowed/denied matrix from the [security playbook](security-verification-playbook.md), including trusted tenant source, missing-context behavior and revocation/stale-read policy. For each critical invariant record authoritative facts, every writer, enforcement location, competing-operation test and expected durable result.

For consequential rollouts link the [change record](safe-change-runbook.md), including artifact revision, authoritative phase, backfill checkpoint, compatibility window, stop thresholds and recovery owner. For recovery link the [incident procedure](incident-recovery-runbook.md), actual backup/key dependency, isolated destination, outbound-effect controls, approved objectives and last/next restore-test observations.

## Evidence and gaps

Link actual inspected files/catalog output, engine/role test environment, commands/results and manual/automated/runtime evidence. List assumptions, blockers, unresolved findings and residual risk. Never add usable connection strings, credentials, raw sensitive rows or fabricated permission/test claims.
