---
name: backend-design
description: Coordinate backend architecture, implementation and security verification in the existing stack. Use for REST/GraphQL/RPC APIs, authentication, authorization, RBAC/ABAC, JWT/sessions, input validation, output encoding, business logic and idempotency, outbound integrations, webhooks, SSRF, file uploads, caching, queues/background jobs, error handling, structured logging, rate limiting, performance, deployment/CI/secrets, backend testing and manual threat modeling or abuse review; database work routes to database-design and high-risk changes require manual review, automated/runtime checks and an evidence-based release assessment.
---

# Backend Design and Security

## Purpose

Coordinate maintainable backend work with explicit trust boundaries and evidence proportional to risk. This root owns discovery, specialist selection and the shared high-risk review/gate handoff: every specialist defers manual abuse review to [manual-security-review](skills/manual-security-review/SKILL.md) and release readiness to [software-quality](../software-quality/SKILL.md) using the [release evidence contract](references/security-release-gate.md).

## When to activate

Use for backend creation, changes, bug fixes and reviews. Inspect the existing repository before choosing a framework, architecture or test tool. A small change can still be high risk; a harmless documentation edit does not require an application-wide audit.

## Scope and boundaries

Claim grounding and truthful execution reporting follow the shared accuracy standard linked from [software-quality](../software-quality/SKILL.md). Database modeling, persistence, migrations, backup/restore and retention belong to [database-design](../database-design/SKILL.md). Diff/implementation quality and anti-slop review belong to [senior-code-reviewer](../engineering-roles/skills/senior-code-reviewer/SKILL.md). Load only relevant specialists and reference sections, not the complete package.

This package provides instructions and local evidence/documentation helpers. It is not an application server, vulnerability scanner, certification or deployment authorization. Do not infer permission to probe production/third-party targets, send real messages, charge accounts, change privileges or perform destructive/high-volume/DoS tests. Use safe synthetic fixtures and authorized sandboxes.

## Workflow

**Discover → Classify → Model → Implement → Review → Verify → Assess → Report.** Use only stages relevant to the change, keeping high-risk requirements intact.

1. **Discover.** Read the brief, repository instructions and relevant local changes. Inspect entry points/routes/jobs, middleware, services, schemas/migrations, configuration, dependencies/lockfiles, tests and deployment boundaries. Preserve conventions and unrelated work.
2. **Classify.** Record affected assets, caller/tenant identities, side effects and risk reasoning. High risk includes authentication/session/MFA/recovery; resource/field/admin/tenant authorization; public or sensitive internal APIs; sensitive/financial records; transactions, queries, migrations/destructive operations; file processing; webhooks/URL fetching; secrets/crypto/config; resource limits; private caches/jobs; deployment privileges or security middleware. Diff size and a clean scanner do not reduce risk.
3. **Model.** For relevant boundaries, trace request/job/data flows and write concrete abuse cases with expected invariants using [manual-security-review](skills/manual-security-review/SKILL.md).
4. **Implement.** Select domain owners below (or [database-design](../database-design/SKILL.md) for persistence) and make the smallest justified change using supported primitives, explicit validation/access boundaries and bounded work.
5. **Review.** For every high-risk change invoke [manual-security-review](skills/manual-security-review/SKILL.md) to inspect the actual implementation and adjacent/shared paths.
6. **Verify.** Run applicable authorized manual-runtime cases and automated functional/security checks via [backend-testing](skills/backend-testing/SKILL.md), covering allowed and denied effects. Fix in-scope issues, inspect the diff, retest and seek independent verification when required for high-risk security fixes.
7. **Assess and Report.** Apply the [release evidence contract](references/security-release-gate.md) and [software-quality](../software-quality/SKILL.md) using the shared four-status assessment. Unresolved confirmed Critical/High findings or missing mandatory evidence block an unqualified pass; missing runtime/independence stays explicit.

## Specialist routing

Because many AI hosts auto-discover only root `SKILL.md` files, open and read each matching linked specialist `SKILL.md` file below (and any relevant `references/*.md` files it links) before designing, implementing, or reviewing. Do not rely on the one-line table summary alone, and do not load unrelated specialists.

| Trigger | Owner |
| --- | --- |
| Endpoints/contracts/versioning/pagination | [api-design](skills/api-design/SKILL.md) |
| Identity lifecycle and action/resource/tenant/field permissions | [authentication-authorization](skills/authentication-authorization/SKILL.md) |
| Schemas, parsing, mass assignment and output contexts | [input-validation-output-encoding](skills/input-validation-output-encoding/SKILL.md) |
| Domain state/financial invariants and API-level idempotency | [business-logic-validation](skills/business-logic-validation/SKILL.md) |
| Outbound services/URLs, webhooks, replay and provider failures | [backend-integrations](skills/backend-integrations/SKILL.md) |
| File admission/processing/storage/download authorization | [file-upload-security](skills/file-upload-security/SKILL.md) |
| Private cache correctness, queues/workers/retries | [caching-background-jobs](skills/caching-background-jobs/SKILL.md) |
| Safe errors, redacted logs and operational/audit events | [error-handling-logging](skills/error-handling-logging/SKILL.md) |
| Rate/admission limits, identity keys, latency and bounded concurrency | [backend-performance](skills/backend-performance/SKILL.md) |
| Delivered runtime controls, secrets/config lifecycle, privileges and rollout | [backend-deployment-operations](skills/backend-deployment-operations/SKILL.md) |
| Functional, concurrency and negative security test execution/scan triage | [backend-testing](skills/backend-testing/SKILL.md) |
| Risk classification, threat modeling, manual abuse review and fix checks | [manual-security-review](skills/manual-security-review/SKILL.md) |
| Persistence, queries, schema, transactions, migrations, backup and retention | [database-design](../database-design/SKILL.md) |
| Implementation credibility, anti-slop and diff/PR review | [senior-code-reviewer](../engineering-roles/skills/senior-code-reviewer/SKILL.md) |
| Cross-layer verification and combined release assessment | [software-quality](../software-quality/SKILL.md) |

## Implementation rules

- Extend the installed language/framework/database/provider and test setup; verify version-sensitive APIs in current primary documentation. [Primary sources](references/primary-sources.md) are optional domain references, not a universal compliance checklist.
- Ownership overlaps are deliberate handoffs: API defines the contract, auth enforces caller/resource access, validation constrains input/output, database/business logic enforce persistent invariants, and tests verify their effects. Read only those relevant to the change.
- Keep source review, manual runtime, automated results and deployment evidence distinct. Missing tools or a backend environment never become a passed test; mock evidence never proves durable real-service behavior.
- Security acceptance is bound to the reviewed code/config/dependency snapshot. New relevant edits invalidate affected evidence and require rechecking.

## Common failure modes

- Loading all specialists for a minor edit or skipping high-risk review because a diff is short.
- Treating frontend guards, CORS, UUIDs, tests or a scanner score as complete authorization/security.
- Calling a fix resolved on code change alone, self-approving residual risk or presenting a generated review as formal certification.

## Completion criteria

Requested behavior is implemented or gaps are explicit. High-risk work has manual review, applicable runtime/automated evidence, remediation verification and a documented assessment under the [release evidence contract](references/security-release-gate.md). Optional [evidence checking](scripts/evaluate-release-gate.mjs) catches inconsistent records; it does not validate artifact truth, recognize every high-risk change or replace protected human/CI controls.

For integrated changes or whole-application readiness, use [software-quality](../software-quality/SKILL.md) to add relevant frontend/accessibility, contract, end-to-end, performance/reliability, CI and database evidence to the same record.
