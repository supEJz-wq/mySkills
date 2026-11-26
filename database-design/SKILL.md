---
name: database-design
description: Coordinate database architecture, schema modeling, normalization, SQL query engineering, indexing, data integrity, constraints, transactions, concurrency, database security, roles/RLS, migrations and versioning, real-engine database testing, observability, backup/recovery and data retention in the actual stack. Use for any persistence, ORM, SQL, schema, migration or data-lifecycle work; persistence activates database-security, and high-risk changes require manual review, applicable real-engine verification and an evidence-based release assessment.
---

# Database Design and Engineering

## Purpose

Coordinate production-oriented database work that fits the application's real data lifecycle, workload and backend contracts. Own discovery, risk-aware routing, high-risk manual database review and shared security/release handoffs; specialists own detailed procedures. Read only relevant skills and reference sections, not the complete package by default.

## When to activate

Use for database creation, modeling, query/schema/policy changes, performance, migrations, testing, observability, privacy and recovery. A small change may still be high risk. A simple documentation correction can use proportionate checks when it changes no database/security contract.

## Scope and boundaries

Claim grounding and truthful execution reporting follow the shared accuracy standard linked from [software-quality](../software-quality/SKILL.md). Distinguish schema/query intent, substitute-engine checks and actual supported-engine behavior; missing execution remains a gap.

This package complements [backend-design](../backend-design/SKILL.md) with deeper database-specific decisions and evidence. Every persistence change activates [database-security](skills/database-security/SKILL.md), and high-risk work reuses the backend [manual review](../backend-design/skills/manual-security-review/SKILL.md), [automated database tests](skills/database-testing/SKILL.md) and the [database release gate](references/database-release-gate.md) carried into [software-quality](../software-quality/SKILL.md).

This package does not install/choose an engine, apply a production migration, certify security or authorize deployment.

## Workflow

**Discover → Model → Secure → Implement → Review → Verify → Assess → Document.** Use the stages relevant to the task; security and high-risk evidence requirements remain in force.

1. **Discover.** Read requirements, repository instructions and relevant local changes. Identify actual engine/version/service tier, driver/ORM, migration ledger/tool, schema/catalog, identities/pooling, deployment/topology and available tests. If unknown, use technology-neutral guidance and record engine-specific decisions still required rather than assuming PostgreSQL, MySQL, SQL Server or SQLite.
2. **Model.** Use [schema-design](skills/schema-design/SKILL.md) to establish entities, relationships/cardinality, ownership/tenant, authoritative/derived/history facts, access patterns, invariants, precision/time/collation meaning and lifecycle from creation through deletion/restoration. Prefer the smallest coherent model; avoid speculative sharding or denormalization.
3. **Secure.** Always activate [database-security](skills/database-security/SKILL.md) for persistence, SQL/query work, schema/user data, credentials/roles, migrations/policies, backups or production configuration. Align backend action/resource/field authorization, validation and rate limits with effective database privileges, constraints, tenant context and query/resource bounds. Use the [security verification playbook](references/security-verification-playbook.md) for principals, denied actions and engine branches, and the [safe change runbook](references/safe-change-runbook.md) or [incident recovery runbook](references/incident-recovery-runbook.md) for consequential rollouts or recovery.
4. **Implement.** Use selected owners below and existing stack/naming/tooling. Implement and inspect actual query/schema/migration/policy state, not only generated files. Preserve unrelated work; never add a framework or tool solely for an example.
5. **Review (High-Risk Manual Database Review).** High risk includes sensitive/tenant/financial data; identity/privilege/policy boundaries; schema/data/security migrations; destructive/bulk changes; critical invariants/concurrency; raw/dynamic queries and routines; pooling/session context; backup/restore/retention; expensive work/resource controls or production configuration. Following [backend manual-security-review](../backend-design/skills/manual-security-review/SKILL.md) and the [database security checklist](references/database-security-checklist.md), inspect actual schema, queries, migrations, grants/roles/policies, routines and adjacent writers; trace backend-to-database trust, challenge permissions/tenancy/pool-context/concurrency/recovery, and obtain a separate qualified verifier for high-risk security fixes.
6. **Verify.** Run applicable automated checks via [database-testing](skills/database-testing/SKILL.md) and authorized safe manual-runtime cases against the supported engine/version/role covering allowed/denied access, invalid data and concurrency/recovery. Mocks/substitute engines prove only what they exercised; missing runtime/tool/role evidence remains Blocked/Not tested.
7. **Assess.** Apply the [database release gate](references/database-release-gate.md), include its checks/findings in the shared record and use the four-status vocabulary in [software-quality](../software-quality/SKILL.md). Critical/High unresolved findings or ineffective required controls block readiness; missing required review/verification is INCOMPLETE.
8. **Document.** Update model/decision/operational documentation via [schema-design](skills/schema-design/SKILL.md) to match actual schema and migrations. Report engine/tooling, objects/files, manual/automated/runtime methods, actual commands/outcomes, findings/rechecks, assumptions, skipped/blocked checks and residual risk.

## Specialist routing

Because many AI hosts auto-discover only root `SKILL.md` files, open and read each matching linked specialist `SKILL.md` file below (and any relevant `references/*.md` files it links) before designing, implementing, or reviewing. Do not rely on the one-line table summary alone, and do not load unrelated specialists.

| Trigger | Owner |
| --- | --- |
| Storage architecture, normalization, keys/types, relationships and model docs | [schema-design](skills/schema-design/SKILL.md) |
| Persistence/query/privilege/policy/data-protection/resource boundary | [database-security](skills/database-security/SKILL.md) |
| Durable constraints, relationships, critical invariants and transaction concurrency | [data-integrity](skills/data-integrity/SKILL.md) |
| Query correctness, binding, joins/aggregates, pagination and index performance | [sql-query-engineering](skills/sql-query-engineering/SKILL.md) |
| Versioned schema/data/security changes and compatible rollout | [migrations-versioning](skills/migrations-versioning/SKILL.md) |
| Real-engine automated integration/security/regression cases | [database-testing](skills/database-testing/SKILL.md) |
| Consistent backups, keys, safe restore, retention/holds and deletion across copies | [backup-recovery](skills/backup-recovery/SKILL.md) |
| Queries, pools, locks, growth/lag, failures and safe telemetry | [database-observability](skills/database-observability/SKILL.md) |
| Shared abuse review procedure and cross-layer release assessment | [manual-security-review](../backend-design/skills/manual-security-review/SKILL.md) and [software-quality](../software-quality/SKILL.md) |

## Implementation rules

- Apply least privilege to distinct runtime, migration, reporting and maintenance roles. Actual effective ownership/grants/bypass/session state matter; a privileged test role does not prove runtime isolation.
- Backend validation and database constraints reinforce each other. Neither a tenant identifier, foreign key, UI guard nor encryption alone establishes action/resource authorization.
- Use engine-specific primary documentation and observed capabilities for DDL transactions, null/unique/check behavior, RLS, routine rights/search paths, isolation, precision/collation, backup and plan tooling. The [capability checklist](references/database-design-checklist.md) identifies concrete differences.
- Production/destructive migrations, restoring over shared/live data, changing privileges, copying production data or high-volume testing require explicit authorization and safeguards. Routine verification uses isolated synthetic data and bounded work.
- Carry database findings, migrations and recovery/role limitations into the shared backend/quality release record.

## Common failure modes

- Generated DDL or mocked tests treated as an applied/secure/fast database.
- A transaction assumed to remove all races, all indexes assumed beneficial, or a backup job mistaken for restore evidence.
- Different engines/roles tested without disclosing the substitution; missing evidence recast as not applicable.
- A same-author review described as independent human approval or a JSON result used as deployment permission.

## Completion criteria

The actual scope is implemented and reviewed with proportionate evidence, documentation and explicit gaps. For high risk, manual review and applicable automation are both required, with runtime permission/integrity/migration/recovery evidence where applicable. Use the [database gate](references/database-release-gate.md) and [documentation template](references/database-documentation-template.md). Local helpers validate package/evidence structure and an illustrative SQLite fixture; they do not establish the security of an unprovided application.

For cross-layer changes or whole-application readiness, use [software-quality](../software-quality/SKILL.md) and [backend-testing](../backend-design/skills/backend-testing/SKILL.md) as appropriate, reusing the same database/backend record.
