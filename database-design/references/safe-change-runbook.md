# Safe Database Change Runbook

Use for consequential migrations/backfills with [migrations-versioning](../skills/migrations-versioning/SKILL.md). This procedure produces reviewable implementation and rehearsal evidence; production or destructive execution still needs actual explicit authorization. Use the established migration runner and [migration checklist](migration-safety-checklist.md).

## Change record before execution

Record actual target identity/environment, engine/version/tool, baseline schema/ledger, affected objects and data classification, application versions, executor/owner, reviewed artifact digest, invariants, capacity estimate and execution window. Keep credentials out of this record.

Set workload-specific stop thresholds before running: lock wait/duration, error rate, replication lag, storage/log headroom, batch latency and transformed-row mismatches. Name the observer and who can stop execution. An absent threshold is an operational gap; do not invent a universal timeout or acceptable error rate.

Confirm how the runner serializes concurrent migration executors and verifies applied checksums. Document drift reconciliation without rewriting applied history. Check actual DDL commit behavior, permissions, active writers, long transactions, connection modes and replica/job dependencies. A migration-ledger entry alone is not proof that the expected catalog exists.

## Example phased rename or representation change

Use phases when old/new readers or writers coexist. A simple change may not need this sequence.

| Phase | Required design and rehearsal | Stop or recovery behavior |
| --- | --- | --- |
| Expand | Add compatible representation without dropping the old contract; test old and new code | Application rollback remains compatible; do not assume added DDL is transactional |
| Write transition | Declare the source of truth and coordinate writes within a transaction or explicit reconciliation design | Detect divergence; preserve authoritative data; avoid best-effort dual writes with no repair |
| Backfill | Use stable key ranges/checkpoints, bounded batches, tenant scope and an update condition that cannot overwrite newer writes | Persist progress only after commit; failed batches resume safely without skipping rows |
| Validate | Compare semantic values, row coverage, null/duplicate/foreign-key violations and relevant grants/policies | Stop on mismatch; row counts alone cannot prove a lossless transform |
| Switch | Move readers/writers under controlled deployment; exercise jobs, old-version overlap and rollback | Choose application rollback or forward repair based on the actual compatibility state |
| Contract | Confirm no old code/jobs/exports depend on the old representation; obtain required destructive authorization | Reversal may require retained data or restore; a down migration cannot recreate deleted facts |

Use deterministic transforms and predicates that tolerate retries. Test changed-during-backfill records, empty batches, sparse/deleted keys, duplicate execution, interruption before/after commit and a writer racing the checkpoint. Rate-limit backfills by observed load. Avoid a single enormous transaction solely to claim atomicity.

## Rehearsal and final checks

1. In an isolated supported engine, execute clean installation and upgrade from representative populated data using the actual runner. Include invalid legacy rows when validation behavior matters.
2. Inspect resulting catalog, applied ledger/checksums, constraints, triggers/functions, ownership/grants/policies and transformed authoritative values. Run old/new API/job compatibility, denied access and relevant concurrency regressions.
3. Rehearse the chosen forward repair or restoration on disposable data. Confirm usable backups/keys when required; describe committed writes that a restore would lose and external effects it cannot undo.
4. Review the final executable artifacts manually, retain actual outputs and carry failures/skipped checks into the [release gate](database-release-gate.md). Any changed artifact invalidates affected prior evidence.

An execution plan records intended operations. It must never be reported as an applied migration, measured lock impact or tested recovery. Do not continue a failed rollout by disabling constraints, dropping policies or escalating runtime privileges.
