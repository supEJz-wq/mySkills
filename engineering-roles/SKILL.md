---
name: engineering-roles
description: Coordinate senior code review, anti-slop implementation credibility checks, PR/diff reviews, secure Git workflows (branching, staging, commits, rebasing, merge conflicts, tags, reverts and recovery) and CI/CD or production release checklists using actual implementation and evidence, while routing QA, security, platform and architecture reviews to their domain owners. Use for diff/PR review or source-control governance; role titles never supply independent approval or deployment permission.
---

# Engineering Review and Git Governance

## Purpose

Turn a requested diff review or Git operation into accountable scope, actual inspection, risk-based checks, actionable findings and a justified decision. These are review and repository responsibilities, not claims of credentials, automatic independent approval or deployment authority. Technical implementation and domain-specific audits stay with their existing package owners.

## When to activate

Use for implementation/diff review, generated-code credibility checks, source-control workflow or release/CI checklist verification. A focused task need not invoke every package. A persona title or repeated test command by the same author does not create reviewer independence.

## Scope and boundaries

Use [evidence-and-accuracy](../evidence-and-accuracy/SKILL.md) for inspected sources, bounded conclusions and explicit corrections.

Reuse existing domain owners rather than duplicating them:
- Cross-layer QA, test strategy and combined release gate: [software-quality](../software-quality/SKILL.md)
- Frontend implementation and verification: [frontend-design](../frontend-design/SKILL.md) and [frontend-security](../frontend-design/skills/frontend-security/SKILL.md)
- Backend implementation, threat/security review, deployment/CI and secrets: [backend-design](../backend-design/SKILL.md), [manual-security-review](../backend-design/skills/manual-security-review/SKILL.md) and [backend-deployment-operations](../backend-design/skills/backend-deployment-operations/SKILL.md)
- Database design, security and persistence review: [database-design](../database-design/SKILL.md) and [database-security](../database-design/skills/database-security/SKILL.md)
- System architecture blueprints, ADRs and technology evaluation: [architecture-engineering](../architecture-engineering/SKILL.md)

Inspect the actual Git repository/provider, CI, framework, infrastructure and deployment when available. Reviewing files does not authorize external publication, permission changes, destructive Git/data operations or production execution.

## Workflow

1. **Establish scope.** Read actual requirements, local instructions, implementation/configuration, existing changes and acceptance conditions. Identify the reviewed code/config/dependency/schema/artifact snapshot and permitted environment/actions. Preserve unrelated work.
2. **Select owners.** Route diff/anti-slop review to [Senior Code Reviewer](skills/senior-code-reviewer/SKILL.md), repository mechanics to [Secure Git Workflow](skills/secure-git-workflow/SKILL.md), and domain QA/security/deployment/architecture questions to the domain owners above.
3. **Inspect and trace.** Follow the [engineering review standard](references/engineering-review-standard.md). Inspect actual code/configuration and adjacent consumers, trust/data/effect flows, failure paths and operational dependencies.
4. **Verify.** High-risk changes require both actual manual review and applicable automated checks, plus relevant safe runtime verification. Missing tools/access remain blocked/not-tested, never a convenient exclusion.
5. **Remediate and recheck.** Apply the shared [severity and escalation](references/severity-and-escalation.md) rules; retain finding IDs, root cause, scoped fix, meaningful regressions and final evidence. Obtain the actual separate verifier required for high-risk security fixes.
6. **Assess and hand off.** Use [evidence requirements](references/evidence-requirements.md) and [software-quality](../software-quality/SKILL.md). Record PASS WITH EVIDENCE, FAIL, INCOMPLETE, BLOCKED or CONDITIONAL RISK ACCEPTANCE as defined there. BLOCKED maps to shared INCOMPLETE and cannot hide a known failure or become deployment approval.
7. **Report.** State scope/snapshot, actual inspections, commands/results, runtime boundaries, findings/rechecks, assumptions, untested/unavailable areas and residual risks. Material edits invalidate affected prior evidence.

## Specialist routing

Because many AI hosts auto-discover only root `SKILL.md` files, open and read each matching linked specialist `SKILL.md` file below (and any relevant `references/*.md` files it links) before designing, implementing, or reviewing. Do not rely on the one-line table summary alone, and do not load unrelated specialists.

| Trigger | Owner and deliverable |
| --- | --- |
| Diff/implementation review, anti-slop credibility and regression risk | [Senior Code Reviewer](skills/senior-code-reviewer/SKILL.md): prioritized actionable findings tied to actual locations/effects |
| Branch/staging/commit/PR/conflict/tag/revert/recovery workflow | [Secure Git Workflow](skills/secure-git-workflow/SKILL.md): inspected state, narrow operation plan, permission boundary and verified result |
| Cross-layer QA strategy and combined release assessment | [software-quality](../software-quality/SKILL.md) |
| Threat modeling, manual security review and backend deployment/secrets | [manual-security-review](../backend-design/skills/manual-security-review/SKILL.md) and [backend-deployment-operations](../backend-design/skills/backend-deployment-operations/SKILL.md) |
| Architecture blueprints, ADRs and cross-system tradeoff decisions | [architecture-engineering](../architecture-engineering/SKILL.md) |

## Implementation rules

- The [Git checklist](references/secure-git-checklist.md) distinguishes observation, local mutations, external publication and destructive actions. Explicit authorization must cover risky/external target and action before execution; existing matching authorization persists. Read-only checks and ordinary in-scope file edits need no confirmation ritual.
- The [CI checklist](references/ci-cd-security-checklist.md) distinguishes intended workflow controls from observed hosting/runner settings. The [production checklist](references/production-release-checklist.md) binds artifact, migrations, health and recovery evidence to the intended revision.
- Confirmed unresolved Critical/High or ineffective required controls block unqualified readiness by default. Only actual authorized documented scoped acceptance can yield a conditional outcome.
- The optional [review evaluator](scripts/evaluate-engineering-review.mjs) composes existing gates and checks declared role evidence. It reads local records only; it does not execute Git/CI/deployment or authenticate reviewers, evidence or approval authority.

## Common failure modes

- Titles used instead of actual inspection, or different role labels claimed as independent reviewers.
- Protected branches, successful CI, verified releases or tested rollback inferred from configuration files.
- Staging unrelated files, accepting superficial test passes, hiding blocked coverage or rewriting shared history to fix a review.

## Completion criteria

Selected skills and domain owners have actual source/configuration review and relevant observed evidence or honest gaps. Findings use one severity/exception system, serious unaccepted blockers remain visible, and Git/production actions stay within actual authorization. Use [README.md](README.md) for package layout and executable checks.
