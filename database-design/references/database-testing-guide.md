# Database Verification Guide

Examples for [database-testing](../skills/database-testing/SKILL.md). Reuse the actual [backend testing](../../backend-design/skills/backend-testing/SKILL.md) conventions rather than installing a second application runner.

## Relevant coverage

| Scope | Meaningful cases |
| --- | --- |
| Schema/types | Required/null/default/range/precision, primary/foreign/unique/check behavior, relationship and deletion cases |
| Security | Actual runtime role, allowed/denied action/resource/tenant/field, joins/reports/exports/jobs and reused pool context |
| Queries | Bound malformed/injection values, null/empty/ties, aggregate grain, stable bounded pages and selected output |
| Transactions | Atomicity/rollback, deterministic competing operations, conflicts/deadlocks, bounded retries and duplicate/crash windows |
| Migrations | Clean install plus existing-data upgrade, compatibility, grants/policies/routines and transformed results |
| Lifecycle/recovery | Scoped deletion/holds/copies, safe isolated restore, keys/permissions/schema and reapplying deletion state |
| Performance/operations | Actual plan/workload, bounded resource tests and relevant safe signals/alerts |

## Environment and fixtures

Use the supported real engine/version/driver and restricted runtime credentials where practical, with isolated synthetic tenants/records and deterministic setup. Observe actual catalog/role settings, foreign-key/constraint enforcement and pool/transaction modes. A different embedded engine or mocked ORM cannot establish another database's behavior.

Never use production records, shared reset/drop cleanup or real external side effects merely for a test. Specify test-owned databases/files/rows, bounded methods/volume and teardown. Missing engine/tool/role/service access is Blocked, not not-applicable.

## Regression specifications

**Cross-tenant access:** synthetic A/B users address own and foreign resources directly through actual query/backend paths, including update/delete, joined/report/export and job paths. Assert permitted results and absence of denied data/effects. Composite keys alone are not authorization.

**Concurrent uniqueness/capacity:** synchronize separate real transactions at the race point using barriers; inspect committed state and retry/conflict behavior. Do not rely on sleeps or one connection to claim concurrency coverage.

**Migration preservation:** upgrade a representative populated schema, inspect ledger/catalog/grants and validate retained/transformed facts, old/new application compatibility and repair/restore assumptions. Do not present dry-run output as execution.

**Fix verification:** preserve the original failure as historical evidence, inspect the root-cause patch, run current allowed/denied/regression cases and obtain the required separate verifier. Reusing the author's assertions is not independent approval.

## Local package examples

Run `python scripts/test_sqlite_example.py` using an installed Python with sqlite3. It only creates in-memory SQLite connections and never accepts a target database path/URL. The [SQL fixture](../examples/sqlite-integrity.sql) explicitly requires supported STRICT tables, enables foreign keys and models illustrative integer units. Tests report their actual SQLite version.

The package's Node helpers check documentation/links and supplied review records. They do not run a real application's security review. The database review helper reuses the companion backend decision engine; [database-release-gate](database-release-gate.md) defines the extra evidence and limitations.

The SQLite tests also exercise integer-overflow rollback and an in-memory backup restored to a fresh connection with catalog/integrity and constraint checks. This proves only that small synthetic snapshot path, not durable backup media, key recovery, PITR, production RPO/RTO or multi-connection concurrency. See the [Python backup API](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup) for the installed runtime's supported interface.

Use the [security playbook](security-verification-playbook.md) for actual-principal denial and pooling cases, the [change runbook](safe-change-runbook.md) for populated upgrades/interrupted backfills and the [recovery runbook](incident-recovery-runbook.md) for isolated restore/cutover evidence.
