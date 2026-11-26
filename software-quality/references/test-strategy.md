# Risk-Based Test Strategy

Use with [software-quality](../SKILL.md). Existing [frontend validation](../../frontend-design/skills/frontend-validation/SKILL.md), [backend testing](../../backend-design/skills/backend-testing/SKILL.md) and [database testing](../../database-design/skills/database-testing/SKILL.md) own domain test implementation, while [tdd-engineering](../../tdd-engineering/SKILL.md) owns test-first `Red → Green → Refactor` workflows, legacy characterization, test-double discipline and flaky-test remediation. This reference owns cross-layer coverage planning across them.

## Plan from contracts and consequences

For each requirement record its source/owner, observable invariant, affected and dependent layers, representative valid/invalid/abuse/failure cases, lowest useful test layer, real versus simulated boundary, command/environment, expected outcome and retained artifact. Include a reasoned applicability decision for every quality domain in the [release contract](release-and-ci.md).

| Layer | Useful proof | Limit |
| --- | --- | --- |
| Unit | Nontrivial domain/state/format rules and boundary values | Does not establish service, browser or database enforcement |
| Component | Public interactions, validation feedback and focus/state transitions | DOM emulation does not prove layout, delivered headers or AT output |
| Integration | Real module/service/database seams, constraints, permission and failure effects | Mock the external boundary only; label substituted systems |
| Contract | Producer/consumer request, response, error and version compatibility using actual schemas | A schema pass alone does not establish authorization or delivery |
| End-to-end | Important browser/API/job journeys through real test services and persistent effects | One journey is not exhaustive coverage or production-scale evidence |

Favor a small set of important complete journeys over duplicating every unit case in browser tests. Include direct entry/refresh, denied identities/tenants, session expiry, retries/duplicate effects, degraded dependencies and recovery where consequences justify them. Select actual supported browser/engine versions rather than assuming a popular stack.

## Accessibility, performance and reliability

Use the single [accessibility owner](../../frontend-design/skills/responsive-accessibility/SKILL.md) for standards and input/viewport/AT conditions. Combine applicable automated checks with manual keyboard/focus/zoom/contrast and actual AT checks when required. Report unavailable AT as a gap; screenshots and DOM attributes do not prove spoken announcements. [W3C evaluation guidance](https://www.w3.org/WAI/test-evaluate/) explains why tools alone cannot establish conformance.

Use existing [frontend performance](../../frontend-design/skills/frontend-performance/SKILL.md), [backend performance](../../backend-design/skills/backend-performance/SKILL.md) and [SQL query/index performance](../../database-design/skills/sql-query-engineering/SKILL.md). Record baseline, workload/data scale, device/network/cache/concurrency, actual budgets and before/after measurements. Separate lab results from field/deployed results. An index or a single local timing is not a capacity claim.

Reliability cases should assert bounded timeout/cancellation, retry ownership, backpressure, duplicate processing, dependency outage, recovery and invariant preservation. Use deterministic barriers/fault fixtures instead of sleeps or unsafe load. Run load/failover drills only within actual authorized targets/volume and predefined stop conditions.

## Test-data security and reliability

- Use isolated synthetic users, tenants, database objects and storage prefixes. Verify the resolved target before setup/cleanup; tag test ownership and bound deletion to those resources. Never accept a production URL as an incidental fixture target.
- Treat fixture generators, logs, screenshots, traces, videos, exports and CI artifacts as potential sensitive copies. Minimize/redact before publication, restrict access/retention and remove artifacts under approved policy. Do not print secrets to prove they were found.
- Use least-privilege test identities for permission assertions; run migration/maintenance-role checks separately. No real payments/messages or outbound providers merely to exercise a test; use actual permitted sandboxes and explicit boundary labels.
- Control time/timezone/randomness and competing operations when needed; restore interceptors, clocks, sessions and caches. Diagnose flakes; quarantined/skipped tests remain a visible coverage gap with owner and follow-up, never silently become a pass.
- Inspect actual discovered/executed counts and outputs. Record baseline failures separately from regressions. For confirmed defects preserve reproduction evidence, root-cause fix, relevant positive/negative regressions and current verification. Coverage percentages and snapshots support review but do not establish correctness.

## Proportionate outcomes

A copy correction can use affected rendering and existing checks. A tenant-sensitive mutation needs backend authorization, real-engine persistence/denial evidence, frontend account/cache behavior and a representative integrated journey. A migration needs populated upgrades and repair/restore evidence rather than only a clean install. Missing targets/tools permit independent safe work to continue, while required checks remain blocked/not-tested.
