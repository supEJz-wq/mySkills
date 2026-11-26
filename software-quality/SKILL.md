---
name: software-quality
description: Coordinate risk-based test strategy, cross-layer verification (contract, integration, E2E, accessibility, performance, reliability and security) and evidence-based release review across frontend, backend and database packages. Use for system quality audits, important integrated changes, CI gates or production-readiness assessments; domain implementation remains with its existing owners.
---

# Software Quality Coordination

## Purpose

Own the shared quality plan and final evidence assessment across application layers. Reuse existing domain procedures; do not create a second implementation, security policy or accessibility standard. A local evidence result never authorizes deployment or certifies security.

## When to activate

Use for requested quality audits, release/CI readiness, test strategy and changes spanning important interfaces. Every high-risk frontend, backend or database change needs both actual manual implementation review and applicable automated verification. For a small harmless edit, keep checks proportional and avoid a system-wide audit.

## Scope and boundaries

Use [evidence-and-accuracy](../evidence-and-accuracy/SKILL.md) for shared claim grounding, source checks, uncertainty and corrections. Frontend/backend/database and role evidence retain their actual boundaries; a local check cannot establish an unobserved application result. Backend/database coordinators reach this shared standard through this entry point. Load only the relevant accuracy guidance, without recursively loading every linked package.

The sibling [frontend coordinator](../frontend-design/SKILL.md), [backend coordinator](../backend-design/SKILL.md) and [database coordinator](../database-design/SKILL.md) own implementation. This package owns cross-layer coverage, gaps and combined recommendation. Keep participating packages as siblings or deliberately update links/imports. Preserve existing skill identifiers, framework choices and authorized scope.

Use [engineering-roles](../engineering-roles/SKILL.md) for senior QA, platform/security, architecture, code-review or secure Git responsibilities. Those roles contribute actual inspections/findings to this shared gate; they do not create a second approval authority. Their operational BLOCKED outcome maps to this gate's INCOMPLETE and cannot hide a known FAIL.

Use [spec-driven-development](../spec-driven-development/SKILL.md) to connect requirement/acceptance IDs, design decisions and implementation tasks to this package's actual evidence, [architecture-engineering](../architecture-engineering/SKILL.md) for pre-implementation architecture blueprints, ADRs and architecture gates, and [tdd-engineering](../tdd-engineering/SKILL.md) for test-first `Red → Green → Refactor` implementation, legacy characterization, test doubles and flaky-test remediation. Reuse the existing spec or blueprint when present. Spec/architecture readiness and task completion do not replace this post-implementation release assessment; Markdown traceability tables are not evaluator JSON.

No application, CI provider, database or deployment is supplied by these packages. Discover the actual stack and permissions. Use synthetic isolated data; do not infer permission to probe production/third parties, send messages, charge accounts, change privileges, overwrite databases or run intrusive/high-volume tests.

## Workflow

Open and read the linked `references/*.md` and `assets/*.md` files whenever the corresponding phase or condition applies; do not guess their checklists or templates from the summary alone.

1. **Discover and classify.** Inspect actual source/config/dependencies, contracts, schema/migrations, entry points/jobs, deployment, test discovery and existing results. Identify assets, trust boundaries, affected layers and consequences. Authentication, authorization, sensitive data, raw queries, migrations, uploads/webhooks, secrets, shared CI/config and resource limits are high-risk examples; a small diff does not lower their risk.
2. **Plan.** Use [test strategy](references/test-strategy.md) to map requirements/invariants to owners, test layers, actual commands/environment, expected results and evidence. Review applicability of correctness, contracts, end-to-end behavior, accessibility, performance, reliability, migration/recovery, test-data security and CI/delivery. No tooling/environment is a blocker, not a reason to declare a relevant check inapplicable.
3. **Trace the seams.** Use [cross-layer verification](references/cross-layer-verification.md) to connect UI input/session/cache, API identity/authorization/validation, persistent invariants and asynchronous effects. Include alternate writers, exports and denied effects. Cover important success, rejection, failure, retry and recovery journeys against actual contracts.
4. **Review manually.** For high risk, reuse [manual-security-review](../backend-design/skills/manual-security-review/SKILL.md) for actual implementation tracing and finding evidence, adding [database-design](../database-design/SKILL.md) manual database review for persistence. Review browser sinks and delivered controls with [frontend-security](../frontend-design/skills/frontend-security/SKILL.md). Source review is distinct from manual runtime observation and automated execution.
5. **Verify.** Run applicable existing tests/scanners/configuration checks and authorized runtime cases; inspect discovery and outcomes. Use real supported engines/services for claims about their controls. Mocks, screenshots, lint/types/build and unit tests each prove only their scope. Fix in-scope defects, rerun affected cases and obtain the separate verifier required for high-risk security fixes. Unavailable independence remains explicit.
6. **Assess once.** Use [release and CI](references/release-and-ci.md), the shared backend [release contract](../backend-design/references/security-release-gate.md) and applicable [database gate](../database-design/references/database-release-gate.md). Include applicable accessibility, performance, reliability, migration/recovery and journey outcomes. Confirmed unresolved Critical/High or ineffective required controls block an unqualified pass; authorized scoped exceptions remain conditional and cannot supply missing review/tests.
7. **Report.** Bind evidence to final code/config/dependency/schema/artifact revisions. Separate manually inspected, automatically tested, verified at runtime, not tested, not applicable and blocked. Record actual commands/results, findings/rechecks, ownership, skipped checks and limits. Material changes invalidate affected evidence. Never invent scanner results, approver authority or production readiness.

## Implementation rules

- Use one plan and one shared evidence record, with database extension when applicable. Domain checks may be referenced by multiple requirements without being executed twice merely for reporting.
- Test strategy selects the smallest useful test layer plus important integration/browser journeys; it does not require every scenario at every layer or a new runner.
- Use the same critical/high/medium/low impact scale and open/changed-unverified/fixed-verified/accepted finding states as the backend contract. Frontend visual categories are separate from severity. Treat unknown material concerns as incomplete evidence, not dismissed findings.
- Follow actual policy for retention, accessibility targets, performance budgets, recovery objectives and release authority; do not invent legal obligations or universal thresholds.
- The local [quality evaluator](scripts/evaluate-quality-gate.mjs) checks supplied record consistency. The [repository validator](scripts/validate-repository.mjs) checks package structure/links and optional current audit fingerprints. Neither tests a real application or authenticates evidence.

## Common failure modes

- Green lint/unit/build output called whole-system readiness; a mocked browser success called authorized durable persistence.
- Frontend security review omitted because server authorization exists, or server/tenant checks omitted because the UI hides a control.
- A failing accessibility/journey/recovery check hidden behind a security pass, an unrelated exception used broadly, or an old report portrayed as current verification.
- CI credentials exposed to untrusted code, destructive shared cleanup, weakened assertions or automatic retries concealing defects.

## Completion criteria

The scope has a risk-based coverage plan, actual implementation review, applicable executed evidence and an honest combined assessment: PASS WITH EVIDENCE, FAIL, INCOMPLETE or CONDITIONAL RISK ACCEPTANCE. Required high-risk manual and automated work both occurred or remain explicit gaps. Preserve implementation owners and report limitations; this instruction package itself is not a production application.
