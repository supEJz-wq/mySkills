# Database Design and Engineering

A production-oriented database skill package for real workload modeling, safe persistence, verifiable integrity, least privilege, migrations, query/index performance, privacy and recovery. The [root](SKILL.md) routes across 8 focused specialists, owns high-risk manual database review, and requires [database-security](skills/database-security/SKILL.md) on persistence changes.

Use the sibling [software-quality coordinator](../software-quality/SKILL.md) for integrated test planning and whole-application readiness. It composes the existing backend/database gates and adds consumer contracts, complete journeys and applicable frontend/CI quality evidence. [Repository validation](../software-quality/README.md) covers all packages and current audit fingerprints.

This package complements [backend-design](../backend-design/SKILL.md). Core instructions are technology-neutral; engine-specific behavior must be verified against the actual supported system.

## Final tree

```text
database-design/
├── README.md
├── SKILL.md
├── skills/
│   ├── backup-recovery/SKILL.md
│   ├── data-integrity/SKILL.md
│   ├── database-observability/SKILL.md
│   ├── database-security/SKILL.md
│   ├── database-testing/SKILL.md
│   ├── migrations-versioning/SKILL.md
│   ├── schema-design/SKILL.md
│   └── sql-query-engineering/SKILL.md
├── references/
│   ├── backup-recovery-checklist.md
│   ├── data-integrity-checklist.md
│   ├── database-design-checklist.md
│   ├── database-documentation-template.md
│   ├── database-release-gate.md
│   ├── database-security-checklist.md
│   ├── database-testing-guide.md
│   ├── incident-recovery-runbook.md
│   ├── index-performance-checklist.md
│   ├── migration-safety-checklist.md
│   ├── safe-change-runbook.md
│   ├── schema-review-checklist.md
│   ├── security-verification-playbook.md
│   └── sql-review-checklist.md
├── scripts/
│   ├── check-database-review.mjs
│   ├── check-database-review.test.mjs
│   ├── test_sqlite_example.py
│   ├── validate-package.mjs
│   └── validate-package.test.mjs
└── examples/
    └── sqlite-integrity.sql
```

## Responsibilities

| Specialist | Primary responsibility |
| --- | --- |
| [schema-design](skills/schema-design/SKILL.md) | Storage architecture, normalization, physical schema/keys/types/relationships and maintained data-model documentation. |
| [database-security](skills/database-security/SKILL.md) | Database trust boundaries: effective privileges, safe query execution, tenant/data isolation, credentials, privileged objects and resource protections. |
| [data-integrity](skills/data-integrity/SKILL.md) | Durable constraints, critical invariants, transaction boundaries, isolation, locking/versioning, bounded retries and idempotent effects. |
| [sql-query-engineering](skills/sql-query-engineering/SKILL.md) | Query correctness, parameter binding, joins/aggregates, bounded pagination and workload-based index/access-path performance. |
| [migrations-versioning](skills/migrations-versioning/SKILL.md) | Reviewable migration sequencing, compatibility, repeatability and safe recovery/repair planning. |
| [database-testing](skills/database-testing/SKILL.md) | Real-engine automated verification, fixtures/isolation, meaningful assertions and evidence boundaries. |
| [backup-recovery](skills/backup-recovery/SKILL.md) | Database backup consistency, restore feasibility, recovery cadence, data minimization, retention/holds and deletion across copies. |
| [database-observability](skills/database-observability/SKILL.md) | Database operational signals, useful diagnostics, alert reasoning and incident evidence. |

References supply concrete review cases, capability discovery, a documentation template and the database release requirements. They support their owners instead of reproducing whole workflows. Read relevant sections only.

For practical execution, use the [security verification playbook](references/security-verification-playbook.md) for access matrices, abuse cases and engine branches; the [safe change runbook](references/safe-change-runbook.md) for phased rollout/backfills and stop conditions; and the [incident recovery runbook](references/incident-recovery-runbook.md) for isolation, restoration, deletion-state reconciliation and authorized cutover.

## Use and routing

Point the AI to the root SKILL.md and the real application location. It should inspect the existing engine/version, driver/ORM, migrations, schema/roles/pooling, deployment and tests before choosing a path.

**Discover → Model → Secure → Implement → Review → Verify → Assess → Document.**

- **New model:** `schema-design` + `database-security` + `data-integrity`; then `migrations-versioning`, `database-testing` and review evidence as required.
- **Query change:** `sql-query-engineering` + `database-security`; add `data-integrity` for competing effects.
- **Tenant/role/policy change:** `database-security` + root manual database review + real-role allowed/denied and pooling tests; coordinate backend authorization.
- **Migration:** `schema-design`/`data-integrity` + `migrations-versioning`/`database-security` + actual compatibility/data/role checks and recovery plan; execution authorization remains separate.

## Manual review and automated verification

The [root SKILL.md](SKILL.md) and backend [manual-security-review](../backend-design/skills/manual-security-review/SKILL.md) own high-risk manual review across queries, catalogs/schema, migrations, grants/policies/routines and backend-to-database paths. Automated tests via [database-testing](skills/database-testing/SKILL.md) exercise the actual supported engine and role. Neither replaces the other for high-risk work.

Findings require IDs, impact/severity, affected objects, evidence and actual fix verification under the shared contract in [release-and-ci](../software-quality/references/release-and-ci.md) and [database-release-gate](references/database-release-gate.md).

## Backend integration

The database package owns persistence mechanics, backup/restore and retention. Backend authentication supplies trusted action/resource/tenant/field policy; business-logic-validation owns domain state machines; backend-integrations/jobs coordinate external provider effects; logging redacts SQL/data/credentials; backend-deployment-operations coordinates application rollout.

Use [backend manual review](../backend-design/skills/manual-security-review/SKILL.md), [backend testing](../backend-design/skills/backend-testing/SKILL.md) and [software-quality](../software-quality/SKILL.md) for shared process and combined release decisions.

## Runnable checks

From the database-design folder, use installed compatible runtimes:

```text
node scripts/validate-package.mjs
node --test scripts/check-database-review.test.mjs scripts/validate-package.test.mjs
python scripts/test_sqlite_example.py
node scripts/check-database-review.mjs <record.json>
```

- [Package validator](scripts/validate-package.mjs): required file inventory, supported frontmatter/sections, local/backend/quality link existence/casing, Markdown hygiene, required root handoffs and exact tree.
- [Database review helper](scripts/check-database-review.mjs): provisional supplied-record consistency only, using the backend evaluator plus [database evidence requirements](references/database-release-gate.md).
- [SQLite fixture tests](scripts/test_sqlite_example.py): in-memory demonstration of selected constraints, bindings, rollback, overflow, replay rejection and snapshot restoration from [sqlite-integrity.sql](examples/sqlite-integrity.sql). Requires SQLite 3.37+ STRICT-table support.

## Maintenance

Keep requirement ownership explicit, shared procedures linked, metadata identifiers stable and all examples engine-labeled. Update the exact tree and run local checks and repository validation after file changes.
