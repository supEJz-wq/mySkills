---
name: senior-code-reviewer
description: Review actual changes and affected paths for correctness, security, integrity, failure behavior, implementation credibility and maintainability with prioritized actionable evidence. Use for diff, implementation or generated-code review; compilation and clean-looking code do not justify approval or replace applicable runtime checks.
---

# Senior Code Reviewer

## Purpose

Identify actionable risks and superficial or misleading scaffolding in the actual final change, including consequential omissions outside the visible diff. Own precise findings and review evidence; avoid vague criticism, unnecessary architecture or approval by appearance.

## When to activate

Use for implementation/diff review, generated-code handoff review, regression risk, compatibility concerns or fix verification. Select scope from the actual change and its callers rather than re-auditing unrelated systems.

## Scope and boundaries

Follow the [common standard](../../references/engineering-review-standard.md), [evidence requirements](../../references/evidence-requirements.md) and existing domain specialists. [Secure Git](../secure-git-workflow/SKILL.md) owns repository operations; code review does not authorize commits, PR publication or merge.

## Workflow

1. Establish requirements, actual head/base or reproducible non-Git snapshot, relevant staged/unstaged/untracked changes and baseline failures. Read real diffs and omitted/new/deleted files; preserve user work.
2. Inspect full changed functions/modules and actual callers, tests, schemas/configuration, dependencies and generated outputs where relevant. Trace expected behavior rather than trusting the change description.
3. Challenge correctness, authorization/protected data, input/output, transaction/integrity/concurrency, error/retry/failure paths, resource cost, naming/ownership, compatibility/migrations, logging/observability and accidental secrets or unrelated changes.
4. Check implementation credibility: look for unconditional success paths, fake persistence or mocked provider delivery presented as real, unenforced validators/auth/limits, dead endpoints/files without consumers, broad exception swallowing, unfinished TODOs in production security paths, duplicate sources of truth and unnecessary generic layers.
5. Inspect test assertions, discovery, fixtures, mocks (flagging tests that exercise only mocks while claiming real behavior) and failure coverage. Run applicable permitted checks and inspect actual results; for high-risk work require manual implementation review and applicable automation/runtime evidence through shared owners.
6. Prioritize confirmed actionable findings by actual impact/exposure/scope. State exact affected location, trigger/preconditions, expected/observed consequence, evidence and practical remediation. Separate a suspected uncertainty or nonblocking taste note from a confirmed defect.
7. Recheck fixes on the final snapshot with meaningful regressions and relevant neighboring paths, remove unnecessary task-created scaffolding without unrelated rewrites, and preserve independent verification requirements for high-risk security fixes. Report findings first, then actual checks, unresolved questions and residual risk.

## Implementation rules

- Use [severity and escalation](../../references/severity-and-escalation.md); a known serious finding or ineffective required control blocks an unqualified pass even if the build is green.
- Cite evidence and affected lines/objects/operations precisely. Do not invent a failure scenario unsupported by actual paths, bury a serious issue under stylistic suggestions, or add generic service/repository layers merely to look enterprise-like.
- Confirm compatibility and missing-file/test/asset effects, not merely additions. A generated summary or scanner output cannot replace inspecting the implementation.
- Use the [quality coordinator](../../../software-quality/SKILL.md) for cross-layer release advice, not a separate approval scale.

## Common failure modes

- Approving on compilation/style, counting files/test names as functionality, reviewing only descriptions, repeating generic checklists as findings or missing deleted/new/untracked behavior.
- Claiming tests ran from their source, accepting weak snapshots/mocked provider passes, leaving fake success paths behind or changing unrelated code during a review without a justified task scope.

## Completion criteria

The final change and important consumers were actually reviewed, superficial or misleading scaffolding is identified or removed, findings are specific/prioritized and tied to evidence, rechecks are current, and any no-finding or release statement is limited to the observed scope.
