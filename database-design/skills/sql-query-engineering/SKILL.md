---
name: sql-query-engineering
description: Write, review and optimize readable, bounded, parameterized SQL/ORM queries, joins, aggregates, pagination, access paths and index/partition decisions for real workloads. Use for query changes, slow queries or index work; inspect actual plans and never infer performance from index existence alone.
---

# SQL Query Engineering and Indexing Performance

## Purpose

Own query correctness, readability, parameter boundaries, explicit output, bounded result semantics and workload-based index/access-path decisions with comparable performance evidence.

## When to activate

Use for SQL/ORM queries, stored query logic, search/filter/order/page behavior, bulk operations, slow/critical queries, index changes, expensive scans/sorts, write amplification, growth/pool/lock cost or justified partitioning.

## Scope and boundaries

[Database-security](../database-security/SKILL.md) owns caller/role/policy trust; [schema-design](../schema-design/SKILL.md) and [data-integrity](../data-integrity/SKILL.md) own stored facts, constraints and isolation/lock correctness; [database-observability](../database-observability/SKILL.md) owns monitoring signals; [migrations-versioning](../migrations-versioning/SKILL.md) owns safe index rollout; [backend-performance](../../../backend-design/skills/backend-performance/SKILL.md) owns API admission and resource-abuse controls.

## Workflow

1. **Inspect callers and baseline.** Inspect actual query callers, driver/ORM binding, schema/statistics, runtime-role/tenant context, query parameters/distribution, data scale, plans and measured baseline conditions.
2. **Specify semantics and boundaries.** Define required columns, joins/cardinality, predicates, null/time/decimal/collation behavior, aggregate grain, ordering and page/result limits.
3. **Enforce safe binding and projection.** Bind values and allowlist dynamic structure. Inspect raw fragments, routines/triggers and alternate bulk/report paths; select protected output fields explicitly.
4. **Diagnose access paths and choose indexes.** Inspect estimated versus actual cardinality, scan/join/sort/lookup behavior, row width, repeated queries and waits. Choose index keys/order, uniqueness, covering/partial/expression facilities and foreign-key support from the installed engine and real predicates/order while weighing storage/write/maintenance/locking cost.
5. **Verify correctness and remeasure.** Verify empty/null/boundary/duplicate-join/multi-tenant data and stable deterministic pagination, then remeasure under comparable safe representative workload and report data/role/cache/concurrency and scale limitations.

## Implementation rules

- Prefer explicit projection for stable application interfaces; `SELECT *` can expose schema additions or create unnecessary transfer. Review join grain before aggregates to avoid double counting; account for outer-join predicates, null comparisons and missing relationships.
- Choose offset/keyset or another pagination strategy from actual ordering/workload with a deterministic tie-breaker; avoid N+1, accidental Cartesian products, unbounded retrieval and huge dynamic IN/batch inputs.
- Do not index every column, force index use, or assume an engine automatically indexes both sides of every foreign key. Composite leading-key/order/selectivity depends on the actual query and planner.
- A sequential scan may be correct for a small/broad query. Index build/maintenance can block or amplify writes; partitioning/sharding require a real access/retention/scale requirement.
- Plan tools that execute queries (such as `EXPLAIN ANALYZE` variants) can run writes/functions; rollback does not reverse every effect. Use an authorized isolated environment and never run production load/DoS tests or drop tenancy/validation/audit correctness for a benchmark.

## Common failure modes

- Value bindings used as a reason to trust dynamic identifiers, totals inflated by joins, unstable pages under equal sort values, or `EXPLAIN` output executing unintended writes.
- Indexes added without a workload, unmatched before/after measurements, or a local plan claimed as production capacity.

## Completion criteria

Query results, bounds, bottlenecks, chosen access paths and tradeoffs have observed correctness/negative checks and comparable evidence, with unavailable scale/engine behavior explicit.

## Related references

- [query correctness and safe-plan cases](../../references/sql-review-checklist.md)
- [measurement and index decision record](../../references/index-performance-checklist.md)
