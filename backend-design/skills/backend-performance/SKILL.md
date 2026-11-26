---
name: backend-performance
description: Design and verify backend admission/rate limiting, identity keys, distributed counters, latency, query/CPU/memory cost, bounded concurrency and resource exhaustion defenses. Use for costly or abuse-prone endpoints/jobs, login/recovery/OTP limits, performance regressions or rate-limit bypass/outage behavior; avoid universal numeric limits and unauthorized load tests.
---

# Backend Performance and Rate Limiting

## Purpose

Own rate/admission policy, counter correctness, identity trust, measured backend efficiency and bounded resource execution under realistic operational requirements.

## When to activate

Use for exposed or abuse-prone routes, login/recovery/OTP, slow queries/endpoints/jobs, expensive parsers/exports, memory growth, concurrency bottlenecks, provider-cost amplification, limiter/proxy/shared-store changes or requested capacity work.

## Scope and boundaries

[API design](../api-design/SKILL.md) defines operations; [authentication-authorization](../authentication-authorization/SKILL.md) supplies trusted identity; [database-design](../../../database-design/SKILL.md) owns plans/indexes/transactions; [caching-background-jobs](../caching-background-jobs/SKILL.md) owns queue/retry behavior; [backend-deployment-operations](../backend-deployment-operations/SKILL.md) owns trusted proxies, shared storage and allowed load-test environments; [backend-testing](../backend-testing/SKILL.md) owns maintained regression/bypass checks.

## Workflow

1. Inspect actual tracing/metrics/query plans, protected routes, pre/post-auth execution order, service cost, tenancy and legitimate traffic/operational constraints. Distinguish local, staging and production observations.
2. Record a comparable baseline with workload/data size, concurrency, cache state, versions, limits, error rates and latency distribution—not only an average.
3. Define global/route/account/IP/resource/tenant admission controls where needed; justify actual configured values, burst/window/cost rules, expiration and recovery. Inspect identity normalization and proxy trust, distributed storage, atomic counter updates, cluster behavior and documented outage behavior.
4. Identify measured bottlenecks and attack-amplifiable costs: unbounded queries/bodies/pages, fan-out, deep parsing, queue growth or synchronous expensive work. Implement the smallest justified correction with time/size/memory/concurrency budgets and cancellation/recovery that preserve authorization and data invariants.
5. Exercise configured rate boundaries, reset, alternate paths/headers/identities, atomic concurrency and multiple instances where supported using low-volume deterministic fixtures, and remeasure performance under comparable safe conditions. Record untested topology, capacity and real-service assumptions.

## Implementation rules

- Trust forwarded client-IP headers only through explicitly configured trusted proxies; arbitrary client headers must not choose the limiter identity.
- Pre-auth controls must not depend solely on an authenticated user ID. Account-only lockouts and per-IP policies need explicit abuse/privacy/legitimate-user tradeoffs.
- Use shared atomic state when policy spans replicas; process-local counters do not enforce a cluster-wide promise, and more replicas do not fix per-process limit semantics.
- Specify safe behavior when limiter storage or identity services fail; never silently bypass a required high-risk limit. Return useful recovery/window information according to policy without leaking account existence or internal counter keys.
- Use deterministic small fixtures to verify bounds and windows; high-volume, destructive or denial-of-service tests require separate explicit authorization.
- Do not trade away security validation, tenant scope, auditability or data correctness for a benchmark, and avoid speculative caches, indexes or parallelism. Cancellation/timeout does not guarantee a remote mutation stopped; coordinate reconciliation.

## Common failure modes

- Inventing universal requests-per-minute limits, testing only one happy-path request, trusting spoofable header keys or claiming distributed enforcement from a single process.
- Claiming production capacity from a local run, removing checks to improve latency, or fixing response latency while an unbounded background queue or provider retry storm remains.

## Completion criteria

Route/key/window/cost/outage policies and bottlenecks have explicit rules and comparable measurements, counters match the deployment promise, legitimate recovery works, and observed threshold/bypass/concurrency and untested scale/hosting behavior are recorded.

## Related references

- [boundary, distributed and bounded resource cases](../../references/rate-limit-verification.md)
- [operational evidence](../../references/operations-recovery.md)
