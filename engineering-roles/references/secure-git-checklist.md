# Secure Git Workflow Checklist

Owned by [secure-git-workflow](../skills/secure-git-workflow/SKILL.md). Inspect actual state before planning changes; no command here is an instruction to mutate the current workspace automatically.

## Observe first and preserve ownership

Confirm the actual repository/worktree, branch or detached HEAD, reviewed commit, intended base/upstream and any merge/rebase/cherry-pick in progress. Inspect staged, unstaged and untracked state separately. Useful read-only examples include `git status --short --branch`, `git diff --stat`, `git diff --`, `git diff --cached --`, `git ls-files --others --exclude-standard`, `git rev-parse HEAD` and comparison with an actual verified merge base. Do not invent a base/ref when none is known.

Review diff contents in a restricted channel; do not reproduce credentials/private records in reports. Inspect remote identity without exposing embedded credentials. A remote-tracking ref may be stale; fetching refreshes local refs and contacts a remote, so distinguish that operation from pure local observation. Do not claim the observed local state proves current remote branch protections/checks.

For an untrusted checkout, inspect repository trust/configuration before executing helpers, hooks or project scripts. Read-only here describes the intended repository change, not a guarantee that configured extensions cannot execute code. Disable untrusted external diff/text-conversion helpers using supported controls such as `git --no-pager diff --no-ext-diff --no-textconv --`; review fsmonitor and other executable configuration against the installed Git version. Do not globally suppress ownership/trust warnings to make a review work. See [Git diff options](https://git-scm.com/docs/git-diff) and [Git configuration](https://git-scm.com/docs/git-config).

## Operation and authorization boundary

| Operation | Effect and required handling |
| --- | --- |
| Status/diff/log/show/merge-base inspection | Read-only repository observation; protect sensitive output; no confirmation ritual |
| Local branch/staging/commit preparation | Local mutation only within the actual task scope; inspect named paths and staged diff; review-only work does not imply committing |
| Fetch/synchronization/merge/rebase | Establish remote/base, dirty state, divergence and conflict strategy first; preserve unrelated work; do not silently rewrite shared history |
| Push, PR publication, remote tag/release or hosting-setting change | Externally visible; require actual authorization covering target/action, inspect the final concrete diff/commit first |
| Discard/reset/clean, force push, branch deletion or shared history rewrite | May destroy or replace work; explicit scoped authorization, exact paths/refs, consequences and recovery safeguards required |
| Production deployment or destructive migration | Separate consequential action; exact artifact/environment and actual authorization plus release safeguards |

Existing explicit authorization persists when target/action still match; do not ask repeatedly. Missing or changed consequential scope needs confirmation immediately before the dependent action. Ordinary reversible file edits and permitted read-only reviews can proceed. Do not commit or push to important/protected branches merely because a task asks for code review.

## Safe workflow decisions

1. **Branch/synchronize:** use actual branch names/base policy; inspect divergence before integrating. Choose established merge/rebase practice and identify whether commits are shared. Do not stash/drop/reset user work as routine setup; if isolation is useful, preserve the real working state using an authorized approach.
2. **Stage/commit:** select intended paths/hunks rather than broad staging in a dirty workspace. Inspect staged and unstaged diffs afterward; review secrets, private data, workflow/IaC, lockfiles and generated/local environment files. A generated artifact may be legitimate only when project policy requires it. Hooks/tests run executable code; inspect changed hook/dependency behavior before trusting untrusted contributions.
3. **PR/integration:** verify actual head/base/merge-base, final diff, required check results on that head, compatibility/migrations and unresolved discussions. Describe actual behavior/validation/gaps. Publishing a PR needs its actual authorization; a review does not merge it.
4. **Conflicts:** inspect both sides and original intent, preserve unrelated changes, resolve at the actual semantic boundary and run relevant tests. Do not blindly accept ours/theirs, remove tests or update snapshots to hide incompatibility. Review the final combined result.
5. **Release/tag:** bind the intended commit to reviewed tests and build artifacts. Check existing tag/ref and project release policy before creating/publishing anything; do not move a published tag silently. Recommend signing/verified provenance when the threat model and real capabilities support it; a signature alone does not prove secure source or authorized release.
6. **Revert/recover:** identify the actual offending commit/effect and shared state. A new revert commit is often appropriate for published history, but merge/mainline and data/side-effect semantics need review. Stop after accidental operations, inspect reflog/recovery candidates read-only, preserve reachable work and select a bounded authorized recovery plan. Reflog is local/expiring and cannot promise recovery of every untracked or discarded file.
7. **Secrets:** treat an exposed credential as compromised; recommend authorized revocation/rotation and audit propagation to history, forks, logs, artifacts and consumers. History cleanup is a separate coordinated destructive task and cannot revoke the credential. Never echo a found value.
8. **CI changes:** apply the [CI security checklist](ci-cd-security-checklist.md), including trigger/permission/runner/artifact trust. Do not run untrusted fork code with production secrets to complete a PR check.

## Hosting controls and actual evidence

Inspect actual provider settings when authorized/readable: protected branches/tags, required independent reviews and exact required checks, bypass permissions, environment approvals, audit access and artifact/release verification. Record observed settings separately from recommendations. When access/provider is unknown, report unverified controls; documentation is not proof they are enabled.

Capture repository/head/base, state/diff scope, intended operation/target, authorization evidence when required, preservation/recovery plan, executed result and actual post-operation status. Tests in this package use synthetic JSON and temporary fixtures; they never run destructive Git or production commands.

Primary mechanics: [Git revert](https://git-scm.com/docs/git-revert), [Git reset](https://git-scm.com/docs/git-reset) and [Git reflog](https://git-scm.com/docs/git-reflog). Read the installed version and exact operation semantics before acting; read-only preparation is not authorization to execute those changes.
