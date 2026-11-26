---
name: database-security
description: Implement and verify database least privilege, query safety, ownership/tenant policies, protected credentials and resource boundaries. Mandatory for persistence, queries, schema, roles, migrations, sensitive data, backups and database configuration.
---

# Database Security

## Purpose

Own database trust boundaries: effective privileges, safe query execution, tenant/data isolation, credentials, privileged objects and resource protections.

## When to activate

Required whenever the task involves persistence, SQL or another query language, user data, schema, credentials/roles, migrations/policies, backups or database production configuration. Scope checks to the actual change; high-risk work also needs manual review and automation.

## Scope and boundaries

[Backend-design](../../../backend-design/SKILL.md) owns authenticated identity, action/resource/field policy and API admission; database controls reinforce those decisions. [Sql-query-engineering](../sql-query-engineering/SKILL.md) owns query structure; [data-integrity](../data-integrity/SKILL.md) owns durable invariants and concurrency; [backend-deployment-operations](../../../backend-design/skills/backend-deployment-operations/SKILL.md) manages external credentials, secrets and topology.

## Workflow

1. Trace actual API/job identity through authorization, validation, pool/connection context, database role, query/function/policy and returned data/effects. Inspect actual grants/ownership/defaults where accessible.
2. Separate runtime, migration, reporting, maintenance and administrative identities. Identify minimal object/action rights, network/transport needs, secret/key source and privileged code execution paths.
3. Inspect parameter bindings and separately review dynamic identifiers/raw queries, procedures, triggers and query-generating code. Apply tenant/ownership scope to reads, writes, joins, reports, exports and jobs.
4. For engine policies, inspect the real runtime role, owner/bypass behavior, execution rights, schema/search-path resolution, security-definer context and pool/session reset. Do not copy one engine's security model to another.
5. Apply sensitive-data minimization, safe errors/logs, suitable transport/at-rest protection and bounded statements/connections/query/export cost. Coordinate API limits and actual database admission.
6. Run allowed/denied cross-user/tenant and actual-runtime-role tests, pool reuse, injection/protected-field and relevant failure cases in an isolated supported engine. Record unavailable effective-state evidence.

## Implementation rules

- Normal application connections must not be unrestricted admin/superuser accounts. Effective permissions matter, including inherited/default/object ownership and privileged routine rights.
- Parameterize untrusted values through supported driver/ORM facilities. Allowlist dynamic identifiers/operators/order choices that cannot be value-bound; an ORM does not make raw fragments safe.
- A tenant foreign key enforces relationship consistency, not authorization. RLS/equivalent, application policy and database credentials need their actual threat model and runtime evidence.
- Do not put privileged connection strings, passwords/keys, real sensitive rows or raw bound parameters in public code, client bundles, logs, metrics or reports. Use current vetted password-hashing/provider facilities if password storage is in scope.
- Verify and reset identity-bound session state under real pooling/transaction modes. A privileged migration/test account cannot demonstrate restricted runtime-role behavior.
- Fail closed when identity/tenant context is missing, invalid or left over after an error/cancellation. Test reassignment of tenant/owner fields and the effect of revocation on replicas, caches and background jobs; document an accepted delay only when the actual policy permits it.
- Require certificate and hostname verification for remote transport where applicable; encryption with an unverified peer does not establish the intended endpoint. Exercise failure without an insecure fallback in an isolated test.
- Treat non-SQL operator objects, privileged file/network facilities and executable query expressions as separate input/privilege boundaries when supported; SQL parameterization alone does not address them.
- Use engine-specific statement/connection/cost/egress restrictions as applicable. Encryption is not authorization; a query timeout alone does not cap all resource or external side effects.

## Common failure modes

- Policy reviewed as owner/superuser, search-path or definer privilege escalation, cross-tenant pool context, unrestricted exports or credentials exposed in telemetry.
- A source file or clean scan claimed to prove actual grants, transport, backups or complete security.

## Completion criteria

Relevant effective controls and safe query/data paths are inspected and exercised with the actual role/engine where available; source-only, missing-role and production-state gaps remain explicit.

## Related references

- [effective privilege and tenancy cases](../../references/database-security-checklist.md)
- [query trust boundaries](../../references/sql-review-checklist.md)
- [access matrix, abuse cases and engine branches](../../references/security-verification-playbook.md)
