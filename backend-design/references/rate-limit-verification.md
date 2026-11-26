# Rate-Limit and Resource Verification

Examples for [backend-performance](../skills/backend-performance/SKILL.md). Preserve actual configured policy and justify it against risk/operations; this reference intentionally supplies no universal numeric limit.

## Policy record

For a protected operation record route/method, pre/post-auth position, identity/key normalization, trusted proxy chain, window/burst/cost policy, store/atomic update, replica coverage, expiration/reset, denial response, storage failure policy and legitimate recovery.

Also record request/body/decompressed size, query/batch/page complexity, execution/deadline, concurrency/queue and provider-cost limits. Requests per time window do not bound every form of expensive work.

## Bounded test cases

| Case | Controlled setup | Expected observation |
| --- | --- | --- |
| Threshold | Fake clock/store or low test-specific policy | Configured allowed boundary then denial; counts and effects agree |
| Reset/recovery | Advance the configured clock/window | Legitimate access resumes without stale lockout |
| Key isolation | Two synthetic actors/resources/tenants | Sharing/isolation follows actual policy, not attacker-selected arbitrary fields |
| Proxy trust | Direct and trusted-proxy request fixtures | Untrusted forwarded headers cannot choose the authoritative client identity |
| Alternate path/method | Actual equivalent routes | Relevant operation cannot bypass policy through aliases/fallback handlers |
| Concurrent increments | Deterministic small barrier at counter update | Atomic admission/expiry behavior matches policy |
| Multiple replicas | Two test instances sharing the real limiter store | Combined admission obeys the promised distributed limit |
| Store unavailable | Controlled store rejection/timeout | Explicit safe endpoint-specific behavior; no undocumented fail-open |
| Oversized/expensive request | Small bounded invalid fixture | Rejected/bounded before expensive work; no large real payload or flood |

Limiter responses and logs must not unnecessarily reveal account existence, tenant keys or internal topology. Account-only lockout can itself be abused against a victim; inspect pre-auth and account/IP/resource policy together.

Use unit/local fixtures for windows and interleavings where possible. A one-process fake does not establish distributed atomicity, trusted ingress configuration or production capacity. Record those areas untested/blocked when unavailable. Do not run high-volume tests merely to reach a production threshold.
