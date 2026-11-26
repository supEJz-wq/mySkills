# Engineering Review and Secure Git

Focused review and Git governance package containing two unique skills — [Senior Code Reviewer](skills/senior-code-reviewer/SKILL.md) and [Secure Git Workflow](skills/secure-git-workflow/SKILL.md) — plus shared Git, CI/CD and release checklists. Architecture, QA, application security, deployment/secrets and database responsibilities stay with [architecture-engineering](../architecture-engineering/SKILL.md), [software-quality](../software-quality/SKILL.md), [backend-design](../backend-design/SKILL.md), [database-design](../database-design/SKILL.md), [frontend-design](../frontend-design/SKILL.md) and [spec-driven-development](../spec-driven-development/SKILL.md).

## Package tree

```text
engineering-roles/
├── README.md
├── SKILL.md
├── references/
│   ├── ci-cd-security-checklist.md
│   ├── engineering-review-standard.md
│   ├── evidence-requirements.md
│   ├── production-release-checklist.md
│   ├── secure-git-checklist.md
│   └── severity-and-escalation.md
├── scripts/
│   ├── evaluate-engineering-review.mjs
│   └── evaluate-engineering-review.test.mjs
└── skills/
    ├── secure-git-workflow/SKILL.md
    └── senior-code-reviewer/SKILL.md
```

## Responsibility boundaries

| Skill | Primary deliverable |
| --- | --- |
| [Senior Code Reviewer](skills/senior-code-reviewer/SKILL.md) | Prioritized actionable findings in actual final changes, anti-slop credibility checks and affected consumers |
| [Secure Git Workflow](skills/secure-git-workflow/SKILL.md) | Preserved repository state, explicit operation/authorization boundaries and observed final effects |

Skills reuse existing [frontend](../frontend-design/SKILL.md), [backend](../backend-design/SKILL.md), [database](../database-design/SKILL.md) and [quality](../software-quality/SKILL.md) owners without duplicating domain standards. Use one shared evidence record; multiple labels do not create independent actors.

## Review and safety standards

The [review standard](references/engineering-review-standard.md), [severity/escalation](references/severity-and-escalation.md) and [evidence contract](references/evidence-requirements.md) connect to the canonical status/severity definitions in [release-and-ci](../software-quality/references/release-and-ci.md).

The [Git guide](references/secure-git-checklist.md) covers inspection, branches/sync, named staging/commits, PRs/conflicts, tags, revert/recovery, secrets and workflow review. The [CI guide](references/ci-cd-security-checklist.md) addresses untrusted contributions, identities/permissions, secrets, runner/cache/artifact trust and protected delivery. The [production checklist](references/production-release-checklist.md) binds source/artifact, migration, health, observability and recovery evidence.

## Local validation and evaluator

From the skills repository root, using a compatible installed Node runtime:

```text
node software-quality/scripts/validate-repository.mjs
node --test engineering-roles/scripts/evaluate-engineering-review.test.mjs
node engineering-roles/scripts/evaluate-engineering-review.mjs <review-record.json>
node software-quality/scripts/validate-repository.mjs --check-report
```

The [evaluator](scripts/evaluate-engineering-review.mjs) reads bounded local JSON, composes the backend gate for scoped review or the quality gate for release-readiness, applies database evidence where relevant and validates `senior-code-reviewer` / `secure-git-workflow` inspections, automation and Git metadata. It never invokes Git, runs tests, contacts CI or deploys.

PASS WITH EVIDENCE exits 0; FAIL exits 1; INCOMPLETE/BLOCKED exit 2; CONDITIONAL RISK ACCEPTANCE exits 3; invalid input exits 64.

## Use and maintenance

For a code review, provide actual implementation/diff/snapshot and the `senior-code-reviewer` path. For a Git action, provide the intended target/action and preserve existing work. Keep the packages as siblings, preserve skill identifiers and reuse technical owners.
