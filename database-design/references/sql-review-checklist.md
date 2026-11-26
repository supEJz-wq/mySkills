# Query Review Cases

Supporting checklist for [sql-query-engineering](../skills/sql-query-engineering/SKILL.md). Keep control implementation with its owner.

| Concern | Inspect/test |
| --- | --- |
| Binding | Values use driver/ORM parameters; raw fragments and dynamic identifiers/operators/order use a separate trusted allowlist |
| Authorization/output | Tenant/resource predicates and effective policy apply before disclosure/effects; explicit stable response fields |
| Join/aggregate grain | One-to-many duplication, accidental Cartesian product, outer-join predicate placement, correct grouping/count/sum |
| Null/precision/time | IS NULL/three-valued conditions, decimal/integer bounds, timezone/date boundaries and collation comparisons |
| Ordering/pages | Deterministic tie-break, page/cursor bounds and behavior when ordered rows change |
| Cost | Selectivity/cardinality, plans, N+1, unbounded batches/results, scans/sorts and pool/lock/timeout behavior |
| Writes/routines | Protected fields, row counts, concurrency/transaction scope, function/trigger side effects and bulk authorization |

## Example safe query shape

Use the actual driver's parameter syntax; this is a conceptual shape, not portable executable SQL:

```text
SELECT the_fields_this_operation_may_return
FROM the_authorized_relation
WHERE tenant_key = bound_trusted_tenant
  AND permitted_predicates
ORDER BY allowed_sort_expression, stable_unique_tiebreaker
WITH the_engine_specific_bounded_pagination
```

Tenant identity must come from the trusted authorization context. A value binding is not a policy decision; dynamic query structure still needs review. Test actual empty/null/multiple-match and denied cases, including durable effects.

## Plans safely

Capture statement/parameter shape, engine/version/role, statistics/data scale and estimated versus measured results. Explain/analysis variants may execute the statement or functions; use actual tool semantics and isolated authorized data. Rollback cannot reverse every external/sequence/nontransactional effect. See [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html) as a concrete example, not a syntax mandate for other engines.

Report actual plan/output and limitations with [performance evidence](index-performance-checklist.md). Readability or a generated index does not establish optimization.
