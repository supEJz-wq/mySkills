---
name: error-handling-logging
description: Implement backend error boundaries, safe operational/security logs and actionable diagnostics without secret or sensitive-data leakage. Use for error responses, audit trails, observability and failure handling changes.
---

# Error Handling and Logging

## Purpose

Own predictable failure output and useful redacted operational/security evidence.

## When to activate

Use for error handling, audit logging, tracing, middleware failures, security events or changes affecting logs/telemetry.

## Scope and boundaries

Domain owners define safe failure behavior; [backend-deployment-operations](../backend-deployment-operations/SKILL.md) owns secrets, credentials and delivered sinks/access/retention; [backup-recovery](../../../database-design/skills/backup-recovery/SKILL.md) owns broader data lifecycle.

## Workflow

1. Trace expected and unexpected failures across request/job/provider/data boundaries, including cleanup/rollback and logging dependencies.
2. Define public error semantics, retryable versus final failure, correlation IDs and operator detail through the existing project conventions.
3. Select security/audit events and allowlisted fields with identity/resource/outcome context needed for investigation; redact credentials and sensitive payloads.
4. Prevent untrusted strings/headers from forging log structure or correlation trust. Restrict log access/retention and avoid logging entire requests by default.
5. Drive representative validation/auth/provider/database/security-dependency failures; inspect client output, side effects and actual logs for actionable detail and leakage.

## Implementation rules

- Public responses should not expose stack traces, query bodies, internal hosts or credentials; protected operator logs still need data minimization.
- Do not turn caught errors into empty success results or swallow authorization/transaction failures.
- Telemetry/limiter/audit-store outage behavior must be explicit for the relevant operation. Avoid unbounded logging/retry loops and reflect required audit guarantees.
- Use redacted synthetic examples; never copy live personal records, tokens or exploitable details into reports unnecessarily.

## Common failure modes

- A helpful stack trace returned publicly, log injection, missing audit events for denied administrative actions or sensitive data embedded in URLs.
- A scanner pass claimed without inspecting runtime logs or effective deployment settings.

## Completion criteria

Failure output and operational events meet the actual policy, sensitive fields are controlled, and exercised error/log paths and unavailable sinks are documented.

## Related references

- [failure/configuration/logging checks](../../references/operations-recovery.md)
