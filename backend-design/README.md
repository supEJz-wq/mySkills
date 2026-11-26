# Backend Design and Security

A backend skill package for building, improving and reviewing real services with explicit security boundaries. The root selects from 12 focused specialists and routes persistence/backup/retention to [database-design](../database-design/SKILL.md), diff/anti-slop code review to [senior-code-reviewer](../engineering-roles/skills/senior-code-reviewer/SKILL.md), and release readiness to [software-quality](../software-quality/SKILL.md).

See [repository validation](../software-quality/README.md) for checks covering all packages and current audit fingerprints.

## Package tree

```text
backend-design/
├── README.md
├── SKILL.md
├── skills/
│   ├── api-design/SKILL.md
│   ├── authentication-authorization/SKILL.md
│   ├── backend-deployment-operations/SKILL.md
│   ├── backend-integrations/SKILL.md
│   ├── backend-performance/SKILL.md
│   ├── backend-testing/SKILL.md
│   ├── business-logic-validation/SKILL.md
│   ├── caching-background-jobs/SKILL.md
│   ├── error-handling-logging/SKILL.md
│   ├── file-upload-security/SKILL.md
│   ├── input-validation-output-encoding/SKILL.md
│   └── manual-security-review/SKILL.md
├── references/
│   ├── authorization-matrix.md
│   ├── data-integrity-patterns.md
│   ├── integration-upload-boundaries.md
│   ├── manual-security-review-checklist.md
│   ├── operations-recovery.md
│   ├── primary-sources.md
│   ├── rate-limit-verification.md
│   ├── security-release-gate.md
│   └── security-testing-playbook.md
└── scripts/
    ├── evaluate-release-gate.mjs
    ├── evaluate-release-gate.test.mjs
    ├── validate-package.mjs
    └── validate-package.test.mjs
```

## Responsibilities

The [root SKILL.md](SKILL.md) owns discovery, risk-aware routing and shared high-risk handoff coordination. Every specialist has purpose, activation, boundaries, workflow/rules, failure modes and completion criteria.

| Specialist | Owns |
| --- | --- |
| [api-design](skills/api-design/SKILL.md) | Explicit API contracts, methods, responses, versioning and bounded request semantics. |
| [authentication-authorization](skills/authentication-authorization/SKILL.md) | Trusted caller identity, session/token/MFA/recovery lifecycle and server-enforced action/resource/field/tenant access. |
| [input-validation-output-encoding](skills/input-validation-output-encoding/SKILL.md) | Untrusted-input parsing/validation, field allowlists and context-safe serialization/output boundaries. |
| [business-logic-validation](skills/business-logic-validation/SKILL.md) | Application domain invariants, protected state transitions, pricing/entitlement rules and API-level idempotency/reconciliation. |
| [backend-integrations](skills/backend-integrations/SKILL.md) | External-service contracts, credential use, outbound destination policy, callback authenticity, retry/replay and reconciliation. |
| [file-upload-security](skills/file-upload-security/SKILL.md) | File admission, processing isolation, storage access and authorized download/export behavior. |
| [caching-background-jobs](skills/caching-background-jobs/SKILL.md) | Cache ownership/invalidation and durable background job execution across identities, retries and worker handoffs. |
| [error-handling-logging](skills/error-handling-logging/SKILL.md) | Predictable failure output, safe operational/security logs and diagnostics without secret leakage. |
| [backend-performance](skills/backend-performance/SKILL.md) | Rate/admission limiting, identity keys, distributed counters, latency/cost measurement and bounded resource execution. |
| [backend-deployment-operations](skills/backend-deployment-operations/SKILL.md) | Delivered runtime configuration, secrets/key lifecycle, validated defaults, least-privilege deployment and rollout/recovery. |
| [backend-testing](skills/backend-testing/SKILL.md) | Functional, concurrency and negative security test design/execution, fixtures/isolation and applicable scanner triage. |
| [manual-security-review](skills/manual-security-review/SKILL.md) | Risk classification, change-specific threat modeling, actual implementation tracing, manual abuse cases and independent fix verification. |

## Use the package

Make the complete folder readable to the AI and explicitly point it to the root SKILL.md when using this local copy. The root then opens only relevant domain skills and references. Host-specific installation/discovery has not been tested, and this work does not install or activate the package automatically.

**Discover → Classify → Model → Implement → Review → Verify → Assess → Report.**

- A new service establishes its actual audience/operations, data/tenant boundaries, integration effects, stack and deployment constraints before choosing architecture.
- An existing service preserves repository conventions and extends the smallest relevant boundary. A small auth/policy/migration change still receives high-risk review.
- Security-sensitive changes combine the applicable domain owner, [manual-security-review](skills/manual-security-review/SKILL.md), actual tests via [backend-testing](skills/backend-testing/SKILL.md) and the shared release assessment in [software-quality](../software-quality/SKILL.md).

## High-risk release requirements

Manual review reads actual implementation and adjacent paths across relevant authorization/data access, input/output/database, rate/resource and secrets/configuration concerns, with safe runtime and automated checks. Release statuses (**PASS WITH EVIDENCE**, **FAIL**, **INCOMPLETE**, **CONDITIONAL RISK ACCEPTANCE**), severity and exception rules follow [release-and-ci](../software-quality/references/release-and-ci.md) and the [release evidence reference](references/security-release-gate.md).

## Local helpers

The helpers use Node built-ins only and introduce no application dependencies. From this package folder:

```text
node scripts/validate-package.mjs
node --test scripts/evaluate-release-gate.test.mjs scripts/validate-package.test.mjs
node scripts/evaluate-release-gate.mjs <your-review-record.json>
```

- [Package validator](scripts/validate-package.mjs): checks local metadata's supported plain-string format, sections, Markdown hygiene, links/casing, ownership handoffs and README tree.
- [Evidence evaluator](scripts/evaluate-release-gate.mjs): checks supplied record consistency and calculates a provisional assessment. Only an unqualified structural pass exits zero.
- Both helpers have [evaluator tests](scripts/evaluate-release-gate.test.mjs) and [validator tests](scripts/validate-package.test.mjs) using synthetic isolated fixtures.

## References and maintenance

Read [manual review prompts](references/manual-security-review-checklist.md), [test cases](references/security-testing-playbook.md), [authorization](references/authorization-matrix.md), [rate/resource checks](references/rate-limit-verification.md), [data invariants](references/data-integrity-patterns.md), [integration/files](references/integration-upload-boundaries.md) and [operations/recovery](references/operations-recovery.md) only for relevant work. [Primary sources](references/primary-sources.md) link to OWASP and explain versioned standards.

Keep one requirement owner and short contextual handoffs rather than copying entire procedures. Preserve YAML identifiers and relative links; update this tree and run local checks after file changes.
