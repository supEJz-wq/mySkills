# Backup, Recovery and Lifecycle Cases

Reference for [backup-recovery](../skills/backup-recovery/SKILL.md). Coordinate broader service/deployment dependencies with [backend-deployment-operations](../../backend-design/skills/backend-deployment-operations/SKILL.md); this reference covers database recovery and data-lifecycle proof.

## Recovery record

Identify actual engine/service/version and data scope, backup/log/archive method and consistency, recovery-point/time objectives approved by the owner, frequency, identity/access, keys, retention and runbook. Account for schema/catalog/roles/policies, driver/application compatibility and dependent data stores. Do not invent objectives or legal retention durations.

Define a risk-based, owner-approved **periodic restore-test cadence**, accountable owner, last executed test/date/scope, evidence freshness criteria and next due date. Revalidate after material engine/schema, key, backup-method/configuration or recovery-objective changes; an old test may no longer cover the current design. Record overdue or invalidated evidence as a recovery gap rather than claiming current readiness. No universal weekly/monthly interval is prescribed.

| Case | Useful observation |
| --- | --- |
| Backup creation | Actual source/scope/consistency and completed artifact, with protected access and keys |
| Isolated restore | Actual restored content/integrity, schema, keys, permissions/policies and viable application operations |
| Periodic readiness | Actual last test and its scope, responsible owner, approved cadence/freshness and next due; change-triggered retests completed or explicitly outstanding |
| Point-in-time or replay, when supported | Actual range/ordering and recovery consequences, not an assumed engine feature |
| Deletion/hold lifecycle | Primary/dependent/history/cache/export/log/backup treatment and approved exceptions |
| Restoring after deletion | Reapply relevant deletion/hold state; do not silently resurrect removed sensitive data |
| Credentials/keys unavailable | Honest failure/recovery path and owner, not a fake successful backup/restore status |

A replica is not automatically a backup, and a successful scheduler/job is not a usable restore. A small local copy does not establish production-scale RTO/RPO. Do not restore over shared/live data, copy real sensitive backups to weaker environments or perform destructive drills without actual explicit authorization.

## Privacy and copy map

For each sensitive data class record legitimate purpose/minimum needed, authoritative and derived copies, approved retention/deletion/hold rule, access owner, expiration/cleanup mechanism and restore behavior. Soft deletion is not erasure; pseudonymization/encryption alone is not a complete privacy guarantee. Use synthetic or authorized suitably sanitized fixtures.

Report actual checks and all untested copies/provider limits. Do not promise immediate complete deletion from backups unless the architecture and policy actually support that claim.
