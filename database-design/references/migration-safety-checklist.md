# Migration Safety Evidence

Supporting cases for [migrations-versioning](../skills/migrations-versioning/SKILL.md).

| Stage | Record and verify |
| --- | --- |
| Baseline | Actual engine/version/tool/ledger, current schema/data, roles/policies and concurrent application versions |
| Preconditions | Existing data meets future constraints; required storage/time/keys/backup are available; authorized executor and stop conditions |
| Compatibility | Old/new application/query behavior, feature switching, replicas/jobs and rollback/forward repair |
| Execution cost | Table/index locks, rewrites/backfill size, statement timeout, log/storage growth and resumability |
| Security | Runtime versus migration privileges, changed grants/defaults/ownership/routines/policies and tenant context |
| Postconditions | Actual migration ledger and resulting catalog, constraints/data transformation, privileges/policy and affected backend tests |
| Recovery | Reversible code/schema versus irreversible data/effects; restore requirements and tested repair path |

## Expand/contract decision example

When old and new application versions coexist, consider adding a compatible representation, bounded backfill, reconciliation/validation, a controlled reader/writer switch and later removal. Document which phase is authoritative and how partial progress/resume and mismatches work. This is not a requirement for every small migration.

Test both a clean install and an upgrade from representative existing data; empty-schema success does not establish transformation correctness. Inspect generated SQL before actual supported-engine execution. DDL transaction/auto-commit behavior belongs to the installed engine and runner; a down script does not guarantee data recovery. [MySQL implicit-commit documentation](https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html) illustrates one engine-specific reason.

Never execute a destructive/production migration, live restore or broad privilege change merely to complete a checklist. If execution is unavailable, report source/dry-run evidence separately and retain the applicable runtime/migration gap in the [release gate](database-release-gate.md).
