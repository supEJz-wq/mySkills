---
name: api-design
description: Define backend API resources, contracts, methods, responses, versioning and bounded request semantics. Use for public or sensitive internal APIs and contract changes; authorization, validation and rate-limit mechanics have dedicated owners.
---

# API Design

## Purpose

Own explicit API contracts and predictable request/response behavior. Treat public and sensitive internal interfaces as security-sensitive even when their handlers are small.

## When to activate

Use for new/changed endpoints, batch/GraphQL/RPC interfaces, contract migrations or an exposed/deprecated API inventory.

## Scope and boundaries

[Authentication-authorization](../authentication-authorization/SKILL.md) owns access decisions; [input-validation-output-encoding](../input-validation-output-encoding/SKILL.md) owns parsers/schemas; [backend-performance](../backend-performance/SKILL.md) owns admission/rate-limit/cost policies; [backend-integrations](../backend-integrations/SKILL.md) owns outbound calls and callbacks.

## Workflow

1. Inventory actual routes/versions, routing/middleware order, protocol, clients, deployment prefix and generated contracts.
2. Specify operation purpose, caller/resource relationship, allowed methods/content types, schemas, response fields, errors, pagination/sort bounds and compatibility rules.
3. Define effects and repeat behavior: reads, safe retries, conditional updates, idempotency and concurrent requests. Do not assume an HTTP verb makes an operation safe.
4. Implement through the installed framework and migrate known consumers deliberately. Avoid parallel endpoints bypassing security middleware.
5. Exercise direct requests, unsupported methods/types, malformed/extra fields, negative access and pagination boundaries; inspect actual returned data and side effects.

## Implementation rules

- Keep server-selected sensitive fields out of writable inputs and choose public response fields explicitly.
- Bound list/batch/page sizes and query work; an input size cap alone does not bound downstream cost.
- Maintain an inventory of active, legacy, debug and administrative endpoints. Do not publish internal details or rely on undocumented routes as access control.
- Use the existing schema/versioning conventions. A generated OpenAPI file is not proof the live handler enforces it.

## Common failure modes

- Only testing through a frontend; adding a second route that skips common guards.
- A 200 response with leaked fields or an incorrect side effect treated as success.

## Completion criteria

Implemented contracts match intended consumers and actual runtime behavior; negative access and resource bounds have evidence. High-risk interfaces enter the shared review/gate.

## Related references

- [allowed/denied API cases](../../references/authorization-matrix.md)
- [safe API verification](../../references/security-testing-playbook.md)
