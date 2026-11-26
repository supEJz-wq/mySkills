---
name: authentication-authorization
description: Implement and verify backend identity, sessions/tokens/MFA/recovery, action/resource authorization and tenant isolation. Use for protected operations or identity-policy changes; frontend guards and IDs do not enforce access.
---

# Authentication and Authorization

## Purpose

Own trusted caller identity, session lifecycle and server-enforced action/resource/field/tenant access.

## When to activate

Use for login/logout, session/token/MFA/recovery, protected reads/writes/downloads, roles/admin actions, account/tenant switches or shared auth middleware.

## Scope and boundaries

[Manual-security-review](../manual-security-review/SKILL.md) owns risk/threat review; [database-design](../../../database-design/SKILL.md) and [business-logic-validation](../business-logic-validation/SKILL.md) preserve transactional invariants; [backend-integrations](../backend-integrations/SKILL.md) handles service identities/callback signatures; [error-handling-logging](../error-handling-logging/SKILL.md) records safe audit events.

## Workflow

1. Trace credential verification and middleware through every relevant route/job/service to the actual protected data/effect. Inspect alternate and fallback paths.
2. Map identity, actor role, action, object ownership, tenant membership, protected fields and policy state. Enforce decisions on the trusted server boundary, scoped to the actual object and action.
3. Implement session issuance/rotation/expiry/revocation, sign-out/account-switch behavior and privilege-change handling through supported framework/provider primitives.
4. For tokens verify the intended issuer/audience/algorithm/key/time/use according to the real protocol; decoded claims alone are not authenticity. Bind one-time recovery/MFA challenges to purpose, account, expiry and consumption rules.
5. Check unauthenticated/invalid/expired identity, own/other-user/cross-tenant, ordinary/admin, revoked permissions and asynchronous handoffs; assert denied effects never reach persistence.

## Implementation rules

- Deny by default, authorize each sensitive access and choose fields explicitly. UUIDs, cached UI roles, ownership supplied by the request and internal-network location are not authority.
- Use maintained password-hash and cryptographic/session libraries with current project/provider requirements; do not hand-roll crypto or prescribe one token/session architecture to every app.
- Cookie-authenticated changes need suitable CSRF defenses and cookie scope/security; CORS is not authorization or CSRF protection.
- Recheck policy at delayed/privileged execution when revocation or state changes matter; do not trust serialized client/job role flags indefinitely.
- Recovery/MFA enrollment, reset, email change and fallback channels must not bypass the assurance of the primary login. Avoid account enumeration and replay.

## Common failure modes

- Filtering data after an unrestricted fetch that already leaks existence/content.
- Authorizing a route but not a related export, nested resource, batch item or worker operation.
- Tests that assert 403 but miss unauthorized writes, logs or cached results.

## Completion criteria

Identity and resource/tenant/field decisions are traced to actual enforcement, allowed and denied cases have relevant source/runtime/automated evidence, and lifecycle/revocation gaps are explicit.

## Related references

- [identity/resource test matrix](../../references/authorization-matrix.md)
- [authentication/session sources](../../references/primary-sources.md)
