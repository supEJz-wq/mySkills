---
name: manual-security-review
description: Classify high-risk backend scope, model assets and trust boundaries, inspect actual implementation, challenge abuse cases and verify controls with safe manual tests and independent fix checks. Use for security-sensitive design, reviews or suspected vulnerabilities; scans and generated documentation cannot replace this review.
---

# Manual Security Review

## Purpose

Own risk classification, change-specific threat modeling, actual code/architecture inspection, threat-based challenge and authorized manual security testing for high-risk backend work. "Manual" means reasoned inspection of real implementation by the identified reviewer, not a claim that an AI review was performed by a human.

## When to activate

Mandatory for high-risk changes classified by the [root](../../SKILL.md), including small changes to high-risk paths, new trust boundaries, sensitive/financial data, privileged/destructive work, security policy/exception questions, suspected vulnerabilities and requested code/security reviews. Inspect the affected implementation and adjacent dependencies, not every file indiscriminately.

## Scope and boundaries

Domain specialists implement controls; [backend-testing](../backend-testing/SKILL.md) owns automated functional and adversarial verification; [software-quality](../../../software-quality/SKILL.md) and the [shared release contract](../../references/security-release-gate.md) own the release recommendation and severity/exception definitions. This skill owns risk classification, threat modeling, review/recheck evidence and safe manual-runtime cases, using the [checklist](../../references/manual-security-review-checklist.md). A review recommendation does not grant deployment, production-test or risk-acceptance authority, nor can governance approve its own unresolved exceptions.

## Workflow

1. **Classify risk and scope.** Inspect the real request, repository instructions, changed files and consumers, architecture, data classifications, services and operational environment. Classify affected authentication/authorization, sensitive data, public or sensitive internal interfaces, business side effects, jobs, storage, migrations, secrets and deployment controls as high risk when applicable; small diffs do not lower the label. Define assets, affected actors/tenants, required evidence and safe test boundaries.
2. **Model threats and trust boundaries.** Trace the real request/job/data flow through proxies, parsers, middleware, services, repositories, queues, caches, object stores and external providers. List actors, tenant relationships, entry points, privileged identities and side effects. Write concrete abuse cases (actor capability → manipulated input/state → missing control → realistic impact) and observable security invariants with owners.
3. **Inspect the actual implementation.** Read affected routes/controllers, middleware, services, repositories/models, schemas/migrations, configuration and tests. Inspect shared, alternate, legacy and worker paths where flaws could originate outside changed lines. Record exact inspected files, code/config snapshot and unknowns.
4. **Trace authentication, authorization, input and data.** Identify trusted caller sources, credential validity/lifecycle, action/object/tenant/field enforcement and fail-open paths. Inspect parsing/schema/normalization, unknown/protected fields, query/command/template sinks, files/URLs, serialization/responses, logs/errors, transaction/concurrency and lifecycle/deletion. Client flags, unguessable IDs and hidden UIs are not controls.
5. **Challenge realistic abuse.** Apply relevant cases from the checklist: horizontal/vertical/cross-tenant access, injection, forged/replayed webhooks, identity/key manipulation, session/recovery abuse, race/retry/double processing, cache leakage, file traversal, SSRF/redirects, disclosure, resource exhaustion and dependency failure. Explain non-applicability; do not equate inability to test with not applicable.
6. **Verify important controls.** For each invariant record expected behavior, enforcing code location, abuse/failure case, source/runtime/automated method, actual observation and uncertainty. Use allowed and denied synthetic actors and assert side effects/returned fields, not only a status code. Record source inspection separately from a runtime test.
7. **Remediate, recheck and verify independently.** Record finding/severity/impact, identify root cause, implement a scoped fix, inspect the actual diff, add a meaningful regression case, reproduce the original failure safely when possible, verify allowed/denied behavior and persistent results, and check adjacent patterns. For security vulnerability fixes in high-risk paths, seek a separate qualified human or separately executing reviewer with actual identity/type, inspected snapshot and artifacts; a second command or narrative by the same author is a recheck, not independent approval. If unavailable, report the independence gap and an INCOMPLETE assessment; recommend qualified independent human review for exceptionally sensitive systems.

## Implementation rules

- Runtime tests need an authorized local/test/staging scope, synthetic data, bounded operations and cleanup. Do not infer permission for production/third-party, destructive/high-volume or DoS work. Use controlled fixtures for SSRF, replay, concurrency and limiter behavior.
- If runtime access/tools are absent, perform permitted source review and independent available checks. Keep applicable runtime/automation Blocked or Not tested; do not lower scope/risk or treat absent tools as a pass.
- Inspect limiter route coverage, identity/proxy trust, atomic distributed state, reset/recovery, outage policy and non-rate cost bounds through [backend-performance](../backend-performance/SKILL.md).
- Trace critical/financial state from authorized request to persistent result through [business logic](../business-logic-validation/SKILL.md) and [database-design](../../../database-design/SKILL.md), including partial/provider failures and retries.
- For secrets/configuration, inspect effective loading/defaults/privilege/TLS/debug/proxy settings through [backend-deployment-operations](../backend-deployment-operations/SKILL.md) without printing values. An exposed privileged credential is compromised; record redacted location/type and the authorized revocation/rotation need.
- Decouple implementing a local fix, testing a service, accepting risk and deploying. Require an authorized, scoped, expiring human record for any accepted risk; do not invent legal/compliance obligations, formal certification or an approver.
- Findings use stable IDs, evidence and impact-based severity under the shared [release evidence contract](../../references/security-release-gate.md).

## Common failure modes

- Classifying risk by diff line count, reading only the diff/test names, or repeating a generic threat list or scanner summary as manual review.
- Treating internal networks, unguessable IDs, or a trusted upstream as complete trust without checking downstream fields, exports, workers or alternate routes.
- Testing only own-user success; ignoring response fields, state changes, background effects or failure paths.
- Marking an unexecuted patch verified, a same-author review independent, a missing environment not applicable, or creating a fictitious approval record.

## Completion criteria

Risk classification, threat model, actual high-risk implementation and relevant adjacent paths were inspected, important controls map to evidence and applicable authorized runtime cases/automated checks have observed outcomes. Findings/rechecks, independence and residual risk are accurately recorded and fed into the shared [release gate](../../references/security-release-gate.md) and [software-quality](../../../software-quality/SKILL.md).

## Related references

- [request/job tracing and abuse checklist](../../references/manual-security-review-checklist.md)
- [release evidence and assessment contract](../../references/security-release-gate.md)
- [primary sources and versioned standards](../../references/primary-sources.md)
