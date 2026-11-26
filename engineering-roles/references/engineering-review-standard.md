# Common Engineering Review Standard

Use with [engineering-roles](../SKILL.md) and every selected role. Domain standards stay in [frontend](../../frontend-design/SKILL.md), [backend](../../backend-design/SKILL.md), [database](../../database-design/SKILL.md) and [quality](../../software-quality/SKILL.md). This is a common review workflow, not a duplicate implementation manual.

## Scope and acceptance

Identify actual requirements, changed files/configuration, relevant adjacent paths, intended users/data/effects, baseline failures and consequences. Bind the review to exact source/config/dependency/schema/artifact snapshots. State which role reviews what and the permitted target/actions. A file-count or diff-size limit must not conceal a critical shared dependency.

Before consequential repository work, inspect actual Git state through [secure Git](secure-git-checklist.md). If no repository exists, report that absence; source inspection can continue, but Git controls and history are not verified. Establish the actual provider, CI and deployment instead of copying platform-specific settings.

## Inspect, verify and resolve

1. Read the actual implementation/configuration and acceptance contract; inspect affected callers, alternate writers and failure/dependency paths.
2. Trace identity, untrusted input, authorization, data ownership, persistence and external effects where relevant. Identify abuse, concurrency, partial failure, availability, accessibility and operational consequences.
3. Choose applicable checks from risk and actual tooling. Use the [quality test strategy](../../software-quality/references/test-strategy.md); avoid redundant tests or a new runner solely to match an example.
4. For high risk, perform both reasoned manual implementation review and applicable automated verification. Run relevant authorized runtime cases, inspect actual output/discovery and distinguish real engines/services from mocks/source-only evidence.
5. Record confirmed or suspected findings with stable ID, location, expected/actual behavior, realistic impact, evidence, severity rationale, remediation and owner. No finding is actionable without an identifiable risk and affected path.
6. For fixes, inspect the root-cause change, preserve/reproduce failure where safe, add/run regressions and verify allowed/denied/durable effects and adjacent patterns. A patch or new test file alone does not close a finding.
7. Apply the shared independence rules for high-risk security fixes. Record actual actors/processes and final artifacts; same-author role switching is not independent approval.
8. Assess remaining risk and evidence with [severity/escalation](severity-and-escalation.md) and [evidence requirements](evidence-requirements.md). Do not silently omit unavailable/inconclusive checks.

## Proportionate review and stopping conditions

A harmless copy edit can use narrow source/rendering checks. Authentication, authorization, financial/sensitive data, migration/destruction, upload/webhook, secret/CI permission, public API/resource control, dependency/build pipeline and production/infrastructure changes need high-risk consideration regardless of line count.

Stop a dependent action when target identity changes, authorization is absent, unexpected sensitive output appears, a check exceeds agreed bounds or known serious failure makes proceeding unsafe. Continue unaffected permitted inspection/remediation. Do not expand access, discard local changes or lower assertions to complete a checklist.

Recommend qualified independent human review when sensitivity/impact or actual organizational requirements justify it. An AI source review is not a formal audit, penetration test, human approval or claim that a system is defect-free.
