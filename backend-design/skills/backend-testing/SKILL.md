---
name: backend-testing
description: Create, maintain and run meaningful backend unit, integration, API, concurrency and authorized negative security tests and applicable scans with isolated data in the existing stack. Use for functional correctness, regressions, high-risk abuse coverage or scan triage; automated results support mandatory manual review and never certify security.
---

# Backend Testing

## Purpose

Own functional, regression and adversarial security test design, fixtures/isolation, reliable assertions, applicable scanner triage and useful test-layer selection.

## When to activate

Use for significant backend behavior or regressions, high-risk trust/authorization/rate/resource boundaries, confirmed/suspected vulnerabilities, real persistence/integration contracts, test defects or requested automated functional and security coverage.

## Scope and boundaries

Domain skills define invariants; [manual-security-review](../manual-security-review/SKILL.md) owns source reasoning, threat cases and manual runtime inspection; [software-quality](../../../software-quality/SKILL.md) and the [release gate](../../references/security-release-gate.md) consolidate all evidence (reaching `tdd-engineering` for test-first `Red -> Green -> Refactor` and legacy characterization workflows when needed).

## Workflow

1. Inspect actual runners, manifests/lockfiles, test discovery, database/service versions, configuration, fixtures, installed security scanners and existing CI before selecting commands. Confirm permitted targets, synthetic identities/data, allowed methods/volume/side effects and stop conditions.
2. Choose the lowest layer that proves the invariant and integration seams that matter. Translate functional requirements, risk/threat cases and manual findings into allowed/denied, malformed/tampered/replay/concurrency and failure-dependency cases. A mock cannot prove actual SQL isolation, migration behavior, distributed counters or provider delivery.
3. Use isolated synthetic users/tenants/records, deterministic IDs/clock/barriers where appropriate and bounded teardown that cannot affect real systems.
4. Test observable responses and durable effects, failure/recovery, repeat/concurrent execution and actual denial where relevant. Do not mirror implementation algorithms in assertions.
5. Run targeted tests, static/lint/type/build/startup checks, dependency/secret scans and applicable infrastructure/container/migration checks. Inspect discovery/counts, commands, versions, scope and outcomes; manually triage important scanner findings for affected versions, reachability, impact and false positives while keeping unresolved suspected issues separate from reproduced findings.
6. For regressions and security fixes, safely reproduce the original failure before the fix when feasible, verify allowed and denied effects, check adjacent paths and rerun affected coverage. Seek the independent verification required by [manual-security-review](../manual-security-review/SKILL.md) for high-risk security fixes.

## Implementation rules

- Use installed tools and the current package manager; add a framework only when justified and within scope, never just to match an example.
- Wait on actual conditions/barriers rather than arbitrary sleeps; restore clocks/mocks and avoid shared-state/order dependence.
- Automated security verification is required for applicable high-risk controls; missing tools/service access leaves the review incomplete, and source review cannot silently replace runtime evidence.
- Dynamic scanners require explicit target/method authorization and safe bounds. Do not run intrusive/high-volume/DoS or production/third-party scans as an ordinary check.
- A zero-test run, swallowed assertion, clean dependency/static scan or coverage percentage alone does not establish correctness, authorization or business invariants. Do not auto-force dependency updates, hide findings or weaken assertions to get green output.
- Distinguish tool startup failure, no tests discovered, real assertion failure and a passed check. Do not claim history, deployed config or a cluster was scanned unless exercised.

## Common failure modes

- Testing only handler status while ignoring database/provider effects or accepting an incorrect positive response as security coverage.
- One-process mocks presented as distributed/concurrent production behavior; flaky retries hiding races.
- Scan-only release approval, invented output or unsafe real outbound side effects during tests.

## Completion criteria

Meaningful functional and applicable high-risk abuse/regression tests cover actual contracts with isolated reproducible fixtures, relevant tests and scans were discovered/executed and triaged, and exact commands/outcomes and boundary limitations are recorded.

## Related references

- [test evidence, security cases and tool coverage](../../references/security-testing-playbook.md)
- [concurrency/invariant examples](../../references/data-integrity-patterns.md)
