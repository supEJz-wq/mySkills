---
name: secure-git-workflow
description: Inspect and safely prepare repository branches, staging, commits, PRs, conflicts, tags, reversions and recovery with explicit authorization boundaries. Use independently for Git workflows; never discard user work, rewrite shared history or publish/deploy merely because a review is requested.
---

# Secure Git Workflow

## Purpose

Preserve user/repository work while making the intended change and integration state reviewable. Own repository mechanics, operation risk and actual post-operation evidence; provider protections and release authority must be observed separately.

## When to activate

Use independently for repository inspection, branch synchronization, staging/commit or PR preparation, conflicts, tagging, reverting/recovery, exposed history secrets or workflow changes. This does not require selecting all senior roles.

## Scope and boundaries

Use the [Git checklist](../../references/secure-git-checklist.md) as the concrete operation guide and the [common review standard](../../references/engineering-review-standard.md). Platform engineering owns CI/deployment, code review owns defects and actual authorized humans own consequential publication/destruction. No automatic Git operation follows from loading this skill.

## Workflow

1. Confirm actual repository/worktree, branch/detached state, HEAD, upstream/base, in-progress operations and actual staged/unstaged/untracked changes. If unavailable, report the precise gap and continue permitted non-Git inspection rather than inventing state.
2. State the intended operation, exact paths/refs/remote/target, reason, related user work, external/destructive effect and required preservation/recovery. Separate read-only observation from local changes and publication.
3. For risky/destructive/irreversible or external actions, verify actual scoped authorization before execution. Prepare the concrete diff/commit/target first; ask only when authorization is missing or changed. Existing matching authorization persists.
4. Follow the checklist's branch/sync, named staging, commit/PR, semantic conflict, release-tag, revert or recovery workflow. Review actual staged/final diffs, merge base and required results before recommending integration. Do not blindly stage or accept a conflict side.
5. Inspect secrets/private data, local environment/generated files, dependency/lockfile and workflow changes. On an exposed credential recommend authorized revocation/rotation and history/artifact scope assessment; deleting its latest appearance is insufficient.
6. Verify the exact intended commit/artifact before publication/deployment, plus actual protections/checks where accessible. Recommend signing/provenance when suitable without claiming that signature identity, branch protection or a trusted build was verified when it was not.
7. After authorized operations, inspect resulting status/diff/refs and relevant tests. Preserve unrelated changes and record actual effects, failed/incomplete actions and recovery options via [evidence requirements](../../references/evidence-requirements.md).

## Implementation rules

- Never silently force reset/clean/push, discard local files/hunks, rewrite shared history, delete branches, move published tags, push to important branches or deploy to production. Exact consequential authorization and safeguards are required.
- Do not require confirmation for harmless read-only inspection or ordinary in-scope file edits. A review-only task does not implicitly authorize staging/committing/publication; a user's explicit matching operation request can supply authorization without another prompt.
- Do not stash/drop user changes as routine setup, expose remote credentials in logs, disable hooks/checks to bypass policy or treat reflog as guaranteed recovery.
- Apply the [CI checklist](../../references/ci-cd-security-checklist.md) to workflow changes and the [production checklist](../../references/production-release-checklist.md) before release execution. High-risk work needs actual manual review plus applicable automation, not a clean diff alone.

## Common failure modes

- A broad stage/cleanup command including unrelated work, unknown base/ref assumed correct or a locally cached check result mistaken for current remote policy.
- Force-updating a shared branch/tag to hide a mistake, removing a secret from one commit without rotation or claiming read-only advice performed a recovery.

## Completion criteria

Actual repository state, operation target/risk, authorization where required, preserved work and observed final state are explicit. Publication/deployment/protection claims match actual evidence, and missing Git/platform access remains incomplete or blocked.
