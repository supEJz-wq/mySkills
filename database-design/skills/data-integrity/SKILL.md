---
name: data-integrity
description: Enforce database relationships, constraints, atomicity, isolation, locking/versioning, bounded retries and idempotent persistent effects under competing writers. Use for uniqueness, nullability, state, money, capacity, lost updates or duplicate processing; transactions alone do not prevent every race.
---

# Data Integrity and Transaction Concurrency

## Purpose

Own the mapping from critical data invariants to durable enforcement, transaction boundaries and concurrency/cross-system consistency reasoning at the persistent effect boundary.

## When to activate

Use for keys/constraints, money/inventory/quotas, competing writes, state changes, imports/bulk writers, locks/deadlocks/retries, duplicate events and external effects coordinated with commits.

## Scope and boundaries

[Schema-design](../schema-design/SKILL.md) chooses representation and authoritative facts; [backend business-logic-validation](../../../backend-design/skills/business-logic-validation/SKILL.md) supplies domain invariants and API state machines; [backend-integrations](../../../backend-design/skills/backend-integrations/SKILL.md) and [caching-background-jobs](../../../backend-design/skills/caching-background-jobs/SKILL.md) own provider/queue contracts.

## Workflow

1. **Trace invariants and competing writers.** Write actual invariants and trace every writer: API, job, import, admin maintenance, migration and integration, plus effects inside and outside the database transaction.
2. **Map durable constraints.** Map required values, uniqueness, valid relationships/ranges/states to suitable primary/foreign/unique/check/not-null constraints. Review null, collation, composite-key, soft-deletion and deferred enforcement semantics in the actual engine; inspect existing data before adding restrictions.
3. **Design concurrency and locking.** Identify possible lost updates, write skew/check-then-write, stale reads, duplicate claims, deadlocks and uncertain commit/provider outcomes under actual engine isolation. Select conditional atomic writes, optimistic version checks or locks/isolation with explicit lock ordering, transaction duration and failure cleanup.
4. **Bound retries and external coordination.** Specify bounded retry only for safely retryable failures, with durable idempotency/reconciliation for external effects and a transactional outbox when justified. Keep backend validation consistent without substituting it for suitable database constraints.
5. **Test invalid and overlapping operations.** Test valid/invalid/boundary data, duplicate and controlled overlapping transactions, rollback/partial writes, crash/retry windows and relationship deletion against the supported engine; verify committed invariants.

## Implementation rules

- A `CHECK` that allows a null/unknown expression is not a replacement for `NOT NULL`; verify the engine's real semantics. Protect tenancy across composite relationships where required.
- A transaction is not a guarantee of serial execution or race freedom. Inspect actual isolation, lock/predicate coverage and enforcement paths rather than relying on check-then-write.
- Record integer/decimal bounds, currency/rounding and authoritative state; never accept client-provided balances, prices, permissions or ownership as fact.
- Keep external network work out of long-lived locks when possible; a database rollback cannot atomically undo an external charge/message.
- Bind idempotency/deduplication to actor/tenant/operation/payload and durable effect/result; handle concurrent first use, expiry and crashed owners.
- Retries need bounded backoff/attempt/time/cost policy and a valid whole-operation contract. Mocks or sleeps on one connection cannot establish actual locks, deadlock behavior or multi-replica isolation.

## Common failure modes

- Race-prone application uniqueness checks, orphaned records after partial writes, nulls bypassing rules, or assuming one constraint guarantees a cross-system workflow.
- Concurrent overdraw/oversell, duplicated provider effects, lost updates, unsafe retry after uncertain success, or tests using sleeps claimed to prove concurrency safety.

## Completion criteria

Important invariants and concurrency/retry/effect contracts have explicit durable enforcement and real-engine evidence for invalid/competing cases; uncovered writers and untested interleavings remain explicit.

## Related references

- [invariant matrix, competing operations and runnable example](../../references/data-integrity-checklist.md)
- [deterministic concurrency and real-engine tests](../../references/database-testing-guide.md)
