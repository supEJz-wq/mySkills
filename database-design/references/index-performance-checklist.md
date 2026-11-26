# Index, Plan and Operational Evidence

Reference for [sql-query-engineering](../skills/sql-query-engineering/SKILL.md) and [database-observability](../skills/database-observability/SKILL.md).

## Comparable measurement record

Record engine/version, schema/index revision, role/policy, query/parameter shape, data size/distribution/statistics, cache/warmness, concurrency, plan tool/options, repetitions and actual latency/rows/reads/waits/storage/write overhead where available. Redact actual sensitive values.

| Observation | Investigate | Candidate action only when justified |
| --- | --- | --- |
| Many rows scanned for selective predicate | Cardinality estimate, leading predicate and matching index | Suitable access path/statistics or query correction |
| Extra sort/lookup cost | Ordering, row width, key/include capabilities | Appropriate composite/covering access path |
| Slow writes/storage growth | Overlapping indexes, page/log/write amplification | Consolidate proven redundant work, respecting constraints/consumers |
| Repeated small queries | Caller N+1 and batch shape | Correct data access within authorization/result bounds |
| Pool saturation/lock waits | Long transactions, concurrency, query latency, downstream stalls | Correct transaction/admission/capacity cause, not unlimited connections |
| Plan regression | Changed data/statistics/version/parameters/policy | Compare actual plans and workload before forcing a change |

Do not index every column, assume every foreign-key side is indexed or insist every query use an index. Composite key order and covering/partial/expression features are engine/workload-specific. A sequential scan can be correct.

## Deployment and observability

Index builds and partitions can lock, rewrite or amplify writes; [migrations-versioning](../skills/migrations-versioning/SKILL.md) owns rollout/repair. Monitor relevant slow queries, pool pressure, locks/deadlocks, availability, growth, replication/sync lag and failed migrations/jobs/backups. Thresholds need real baseline/requirements, owner and runbook; no universal numeric alert target applies.

A dashboard/configured alert is not proof of emission/delivery. Do not collect raw bind values, credentials, full sensitive SQL results or unbounded high-cardinality labels. Check actual safe signal delivery and tooling overhead where permitted.

## Outcome

State the measured bottleneck, choice, comparable before/after, correctness/security checks, write/storage/rollout tradeoffs and untested scale. No performance/capacity claim from index existence or a local plan alone.
