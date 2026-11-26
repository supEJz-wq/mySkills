# Security Release Evidence and Decision

Supporting contract for [backend-design](../SKILL.md) and [software-quality](../../software-quality/SKILL.md). The canonical four-status assessment, check results, severity/finding states and exception precedence live in [release-and-ci](../../software-quality/references/release-and-ci.md); this file defines backend report fields, required high-risk evidence domains and the optional local evaluator's data format.

## Human-readable report

1. **Review scope:** actual features/routes/jobs and files inspected; code/config/dependency snapshot; risk and rationale; test environment and authorization bounds.
2. **Manual findings:** stable ID, severity and rationale, affected location, vulnerable behavior/realistic impact, source/runtime evidence, remediation, actual change, verification and independence.
3. **Automated checks:** tool/version if known, exact command/test, target scope, observed outcome, discovery/counts where available, artifacts and failure/tool limitations.
4. **Coverage and limitations:** explicitly separate manually inspected, manually tested at runtime, automatically tested, not tested and not applicable. Blocked tools/environment are identified within gaps.
5. **Final assessment:** PASS WITH EVIDENCE, FAIL, INCOMPLETE or CONDITIONAL RISK ACCEPTANCE per [release-and-ci](../../software-quality/references/release-and-ci.md), with reason, open work and residual risk. State who has release authority separately.

Keep the report proportional but complete for important boundaries. Do not print secret values or real personal test data.

## Status dimensions and independence

Check results (`passed`, `failed`, `not-tested`, `blocked`, `not-applicable`), severity (`critical`/`high`/`medium`/`low`), and finding states (`open`, `changed-unverified`, `fixed-verified`, `accepted`) follow [release-and-ci](../../software-quality/references/release-and-ci.md). Methods are `manual-inspection`, `manual-runtime` and `automated` (a scan is automated; a human/AI reading output is not an independent runtime test). Independent verification requires a real separate reviewer/process inspecting the final fix with artifact evidence; same-author rechecks are useful but are not independent approval. Critical/High confirmed findings or demonstrably ineffective required controls are blocking; lower-impact open findings require explicit nonblocking rationale.

## Required high-risk evidence domains

The record must address all of these, with actual method and applicability:

- `manual-review`: actual implementation inspection, mandatory passed manual-inspection.
- `authorization-data`: identity/action/resource/field/tenant access review.
- `input-output-database`: parsing, sinks, responses, persistent invariants/concurrency.
- `rate-resources`: route/key/window/distributed/outage/cost review.
- `secrets-configuration`: secrets, configuration loading/defaults and effective-boundary review.
- `manual-runtime`: relevant safe runtime security cases; no environment is a blocker, not not-applicable.
- `automated-security`: applicable security/regression automation, mandatory passed automated evidence. Lint alone does not verify denied access or a business invariant.

The middle four require source-inspection coverage or specific not-applicable rationale. A genuinely non-runtime change may justify not-applicable manual-runtime; lack of access, tools, credentials or time does not. Reviewers must challenge semantic applicability; a JSON field cannot prove it. Required domain coverage does not mean every possible audit in each domain applies.

## Optional machine-readable record

Run `node scripts/evaluate-release-gate.mjs <record.json>` from the package folder. The helper uses only Node built-ins, reads at most 1 MiB and makes no network calls or system mutations. It prints a provisional assessment and structural issues, without echoing input evidence text. The script does not run backend tests.

Top-level object, schema version 1:

| Field | Required content |
| --- | --- |
| `schemaVersion` | Integer 1 |
| `scope` | `revision` nonempty snapshot identifier; `highRisk` boolean; `reason` nonempty; `files` nonempty array of actually reviewed paths; `routes` array, possibly empty for jobs/config |
| `environment` | `name` nonempty; `kind` local/test/staging/production; `authorized` boolean. Actual permitted production actions still need explicit external authorization |
| `checks` | Array of unique check objects described below |
| `findings` | Array of unique finding objects, empty only when none identified |
| `acceptances` | Array of scoped authorized exception records, empty when none |

A **check** has `id`, `domain`, `method`, `result`, `revision`, `expected`, `observed`, `artifact`, `required` boolean and `files` array. All text fields must be nonempty; high-risk domain records must set `required=true`. Failed checks have a nonempty `findingIds` array linking to actual findings, whose `evidenceIds` must include this check; other checks may omit it. A not-applicable check also has `reason` and `reviewer`; completed manual-inspection/manual-runtime checks have `reviewer`; completed automated checks have `command`. Actual executed test counts, if supplied as `testCount`, must be positive integers for a pass. A known zero-discovery run cannot be called a behavioral pass by omitting that field.

For a blocked/not-tested check, `observed` states the actual limitation and `artifact` can state `not-produced: <reason>` rather than inventing a result file. An unavailable artifact for a purported completed check remains an external verification gap; do not treat a nonempty string as artifact authenticity.

Retain a genuine original pre-fix run as `historical=true`, `required=false` with its actual different `revision`. Historical checks can support a finding's original `evidenceIds`, but never current domain coverage, accepted current failures or `verificationIds` proving a fix. Do not relabel an unresolved current failure historical: a superseding implementation snapshot and current verification must actually exist. The helper rejects a historical flag on the current revision and reports historical/current counts separately.

A **finding** has `id`, `severity`, `status`, `confirmed` boolean, `blocksRelease` boolean, `impact`, `location` and nonempty `evidenceIds`. A confirmed Critical/High is blocking regardless of `blocksRelease`. An open confirmed Medium/Low finding with `blocksRelease=false` also needs `nonBlockingReason` explaining the actual impact/acceptance criteria; a low label alone is insufficient. A required failed check is also blocking unless its linked confirmed findings all have valid scoped acceptances. Suspected material concerns cannot be dismissed by setting `confirmed=false`; the helper returns INCOMPLETE for unresolved suspected findings.

For `fixed-verified`, include nonempty `verificationIds` pointing to passed evidence on the current snapshot. At least one verification must be runtime or automated; source inspection alone does not prove a runtime fix. For high-risk fixes include `fixAuthor`, `verifiedBy` (different actual actor) and `independentEvidence` artifact. At least one referenced verification check must identify that actor as its `reviewer`, including an automated check's executor when used for that purpose. Use stable externally established actor IDs, not aliases chosen to disguise the same actor. A checker can compare IDs, not authenticate them. Verification evidence cannot be a not-applicable record.

An **acceptance** has `id`, `revision`, nonempty `findingIds`, `approvedBy`, `approvedByType="human"`, `authorityRecord`, `decisionRecord`, `reason`, `consequences`, `compensatingControls` nonempty array, and a UTC ISO timestamp `expiresAt` in the future. The helper never treats `approvedBy` alone as an approval; the actual authority/decision artifacts must be validated externally. Only confirmed findings marked `accepted` can be conditionally accepted. An acceptance cannot waive missing mandatory review, stale evidence, unauthorized testing or unrelated failed checks. Do not invent organizational approval or treat an agent-generated file as a trusted attestation.

## Evaluator behavior and limitations

| Exit | Meaning |
| --- | --- |
| 0 | Provisional PASS WITH EVIDENCE from structurally complete supplied records |
| 1 | FAIL due to an unaccepted demonstrated blocker |
| 2 | INCOMPLETE due to missing/stale/unverified required evidence |
| 3 | CONDITIONAL RISK ACCEPTANCE; intentionally nonzero |
| 64 | Invalid input/schema or invocation |

The evaluator treats unknown check results/severities/statuses and duplicate/unresolved IDs as invalid or incomplete, never success. FAIL takes precedence over missing unrelated evidence; missing mandatory evidence takes precedence over a conditional recommendation. A valid acceptance covers only the explicitly linked accepted findings, not a broadly matching ID.

The helper cannot recognize an omitted vulnerability, independently classify real risk, authenticate approvers, inspect artifact truth, certify a reviewer, verify all negative assertions, or prevent someone editing both the report and local script. Protect actual CI/release configuration, approver identities, artifacts and decisions through the organization's existing trusted process. A structural pass must never be advertised as proof of security, a certification or permission to deploy.
