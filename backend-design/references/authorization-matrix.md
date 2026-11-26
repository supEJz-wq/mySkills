# Authorization Matrix Examples

Reference for [authentication-authorization](../skills/authentication-authorization/SKILL.md). Use actual policy, not the sample's role names or status codes.

## Example resource contract

A synthetic document service permits tenant members to read allowed documents, document owners to edit approved fields and designated tenant administrators to administer only their own tenant. This is an example for test design, not a business policy to copy.

| Actor/context | Operation | Expected invariant |
| --- | --- | --- |
| No/invalid/expired credential | Read/write/export | Protected content and side effects absent |
| Allowed user, own resource | Read/approved edit | Correct data/effect, no extra protected fields |
| Same tenant, different owner | Edit restricted object | Denied unless the actual role/relationship permits it |
| Other tenant, equivalent role | Detail/list/export/download | No cross-tenant access, metadata or effect |
| Ordinary member | Admin operation | No vertical privilege escalation |
| Administrator in tenant A | Tenant B operation | Admin status does not imply global tenancy |
| Valid user, tampered role/owner/tenant field | Update | Protected values remain server-authoritative |
| Permission revoked after queueing | Delayed job | Current/explicit durable-job authority enforced as the contract requires |
| Account/tenant switch | Cached result | No stale private data from the prior context |

For each operation bind the authorization to the queried object and effect. Verify all nested/batch item relationships, including count/exists/metadata leaks where meaningful. When denied behavior uses 404 to reduce enumeration, still inspect that no protected work occurred.

## Enforcement map

Trace each route/job/service entry point to its real policy call, identity source, resource lookup, tenant/ownership condition, allowed fields and downstream side effect. Do not authorize solely at the frontend or one controller if workers/direct service callers reach the same action.

Cache keys and storage rules must reflect the actual tenant/actor/permission context. An opaque key or globally unique object ID does not provide authorization. Verify expired/revoked sessions and fallback/error paths rather than only successful tokens.

## Evidence boundary

Record actual code inspected, route/test performed, expected and observed data/effects, snapshot, environment and gaps. A mocked authentication result verifies only the exercised policy path; identity-provider validation and real backend permission enforcement need their own evidence. Use [manual review](../skills/manual-security-review/SKILL.md) and the shared [release gate](security-release-gate.md).
