# Worked Example: Organization Document Access

This is a fictional planning/reconciliation example for [the SDD skill](../SKILL.md), not an implemented feature or a passing security review. Identifiers, boundaries and outcomes below illustrate the process; no commands or application tests were executed for this example.

## Request and scope

Example request: allow an authenticated organization member to download a document they are entitled to read. Existing identity/membership and private storage are assumed for the exercise and require confirmation in a real project. Bulk export, public sharing, organization switching and a new storage provider are excluded.

This request is security-sensitive because possession of a document ID must not grant access. The real application determines the membership policy and non-disclosing error contract. Unknowns: whether access can be revoked during a transfer, whether short-lived signed links are permitted, and what download-size/resource limits apply. These are decisions, not arbitrary constants supplied by SDD.

## Requirements and acceptance

| Requirement | Acceptance | Planned observable result |
| --- | --- | --- |
| REQ-001 Entitled members can download their organization's document | AC-001 Authenticated entitled member requests an available document | Response supplies the expected document bytes/metadata under the agreed contract; no other document is returned |
| REQ-002 Cross-organization and unauthorized access is denied by the server | AC-002 Organization A user requests organization B's document ID directly | Agreed non-disclosing denial; no document bytes, download credential or new externally usable access grant |
| REQ-002 | AC-003 Anonymous or no-longer-entitled user requests the same endpoint | Agreed authentication/authorization denial and no document access; policy checked at the documented enforcement time |
| REQ-003 Dependency failure is bounded and does not expose secrets | AC-004 Private storage is unavailable | Agreed bounded failure; no storage credential/internal diagnostic leak; retry behavior follows the agreed contract |

The request is the fictional source for REQ-001. REQ-002 and REQ-003 are proposed safety requirements derived from the boundary; actual policy/decision authority must be established in the real project. Their exact contracts are not yet decided, so dependent implementation is not ready.

## Design decisions

- DEC-001 (proposed, REQ-002): derive organization access from the authenticated principal and actual membership/authorization policy; a client-provided organization ID is never sufficient. Inspect the existing enforcement point and alternate download paths.
- DEC-002 (open, REQ-001/002): proxy private content versus a scoped temporary link. The choice depends on revocation policy, existing storage capabilities and operational/resource requirements. A signed URL requires explicit expiry/scope/leakage analysis and real integration verification; this example does not choose one by default.
- DEC-003 (open, REQ-003): reuse actual storage timeout/error/logging policy. No new universal timeout or retention period is invented.

## Tasks and dependencies

| Task | Coverage | Work and done condition | Dependencies/state |
| --- | --- | --- | --- |
| TASK-001 | REQ-001/002/003, AC-001/002/003/004 | Inspect actual endpoint/identity/storage/tests; resolve access policy and DEC-001/002/003 with the real decision source | Planned investigation; no implementation facts asserted |
| TASK-002 | AC-001/002/003/004 | Implement the selected bounded download flow and actual enforcement/error handling with applicable integration tests and manual source review | Blocked by TASK-001 and unresolved decisions |
| TASK-003 | AC-001/002/003/004 | Connect the existing UI states; verify the complete allowed journey, direct unauthorized requests and storage failure against the real isolated test boundary | Depends on TASK-002; planned |

## Evidence and change example

Suppose a later implementation has unit tests using a mocked storage client. Record them only if actually executed and identify their snapshot/counts/results. They may support local decision/error branches; they do not establish private object access, signed-link scope or real end-to-end denial. AC-002 remains incomplete without evidence for the actual access boundary and relevant side effects. A hidden UI control is not server denial evidence.

If product policy later changes to immediate access revocation, record the actual source and spec revision, revisit DEC-002, update affected tasks, and invalidate affected link-lifetime/revocation evidence. Do not silently retain an old expiry-based implementation while marking the new acceptance condition verified.

## Honest handoff

This example's plan is draft: material contracts/policy are open, all implementation tasks are unexecuted and all acceptance conditions are not-tested. No code, real application tests, independent security review or release approval exists. In real work, continue independent discovery while keeping dependent implementation blocked. A detailed table does not improve that status by itself.
