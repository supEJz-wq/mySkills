---
name: migrations-versioning
description: Plan and verify managed database schema/data/security changes, compatibility, lock/cost risk and rollback or forward recovery. Use for migrations/backfills/grants/policies; production or destructive execution requires explicit authorization.
---

# Migrations and Versioning

## Purpose

Own reviewable migration sequencing, compatibility, repeatability and safe recovery/repair planning.

## When to activate

Use for schema/data transformations, backfills, constraints/index builds, grants/roles/policies/routines, engine upgrades or migration tooling changes.

## Scope and boundaries

[Schema-design](../schema-design/SKILL.md), [database-security](../database-security/SKILL.md) and [data-integrity](../data-integrity/SKILL.md) define final controls and transaction semantics; [backup-recovery](../backup-recovery/SKILL.md) owns restoration; [backend-deployment-operations](../../../backend-design/skills/backend-deployment-operations/SKILL.md) owns application rollout and execution authority.

## Workflow

1. Inspect actual engine/version/DDL transaction semantics, migration runner/ledger, current schema/data and old/new application versions.
2. State preconditions and classify destructive/security/data-volume risk. Estimate locks, rewrite/backfill, storage/log growth, runtime grants and concurrent deployment effects.
3. Choose established versioning and compatibility strategy. Use expand/backfill/validate/switch/contract when it solves coexistence, with bounded resumable data work and actual invariants.
4. Define rollback versus forward repair, stop conditions, backup/restore needs, permissions, deployment order and ownership. Reversal of schema does not restore deleted data.
5. Run supported-engine clean-install and representative upgrade/compatibility tests; inspect resulting catalog/data/roles/policies and migration status. Record plans separately from executed operations.

## Implementation rules

- Do not edit an already-applied migration to disguise schema drift; follow the project's correction/versioning policy.
- Validate existing data before new constraints; test transformations and preservation of authoritative facts, tenant scope and privileges.
- DDL can auto-commit or have restrictions depending on engine/tool; do not promise a transaction or down migration reverses everything.
- No undocumented manual production changes. Do not execute production/destructive migrations or broad repair scripts without explicit authorization and the planned safeguards.
- Dry-run/generated SQL is useful inspection, not proof of actual lock duration, migration success or recoverability.

## Common failure modes

- Unexpected table locks, version-incompatible code, partial/unresumable backfills or a successful command without resulting-schema validation.
- A rollback promised after irreversible deletion or a grant/policy change omitted from review.

## Completion criteria

Versioned changes have justified preconditions, compatibility, cost/security and repair/restore plans; actual engine/catalog/data tests or blockers are reported before release recommendation.

## Related references

- [migration evidence matrix](../../references/migration-safety-checklist.md)
- [staged rollout, resumable backfill and stop conditions](../../references/safe-change-runbook.md)
