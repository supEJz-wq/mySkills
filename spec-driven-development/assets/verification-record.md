# Feature Verification: {{feature-name}}

## Scope and provenance

{{Requested mode, spec/design revisions, actual implementation/config/schema/artifact snapshot, inspected files and test environment. Use content snapshots if Git is unavailable. Identify actual reviewers; do not invent independent approval.}}

## Acceptance coverage

| Acceptance ID | Task IDs | Actual implementation locations | Check/evidence IDs | Outcome and gap |
| --- | --- | --- | --- | --- |
| {{AC-ID}} | {{TASK-IDs}} | {{actual files/contracts or not implemented}} | {{actual checks or planned only}} | {{verified/failed/not-tested/blocked/not-applicable with reason}} |

## Executed checks

| Check ID | Method and real/simulated boundary | Actual command/tool/environment/snapshot | Expected and observed result | Counts, sanitized artifact and limits |
| --- | --- | --- | --- | --- |
| {{CHECK-ID}} | {{manual inspection / automated / runtime; actual boundary}} | {{actual invocation or not executed}} | {{expected assertion and observed outcome}} | {{discovered/executed/failed/skipped where available; no secret artifacts}} |

Keep planned checks separate from executed results. High-risk work requires actual manual implementation review and applicable automated checks. Missing tools/runtime/independent verification stays a gap. A mocked boundary cannot supply real-service enforcement evidence.

## Findings and evidence changes

{{Existing shared finding IDs, severity/rationale, current status, remediation/recheck and actual scoped acceptance if any. Link the canonical record instead of creating conflicting copies. Record edits that invalidate prior checks; preserve old results as historical.}}

## Handoff assessment

{{Delivered behavior and remaining acceptance/tasks; spec readiness distinct from implementation completion. If release assessment was requested, reference the existing quality record and its PASS WITH EVIDENCE / FAIL / INCOMPLETE / CONDITIONAL RISK ACCEPTANCE result with limits. This Markdown file is not evaluator JSON or deployment permission.}}
