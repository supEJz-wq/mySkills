---
name: schema-design
description: Design database architecture, normalization, physical keys, relationships, types, nullability, defaults, lifecycle fields and data-model documentation. Use for storage/model architecture, schema/object changes, update anomalies or model handover; do not assume one engine implements every constraint or type identically.
---

# Schema Design and Data Modeling

## Purpose

Own conceptual storage architecture, fact/dependency normalization, physical schema definitions and maintained data-model documentation aligned with real workload, ownership and lifecycle.

## When to activate

Use for a new data store, material storage/domain/tenancy boundary changes, new or changed tables/collections, columns, relationship/junction structures, keys, write anomalies, justified derived/read models or schema/documentation handover. Extend an existing coherent design for local changes.

## Scope and boundaries

[Data-integrity](../data-integrity/SKILL.md) owns durable invariant enforcement and transaction concurrency; [sql-query-engineering](../sql-query-engineering/SKILL.md) owns query semantics and index access paths; [migrations-versioning](../migrations-versioning/SKILL.md) owns rollout/change execution; [database-security](../database-security/SKILL.md) owns privileges/isolation; [backup-recovery](../backup-recovery/SKILL.md) owns lifecycle/retention/restore. [Backend-design](../../../backend-design/SKILL.md) owns API identity and cross-service coordination.

## Workflow

1. **Discover workload and engine.** Inspect actual application operations, data sources, current schema/migrations, engine/version, ORM/driver, topology, deployment and existing tests. Record unknown technology rather than selecting it by habit.
2. **Define domain and fact structure.** Identify entities, cardinality, ownership/tenant, authoritative versus derived/historical facts, candidate keys, functional dependencies, access patterns, growth and lifecycle from creation through deletion/restoration. Normalize relational facts where that removes insert/update/delete anomalies; preserve meaningful historical snapshots.
3. **Choose smallest coherent boundaries and physical types.** Compare relational, document/key-value or justified combinations; avoid speculative sharding or denormalization. Define primary identity, optionality, junction structures, precise types/scale/range, collation/text normalization, nullability, defaults, timezone/instant semantics, uniqueness scope, referential/deletion behavior and tenant boundaries.
4. **Document intentional tradeoffs and model.** Record material decisions, rejected alternatives, rebuild/reconciliation contracts for any justified derived/read model, operational assumptions and revisit triggers in the project's data-model documentation.
5. **Implement and check.** Implement through existing schema/migration tooling, inspect the resulting engine schema and test valid/invalid relationships and actual type/constraint behavior.

## Implementation rules

- Separate unrelated domains when it improves ownership/isolation; avoid catch-all tables, a schema per trivial entity, or speculative sharding/partitioning. Mark source-of-truth, derived/cache/read-model and externally synchronized values explicitly with rebuild/reconciliation ownership.
- Normalize from real functional dependencies and workload; do not delete valid historical snapshots (such as purchase prices) to enforce superficial deduplication. Denormalize only for a justified measured workload with explicit staleness, refresh, atomicity and repair rules.
- Use explicit stable primary keys and appropriate foreign/unique keys; an opaque identifier is not an access-control mechanism.
- Use exact decimal or justified integer-unit money representations with currency/range/rounding rules. Do not assume a DECIMAL spelling has identical precision behavior on all engines.
- Define timestamps as actual instants, local dates or zoned business times deliberately; document driver round trips and daylight-saving ambiguities where relevant.
- Soft deletion changes uniqueness, relationship, visibility and restoration behavior; it is not erasure. Use JSON/semi-structured fields only for real variable structure with validation/version rules.
- Preserve naming conventions and exact identifier casing; do not add audit columns, status enums or abstractions by quota. Documentation is not runtime verification.

## Common failure modes

- Choosing an engine/ORM without project evidence, premature fragmentation, or duplicated tenant/summary facts with no rebuild contract.
- A text column for every value, inconsistent identifiers/time semantics, nullable composite tenant keys allowing relationship gaps, or ORM-generated schema assumed to match live constraints.

## Completion criteria

The conceptual boundaries, authoritative versus derived facts, physical objects/types/keys/lifecycle and data-model documentation match actual schema and operations, with engine behavior checked and remaining assumptions explicit.

## Related references

- [architecture and capability discovery](../../references/database-design-checklist.md)
- [schema review and dependency checks](../../references/schema-review-checklist.md)
- [constraint behavior](../../references/data-integrity-checklist.md)
- [decisions and model documentation](../../references/database-documentation-template.md)
