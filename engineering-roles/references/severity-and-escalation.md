# Severity, Escalation and Review Outcomes

Use the canonical severity, finding-state, exception and four-status definitions in [quality release rules](../../software-quality/references/release-and-ci.md) and the [backend record contract](../../backend-design/references/security-release-gate.md). This reference defines role-outcome mapping and escalation; it does not create a weaker exception policy.

## Findings and priority

Classify findings (`critical`, `high`, `medium`, `low`) by demonstrated impact, attacker/user capability, exposure, affected scope and realistic likelihood. Critical/High confirmed findings or lower-severity failed required controls block readiness unless covered by a valid scoped exception. Priority/urgency and frontend visual categories (S1–S4) are distinct from functional impact severity.

## Five role outcomes without weakening the release gate

| Role outcome | Meaning | Shared release disposition |
| --- | --- | --- |
| PASS WITH EVIDENCE | Required applicable review/verification completed on the stated scope with no unresolved blocker | PASS WITH EVIDENCE |
| FAIL | Known unaccepted confirmed serious finding or ineffective required control remains | FAIL |
| INCOMPLETE | Required coverage, provenance, verification or independence is missing/stale/inconclusive | INCOMPLETE |
| BLOCKED | A required current check cannot execute because a tool, environment, access or dependency is unavailable; list all other gaps too | INCOMPLETE; never a release pass |
| CONDITIONAL RISK ACCEPTANCE | Required evidence is complete and specific residual findings have actual authorized scoped documented exceptions | CONDITIONAL RISK ACCEPTANCE; nonzero |

FAIL takes precedence over BLOCKED/INCOMPLETE. Missing mandatory review/execution takes precedence over conditional acceptance. Invalid input is rejected separately.

## Escalation and credentials

For a confirmed serious issue, notify the actual accountable owner with sanitized evidence, affected scope, plausible consequences and immediate safe options. Do not send external messages, disable access, revoke production credentials or change release settings without actual authorization.

On exposed credentials, treat removal from the latest source as insufficient containment: recommend authorized revocation/rotation and assess history, artifacts, logs and consumers. Never print the secret or claim history rewriting revokes it. Follow [secure Git](secure-git-checklist.md) and [backend-deployment-operations](../../backend-design/skills/backend-deployment-operations/SKILL.md).
