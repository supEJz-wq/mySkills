---
name: caching-background-jobs
description: Design backend cache ownership/invalidation and durable background job execution with tenant isolation, authorization, retries and idempotency. Use for authenticated caching, queues, workers or delayed sensitive changes.
---

# Caching and Background Jobs

## Purpose

Own cache correctness and asynchronous execution semantics across identities, retries and worker handoffs.

## When to activate

Use for identity-bound caches, invalidation, queue/worker changes, scheduled sensitive work, event handlers and retry policies.

## Scope and boundaries

[Authentication-authorization](../authentication-authorization/SKILL.md) owns current permission checks; [database-design](../../../database-design/SKILL.md) and [business-logic-validation](../business-logic-validation/SKILL.md) enforce durable invariants; [backend-integrations](../backend-integrations/SKILL.md) owns remote effects; [backend-deployment-operations](../backend-deployment-operations/SKILL.md) owns queue/store topology; [backup-recovery](../../../database-design/skills/backup-recovery/SKILL.md) owns retention lifecycle.

## Workflow

1. Trace producer identity/context, message schema, broker delivery/visibility, consumer permissions, cache namespace, storage and side effects.
2. Specify keys/freshness/invalidation and tenant/user/session sensitivity. Do not share private results across requests/identities or rely on key obscurity.
3. Define execution identity and when permission/state must be revalidated; distinguish revocable user intent from an explicitly authorized durable system task.
4. Implement durable idempotency/claiming, bounded retries/backoff, poison/dead-letter handling, visibility/lease renewal and reconciliation across partial failures.
5. Test duplicate/reordered/retried jobs, crash after effect, stale/revoked identity, account switches, invalidation and cache/store outages using isolated fixtures.

## Implementation rules

- At-least-once delivery needs effect deduplication; a lock or exactly-once queue claim alone does not guarantee an exactly-once external effect.
- Bind idempotency/cache keys to the real operation and tenant/actor scope; prevent key collisions or reused identifiers from leaking responses.
- Do not embed long-lived user secrets or raw privileged role flags in a job as permanent authority.
- Bound queue depth, work per job, retries and concurrency. Dead-letter state needs an owner and safe replay process, not silent loss.

## Common failure modes

- Cross-user cached exports, workers bypassing the request authorization model or duplicate external effects after crashes.
- Unbounded retries, log-sensitive payloads or a global in-process cache claimed as tenant-safe.

## Completion criteria

Cache/worker authority, isolation, invalidation, delivery/idempotency and recovery contracts are explicit and supported by relevant observed tests or documented environment gaps.

## Related references

- [idempotency/outbox/crash windows](../../references/data-integrity-patterns.md)
- [async and cache identity cases](../../references/authorization-matrix.md)
