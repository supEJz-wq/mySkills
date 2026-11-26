# Production Release and Recovery Evidence

Use with [engineering-roles](../SKILL.md), [backend deployment operations](../../backend-design/skills/backend-deployment-operations/SKILL.md) and the [quality gate](../../software-quality/references/release-and-ci.md). A readiness recommendation does not authorize execution.

## Preconditions and actual ownership

Identify target/environment, affected services/users/tenants/data, reviewed source/config/dependency/schema revision, artifact digest/provenance, executor, release authority, approved window and communication/incident owners. Verify actual branch/head/base and required checks where Git applies. Resolve serious findings or use the actual scoped exception policy; missing review/verification remains incomplete.

| Area | Required applicable evidence |
| --- | --- |
| Quality/security | Actual manual implementation review, automated/runtime outcomes, critical journeys, denied effects, accessibility/performance/reliability where relevant, independent security-fix verification |
| Configuration/infrastructure | Environment separation, validated secure defaults, least-privilege identities, secret/key availability, network boundaries, actual IaC change/plan and effective-setting limits |
| Artifact/source | Exact intended commit/build/digest and reviewed tests, dependency/lockfile changes, safe artifact promotion and relevant signatures/provenance |
| Migration/compatibility | [Database change plan](../../database-design/references/safe-change-runbook.md), old/new application/job compatibility, roles/policies, bounded backfill, locks and actual populated-engine tests |
| Rollout/health | Risk-appropriate staged strategy, meaningful startup/readiness/health and business smoke checks; do not route traffic to an unready instance merely because the process exists |
| Recovery | Actual rollback versus forward repair, approved RPO/RTO, usable keys/backups and current isolated restoration evidence; external effects require reconciliation |
| Observability/operations | Emitted safe signals, actionable thresholds/stop criteria, capacity/availability/cost risks, alert owner/runbook and incident access |
| Post-release | Actual delivered routes/headers/roles/configuration, core and denied journeys, migration state, error/lag/storage/budget observations and named follow-up owner |

## Execute only the authorized plan

Prepare the concrete change and review evidence before asking for missing consequential authorization. Confirm actual target/artifact/action and stop conditions; prior matching authorization remains valid. Never treat approval for a code fix, scoped review or synthetic test as approval to deploy, change production privileges or run destructive migrations.

Monitor the relevant rollout window and stop/repair according to actual policy. Do not improvise a destructive rollback when data/effects are incompatible with reversal. Use [incident recovery](../../database-design/references/incident-recovery-runbook.md) and [backup-recovery](../../database-design/skills/backup-recovery/SKILL.md) as applicable.

Record intended versus executed actions, actual artifact/target, evidence/outcome, failures, recovery observations and outstanding risks. A backup job is not a restore test; a deployment plan is not a completed rollout; a local preview is not production verification. Never claim tested rollback/failover/restore or successful deployment without actual execution and inspected results.
