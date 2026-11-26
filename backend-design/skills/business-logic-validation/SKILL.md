---
name: business-logic-validation
description: Enforce backend application business invariants, protected state transitions, pricing/entitlement rules and API-level idempotent/reconciliation workflows. Use for billing, refunds, balances, entitlements or consequential domain rules; database constraints, isolation and locking belong to database-design.
---

# Business Logic Validation

## Purpose

Own application-layer domain correctness under authorized/unauthorized, repeated and partially failed operations.

## When to activate

Use for payments/refunds/billing, entitlements/inventory, sensitive updates, approval workflows and other critical application state transitions.

## Scope and boundaries

[Authentication-authorization](../authentication-authorization/SKILL.md) owns permission; [database-design](../../../database-design/SKILL.md) ([data-integrity](../../../database-design/skills/data-integrity/SKILL.md)) owns durable constraints, isolation, locking and transaction concurrency; [backend-integrations](../backend-integrations/SKILL.md) owns provider contracts; [caching-background-jobs](../caching-background-jobs/SKILL.md) owns delayed execution. A valid schema is not proof of a valid business transition.

## Workflow

1. Get the real invariants and state machine from requirements/domain code: amounts/currency, ownership, limits, allowed transitions and final authority. Ask about consequential missing rules rather than inventing them.
2. Trace request identity/input through authorization, calculation, persistence, external effect, worker/event and persistent result.
3. Enforce protected fields and state transitions on the server, defining API-level idempotency keys scoped to caller/operation/payload and coordinating durable persistence with [data-integrity](../../../database-design/skills/data-integrity/SKILL.md).
4. Design stale state, provider timeout and compensation/reconciliation behavior. Do not claim a local transaction atomically covers a remote system.
5. Test allowed/denied transitions, tampering, replay, duplicate effects and partial failures against the appropriate real/test boundary; check durable results.

## Implementation rules

- Prices, balances, roles, tenant identity, entitlement and ownership are derived/verified from authoritative state, not accepted from client convenience fields.
- Use precise money/quantity representations and explicit currency/rounding rules appropriate to the domain; a generic floating-point calculation is not a financial policy.
- Idempotency needs durable scoped identity, payload consistency and atomic association with the effect/result. Do not return another user's cached response for a reused key.
- Critical fixes require independent verification as defined by [manual-security-review](../manual-security-review/SKILL.md); a self-authored test alone does not provide independent approval.

## Common failure modes

- Duplicate refunds, replayed approval links, client-authoritative totals or bypassed state-machine transitions.
- A success response asserted while actual balances/records/side effects remain inconsistent.

## Completion criteria

Domain invariants, state transitions and failure/reconciliation behavior are explicit and enforced under relevant replay/partial-failure scenarios, with persistent evidence and independent-review gaps visible.

## Related references

- [invariant and idempotency cases](../../references/data-integrity-patterns.md)
