# Feature Specification: {{feature-name}}

## Context and state

- Feature ID and spec revision: {{stable identifier and current revision}}
- Requested mode and source: {{spec-only / review / plan / implementation / reconciliation; actual request or source}}
- Document state: {{draft / ready for defined implementation scope; actual review evidence if required}}
- Baseline inspected: {{actual source, contracts, tests and snapshot; distinguish unavailable material}}

Replace these placeholders with project facts before claiming readiness. Combine with other artifacts for a small change; omit irrelevant sections with a reason where consequential.

## Outcome, scope and exclusions

{{User/problem, desired observable outcome, affected users/workflows, included work and explicit exclusions.}}

## Requirements and acceptance

| Requirement ID | Source/owner | Behavior or invariant | Acceptance IDs | Priority/reason |
| --- | --- | --- | --- | --- |
| {{REQ-ID}} | {{actual source}} | {{one behavior}} | {{AC-IDs}} | {{request/risk rationale}} |

| Acceptance ID | Requirement | Actor/preconditions | Action/input | Expected outcome and prohibited effects | Planned check/boundary |
| --- | --- | --- | --- | --- | --- |
| {{AC-ID}} | {{REQ-ID}} | {{identity/state}} | {{trigger}} | {{observable success/denial/failure}} | {{review/test and actual boundary needed}} |

## Quality and compatibility constraints

{{Relevant security/privacy, accessibility, performance, reliability, contract/version and recovery constraints, each with source and measurable conditions. Distinguish proposals from agreed requirements.}}

## Assumptions and open questions

{{Link actual discovery notes when separate. Preserve confirmed answers/source, recommendation versus selected choice, explicit exclusions and user corrections. Ask only unresolved relevant questions with grounded choices; do not fabricate answers from defaults or silence.}}

| ID | Assumption or decision needed | Source/validation needed | Affected scope/tasks | Owner and safe next work |
| --- | --- | --- | --- | --- |
| {{ID}} | {{unknown, consequence}} | {{actual authority/evidence needed}} | {{dependent IDs}} | {{known owner or unknown; independent work}} |

## Linked design, tasks and change record

{{Actual artifact locations if separate; do not copy example links that do not exist in the target project.}}

| Revision | Actual source/reason | Changed IDs/scope | Decisions and evidence affected |
| --- | --- | --- | --- |
| {{revision}} | {{request/decision, no invented approval}} | {{IDs}} | {{rechecks or pending impact}} |
