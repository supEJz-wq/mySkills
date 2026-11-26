# Database Incident and Recovery Runbook

Use with [backup-recovery](../skills/backup-recovery/SKILL.md) and [database-observability](../skills/database-observability/SKILL.md). Adapt to the actual incident authority and engine. Reading/preparing a runbook does not authorize containment changes, credential revocation, failover or overwriting live data.

## Triage and preserve

Record detection time with timezone, incident owner, affected environments/data classes, symptoms and actual engine/topology/schema state. Preserve sanitized logs, migration revisions, audit events and backup identifiers in restricted evidence storage. Do not dump sensitive rows or usable credentials into the chat/report.

Distinguish suspected credential exposure, cross-tenant access, accidental deletion, corruption and availability failure. Identify active jobs/replication/writers and potential impact on other systems. Choose containment with the authorized owner: restrict the affected entry point/identity, pause relevant jobs or isolate a compromised service. Record scope and consequences before execution. A leaked credential needs managed rotation/revocation, including pooled sessions and other consumers; deleting a log line is insufficient remediation.

## Restore rehearsal or incident restoration

| Stage | Evidence needed before proceeding |
| --- | --- |
| Select point | Known usable backup/log chain, intended recovery point, suspected compromise/corruption timeline and approved loss window |
| Isolate target | Explicit disposable or approved destination; matching engine/version capabilities, protected keys and sufficient capacity; no accidental live overwrite |
| Disable side effects | Sandbox outbound providers, queues, schedulers, webhooks and change-data-capture consumers before an application connects |
| Restore | Actual engine-supported restore output and elapsed stages; preserve original evidence; verify backup authenticity/integrity where available |
| Validate | Catalog/schema/migration state, checksums/integrity checks as supported, business reconciliations, roles/grants/policies and actual-role allowed/denied operations |
| Reapply later obligations | Restore deletion/hold/revocation state from an appropriately protected source outside the rollback loss window; restrict access until reconciled |
| Reconcile effects | Payments, messages, exports, outbox/inbox and downstream state; replay only with bounded idempotency and confirmed ownership |
| Cut over | Actual authorized decision, connection/traffic change, stale pool/cache invalidation, single-writer/fencing strategy and observed verification |
| Observe | Error/lag/lock/storage and business invariants remain within approved bounds; named owner handles regression or repair |

If required keys, logs, deletion records, policy state or a safe recovery point are unavailable, report the recovery blocker and alternatives. Never claim that the backup or a replica meets recovery objectives by its existence alone. A provider-managed restore still needs application, privilege and lifecycle verification.

## Measure and close

Record actual data recovered and known loss, recovered-to timestamp, elapsed recovery stages, application availability, restore-test scope and scale limits. Compare observations with owner-approved RPO/RTO; a tiny local example cannot prove production recovery time. Keep failover and backups separate: replication may propagate the same destructive write or corruption.

Document root cause, corrective controls, allowed/denied regression results, evidence retention owner, residual exposure and the next restore-test date under the [backup checklist](backup-recovery-checklist.md). Carry security findings and incomplete verification into the [release gate](database-release-gate.md); do not mark the incident fixed solely because availability returned.
