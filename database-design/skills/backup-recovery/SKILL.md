---
name: backup-recovery
description: Plan and verify database-consistent backups, restricted access, keys, restore workflows, recovery objectives, data minimization, retention/deletion/holds and safe test-data lifecycle across copies. Use for backup/restore, sensitive data deletion/archival, high-impact migrations or recovery readiness; do not invent legal retention rules or restore over live data.
---

# Backup, Recovery and Data Retention

## Purpose

Own database backup consistency, restore feasibility, recovery verification, data-classification/minimization and consistent retention/deletion lifecycle across primary stores, replicas, caches, exports, logs and backups.

## When to activate

Use for new/changed backup/restore systems, high-impact migrations/destructive changes, recovery objectives, restoration readiness, personal/sensitive records, new fields/exports, soft/hard deletion, archival/retention/hold requirements and production-data movement.

## Scope and boundaries

[Schema-design](../schema-design/SKILL.md) implements relationships/deletion columns; [database-security](../database-security/SKILL.md) owns access/privilege controls; [backend-deployment-operations](../../../backend-design/skills/backend-deployment-operations/SKILL.md) owns service rollout and secret/key infrastructure; organizational owners supply approved legal/business retention and RPO/RTO policy. Recovery or live-deletion execution requires separate authorization.

## Workflow

1. **Inventory topology, datasets and copies.** Record actual engine/topology/data size, replication/log/archive/backup facilities, keys, sensitive data classes and all copies: primary, replicas, history, caches, jobs, reports, exports, logs and backups.
2. **Establish approved policy and strategy.** Obtain real approved recovery-point/time objectives, retention/deletion/hold requirements and responsible owners (ask rather than inventing durations or legal rules). Select a consistency and restore strategy supported by the real engine/service including catalogs/roles/policies/schema/key dependencies.
3. **Restrict access and define deletion/copy reconciliation.** Restrict backup readers, protect transport/storage and key lifecycle, and define isolation/immutable controls. Choose deletion/archive/soft-delete behavior with relationships, uniqueness and historical/audit requirements, plus how derived copies expire and how restores reapply deletion/hold states.
4. **Plan isolated restore and lifecycle tests.** Plan restore to an isolated permitted target with safe app/provider bindings and synthetic/sanitized fixtures. Verify integrity, schema/version, permissions/policies, keys, deletion-state reapplication, copy expiration and business operation before claiming recovery or erasure.
5. **Maintain cadence and report limits.** Establish an accountable restore-test owner and owner-approved recurring test cadence, recording last test, covered scope, freshness, next due date and revalidation triggers (engine/schema, key, backup method or objective changes). Record missing objectives, overdue/expired restore evidence, untested scale/copies, provider limits and irreversibility.

## Implementation rules

- A replica, successful backup job or existence of a dump alone is not evidence of usable recoverability. Encryption without retained accessible keys is not recoverability.
- Soft deletion is visibility state, not data erasure; encryption or pseudonymization does not automatically remove privacy obligations. Collect and retain only necessary data without full sensitive before/after audit payloads unless required.
- Never restore over live data, delete shared/production records as a routine review step, or copy sensitive production data to weaker environments without explicit authorization and sanitization.
- Do not promise exact RPO/RTO or immediate complete erasure from backups/exports/logs without the actual policy, architecture and observed evidence.

## Common failure modes

- Backups readable by normal app roles, unrecoverable keys, overly broad restored privileges, or a small local restore claimed to prove production-scale RPO/RTO.
- Sensitive rows lingering in logs/read models/exports after claimed deletion, restores resurrecting erased data, or invented retention defaults.

## Completion criteria

Backup/restore strategy, key/access dependencies, approved objectives, data classification, copy ownership, deletion/restore behavior and recurring restore-test ownership/cadence are explicit with observed isolated evidence or clear gaps.

## Related references

- [restore evidence, copies, keys and lifecycle checks](../../references/backup-recovery-checklist.md)
- [incident containment, isolated restore and deletion reconciliation](../../references/incident-recovery-runbook.md)
- [policy and owner record](../../references/database-documentation-template.md)
