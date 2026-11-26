---
name: database-observability
description: Define and verify database health, cost, locks, pools, replication, migration and recovery signals with safe telemetry. Use for operational readiness and diagnosis; alerts and logs must not leak credentials or unnecessary sensitive data.
---

# Database Observability

## Purpose

Own database operational signals, useful diagnostics, alert reasoning and incident evidence.

## When to activate

Use for operational readiness, slow queries, plan regressions, pool/lock pressure, failed migrations/jobs, growth/lag or recovery monitoring.

## Scope and boundaries

[Sql-query-engineering](../sql-query-engineering/SKILL.md) owns query/index optimization measurements; [data-integrity](../data-integrity/SKILL.md) owns lock correctness; [error-handling-logging](../../../backend-design/skills/error-handling-logging/SKILL.md) owns service audit conventions; [backend-deployment-operations](../../../backend-design/skills/backend-deployment-operations/SKILL.md) owns access/sinks/on-call deployment.

## Workflow

1. Inspect actual monitoring/query-statistics/log facilities, permissions, telemetry destinations, topology and baseline workload.
2. Select relevant signals: latency/query plans, errors/timeouts, pool saturation, locks/deadlocks, storage growth, availability, replication/sync lag, failed migrations/backups and duplicate/failed jobs.
3. Define actionable thresholds from actual requirements/baselines, evaluation windows, owner/runbook and signal limitations; avoid universal alert values.
4. Minimize query/bind/connection-string/row data in telemetry and restrict access/retention. Use redacted query shapes and safe correlation.
5. Verify signal emission/alert delivery and recovery behavior in permitted tests; distinguish configured dashboards from actual observations and document blind spots.

## Implementation rules

- A dashboard or alert configuration file is not evidence that the actual deployment emits/delivers the intended signal.
- Capture enough context to diagnose without exposing credentials, tokens or full sensitive rows; high-cardinality labels can also amplify cost/leak identifiers.
- Record role/environment and overhead of diagnostic tools; do not enable unsafe verbose production logging or expensive sampling without the relevant authorization.
- Operational health does not prove authorization/integrity; include policy/constraint and recovery failure signals where supported.

## Common failure modes

- Alerts with no owner/action, missing replication/pool signals or secret-bearing SQL logs.
- Metrics mistaken for a successful restore or a plan improvement.

## Completion criteria

Relevant signals and owners/runbooks are explicit; actual emission/diagnostic evidence, costs and unavailable deployment checks are reported.

## Related references

- [measurement conditions and signals](../../references/index-performance-checklist.md)
- [recovery readiness evidence](../../references/backup-recovery-checklist.md)
- [incident observations, ownership and recovery stages](../../references/incident-recovery-runbook.md)
