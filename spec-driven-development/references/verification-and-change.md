# Verification, Change and Handoff

Use with [the SDD skill](../SKILL.md) to review a spec, reconcile implementation or finish authorized feature work.

## Trace intent to observed results

For every in-scope acceptance condition, identify current implementation locations, relevant task/decision IDs and actual evidence or a gap. Inspect the code and related consumers; a link to a file or passing test name alone does not show the asserted behavior. Trace material code/config/schema changes back to requirements or a justified supporting change as well.

Evidence records identify the spec revision, source/config/schema/artifact snapshot, check method, real versus simulated boundary, environment, expected and observed result, actual command/tool, discovered/executed/skipped counts when available, and a sanitized artifact. Without Git, use a dated file/content snapshot; never fabricate a commit ID. Automation is planned until actually executed. A document review or mocked service cannot establish real engine enforcement, browser behavior or durable side effects.

Use the existing [quality evidence and release contract](../../software-quality/references/release-and-ci.md) for a combined assessment and [engineering evidence rules](../../engineering-roles/references/evidence-requirements.md) for specialist reviews. Reuse checks rather than running them twice for two tables. The [verification template](../assets/verification-record.md) is a human-readable traceability view, not a new machine-readable gate schema.

## Preserve distinct statuses

Acceptance outcomes can be verified, failed, not-tested, blocked or not-applicable. A not-applicable condition needs a justified actual scope decision, source/reviewer and impact; it cannot conceal an unmet in-scope requirement. A requirement removed by a genuine scope change is retired/deferred with history, not a passing test.

Keep document readiness, task execution and release recommendation separate. A reviewed spec may be ready for a defined implementation slice while the feature remains unimplemented. A passed unit check may coexist with blocked end-to-end verification. High-risk work needs manual implementation review and applicable automated checks; unavailable tooling or independent verification stays visible. Known unaccepted serious findings retain FAIL precedence under the shared rules.

## Control drift without freezing learning

When intent, contracts or implementation change, record what changed, why, the actual decision source, affected requirement/acceptance/decision/task IDs and evidence invalidated. Preserve stable IDs; mark replacements and dependencies. A typo correction need not invalidate unrelated runtime evidence, while a changed authorization rule, dependency, query or migration requires affected rechecks.

Review drift in both directions: intended behavior missing in code, and implemented behavior absent from authorized scope. A discovered existing behavior may be a defect, legacy obligation or deliberate requirement; label it unknown until supported. Never silently update the spec to ratify a defect, broaden an exception or weaken the expected outcome to match actual results.

## Handoff

State the requested mode, delivered behavior/artifacts, current spec and implementation snapshots, satisfied and remaining acceptance conditions, findings, actual checks and limits. Identify next dependent decisions/actions and actual owner where known. If a release assessment was requested, use PASS WITH EVIDENCE, FAIL, INCOMPLETE or CONDITIONAL RISK ACCEPTANCE from the shared contract; role BLOCKED maps to INCOMPLETE. A document status or helper result cannot authorize deployment.

Keep secrets and personal data out of published specs/evidence. Do not invent approvals, runtime observations, independent reviewers or production results. A report may be complete as a report while the feature is honestly incomplete.
