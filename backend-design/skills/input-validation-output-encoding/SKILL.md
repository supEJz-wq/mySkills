---
name: input-validation-output-encoding
description: Enforce backend request schemas, safe parsing, field allowlists, context-specific output and injection boundaries. Use for untrusted input, serializers or parsers; schemas do not replace authorization or business invariants.
---

# Input Validation and Output Encoding

## Purpose

Own untrusted-input parsing/validation and context-safe serialization/output boundaries.

## When to activate

Use for request/query/path/header/body changes, uploads/import metadata, third-party data, command/template/query sinks or response/log encoding.

## Scope and boundaries

[Authentication-authorization](../authentication-authorization/SKILL.md) decides who may change which resource/field. [Database-design](../../../database-design/SKILL.md) owns query/transaction mechanics; [backend-integrations](../backend-integrations/SKILL.md) owns outbound URL/request policy; [file-upload-security](../file-upload-security/SKILL.md) owns binary/archive handling.

## Workflow

1. Trace input sources through parsers/normalization, schemas, models, queries/commands/templates and output serializers.
2. Define actual types, nullability, required/optional fields, bounds, normalization and unknown-field policy from the real contract. Protect server-owned fields from mass assignment.
3. Validate at trusted boundaries using installed schema facilities, then enforce domain invariants at their owner. Bound parser/decompression depth and size where used.
4. Use parameterized database APIs, structured process invocation and supported context-specific serializers; ordinary text validation is not universal HTML/URL/shell safety.
5. Exercise invalid/missing/extra/oversized/ambiguous values and controlled failure output; inspect persistent effects and secrets in errors/logs.

## Implementation rules

- Allowlist writable fields rather than spreading a raw request into a model; reject or ignore extras deliberately and consistently.
- Canonicalize only as the real domain/protocol requires; check after normalization without silently changing identity or trusting duplicate/ambiguous parameters.
- Avoid regex-based sanitizers, unsafe deserialization and dynamic evaluation. Parameterize values and allowlist dynamic identifiers/sort fields according to the actual database API.
- Choose response fields explicitly, handle malformed stored/provider data, and do not reveal stack traces, internal query details or credentials.

## Common failure modes

- A strict TypeScript type treated as runtime validation.
- A validated request still overwriting ownership/roles or reaching an unsafe sink.
- Overly strict invented policies excluding legitimate locales/identifiers.

## Completion criteria

Relevant untrusted inputs reach explicit bounded schemas and safe sinks/outputs; protected-field and malformed-data cases have observed checks, with unsupported formats or missing runtime stated.

## Related references

- [negative input and output tests](../../references/security-testing-playbook.md)
- [query and update boundaries](../../references/data-integrity-patterns.md)
