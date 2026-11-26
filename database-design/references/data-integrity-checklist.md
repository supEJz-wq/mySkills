# Data Integrity and Competing Writes

Supporting cases for [data-integrity](../skills/data-integrity/SKILL.md).

| Real invariant | Candidate enforcement | Test against the supported engine |
| --- | --- | --- |
| Required identity/quantity exists | NOT NULL plus meaningful type/range | Null, absent/default, wrong type and boundary values |
| A fact is unique in its domain | Suitable primary/unique key, with null/collation/active-row semantics | Duplicate and competing inserts; alternate case/null/history |
| A relationship belongs to the intended owner/tenant | Scoped/composite key relationship and appropriate referential action | Orphan/cross-tenant/nullable key and deletion cases |
| Capacity/balance remains valid | Constraint plus justified atomic conditional update/version/lock/isolation | Two competing intents, insufficient capacity and partial failure |
| One intent produces its intended durable effect | Scoped idempotency/payload identity and atomic result/effect coordination | Duplicate, changed payload, crashed owner and lost response |
| A workflow state is valid | Server business rules plus feasible database coordination | Invalid transitions, alternate writers and out-of-order events |

Constraints and transactions are complementary. A check expression may permit unknown/null; a cross-row/multi-step condition may need isolation/locking or an explicit business coordination mechanism. Do not claim a transaction guarantees serial behavior.

## Concurrency evidence

Record actual engine/version/isolation, connections, schema/roles, operations and interleaving/barriers. Inspect committed records and external/job effects. Bound retries and recover uncertain commits; a remote effect is outside a local rollback unless its actual protocol supports reconciliation. A one-connection or mock test is not a competing-transaction test.

## Runnable teaching fixture

[sqlite-integrity.sql](../examples/sqlite-integrity.sql) and [test_sqlite_example.py](../scripts/test_sqlite_example.py) demonstrate selected types/keys, tenant-consistent references, bound values, replay rejection and rollback on an isolated in-memory SQLite database. They require SQLite STRICT-table support and explicitly enable foreign keys.

The fixture does not enforce caller authorization, prove RLS, test a distributed system or validate an unprovided application's schema/permissions. Integer units and state rules are illustrative, not an actual financial policy. Tests against another engine and real backend paths remain necessary for those claims.
