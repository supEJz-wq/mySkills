# Persistent Data and Business Invariants

Examples for [business-logic-validation](../skills/business-logic-validation/SKILL.md), [caching-background-jobs](../skills/caching-background-jobs/SKILL.md) and [database-design](../../database-design/SKILL.md). Database constraint, transaction isolation and locking mechanics are owned by [data-integrity](../../database-design/skills/data-integrity/SKILL.md).

## Trace an important transition

Record authenticated actor → resource/tenant permission → allowed input fields → authoritative calculation/state → persistence constraint/transaction/version → external/job effect → observed result/reconciliation. A response assertion without durable-state/effect evidence leaves the important invariant unverified.

| Invariant | Application and persistence coordination | Verification question |
| --- | --- | --- |
| Only the owning tenant's permitted resource changes | Scoped lookup/write plus server action/field policy | Can a direct/alternate caller bypass the same decision? |
| A balance/inventory/entitlement cannot enter an invalid state | Authoritative server calculation plus durable DB constraint/locking | Do deliberately overlapping operations retain the invariant? |
| Repeated intent creates at most the intended effect | Durable idempotency scope, payload fingerprint, atomic result/effect association | What happens after a crash or lost response? |
| A business event and async work remain reconcilable | Transactional outbox or another justified durable coordination design | Can an event/effect be lost or duplicated across the commit boundary? |

These are options, not a mandatory architecture or a guarantee. Coordinate database isolation, lock scope and constraint semantics with [database-design](../../database-design/SKILL.md).

## Idempotency decision points

- Bind a key to the real caller/tenant, operation and intended payload; define reuse with a changed payload.
- Decide concurrent first-use claiming, completed response retrieval, failed/in-progress states, expiry and recovery from a crashed claimant.
- Atomically associate the key/result with the durable effect where possible. If an external provider is outside the transaction, use its supported idempotency/reconciliation mechanism and record uncertainty.
- Do not mark an event consumed before a business effect is durably recoverable. At-least-once queues require effect deduplication even after a successful first delivery.

## Meaningful tests

Use allowed and denied actors, boundary data, duplicate keys with same/different payloads, controlled overlapping requests and a crash/timeout at consequential effect points. Inspect committed records, balances/entitlements, queue/provider effects and access scope. Mock-only evidence does not prove real locking, constraints or provider persistence.
