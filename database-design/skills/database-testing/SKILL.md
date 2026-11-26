---
name: database-testing
description: Create and run isolated real-engine tests for schema, queries, permissions, tenant boundaries, transactions, migrations and recovery. Use for database correctness/security regressions; mocks alone cannot establish engine behavior.
---

# Database Testing

## Purpose

Own database automated verification, fixtures/isolation, meaningful assertions and evidence boundaries.

## When to activate

Use for database changes and confirmed defects. Applicable automated verification is mandatory for high-risk work alongside manual review.

## Scope and boundaries

Domain specialists define invariants and controls; the [database root](../../SKILL.md) and [backend manual-security-review](../../../backend-design/skills/manual-security-review/SKILL.md) own implementation reasoning and manual-runtime review; [backend-testing](../../../backend-design/skills/backend-testing/SKILL.md) owns wider API/service coverage and shared runner conventions, while [software-quality](../../../software-quality/SKILL.md) bridges to `tdd-engineering` for test-first `Red -> Green -> Refactor` and legacy characterization workflows.

## Workflow

1. Inspect supported engine/version/driver, migrations, configured test tools, runtime and migration roles, fixture/reset practices and authorized environment.
2. Select applicable constraint/type/query/authorization/policy/transaction/concurrency/migration/retention/restore cases from the real risk and contracts.
3. Use isolated compatible databases, synthetic tenants/records, least-privilege test roles and deterministic clocks/barriers. Bound cleanup to test-owned resources.
4. Run actual queries/migrations/policies through relevant entry points; assert denied effects and durable results, not just response status or mocked callbacks.
5. Inspect commands, failures, discovery/counts and actual engine/role/environment. Reproduce regression before fix where feasible, rerun affected cases after patch and pass evidence/gaps to the shared gate.

## Implementation rules

- Integration tests use the real supported engine when practical; a substitute engine cannot prove another engine's constraints, permissions, decimal, DDL or isolation behavior.
- Cover keys/foreign/null/uniqueness, valid/invalid relationships, bindings/injection, cross-user/tenant reads/writes/exports/jobs, atomic rollback and duplicate/concurrent processing when relevant.
- Include upgrade/data transformation/compatibility and role/policy verification, not only an empty database install.
- No destructive tests against production, shared cleanup, secrets/real personal fixtures or real external charges/messages. Missing compatible runtime is Blocked, not not-applicable.
- The supplied SQLite example/tests are a bounded teaching fixture; passing them does not validate the user's engine, RLS or application authorization.

## Common failure modes

- A zero-test run or mock suite called actual database verification; tests using owner/superuser while claiming runtime-role isolation.
- Weakening assertions, blind snapshot updates or retrying flaky race tests until green.

## Completion criteria

Required relevant cases have observed outcomes with actual engine/version/role, commands, tested boundaries and untested areas. Findings feed manual recheck and the release decision.

## Related references

- [automated and runtime cases](../../references/database-testing-guide.md)
- [evidence handoff](../../references/database-release-gate.md)
- [concrete privilege, pooling and denial experiments](../../references/security-verification-playbook.md)
