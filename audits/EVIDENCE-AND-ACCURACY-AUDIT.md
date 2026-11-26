# Evidence and Accuracy Package Audit

Date: 2026-11-01 (Asia/Manila). Scope: the new reusable accuracy skill and its integration with the engineering packages. This is package verification, not a measurement of hallucination rates, a real application audit or a guarantee of correctness.

## Delivered standard

[Evidence and accuracy](../evidence-and-accuracy/SKILL.md "335") connects material claims to inspected sources and observed outcomes. It distinguishes facts, inference, proposals, assumptions and unknowns; checks source/version/environment applicability; seeks conflicting evidence; requires honest test/action reporting; and propagates corrections to affected conclusions. It preserves user intent and makes recommendations answerable to actual project constraints.

The [README](../evidence-and-accuracy/README.md "783") lists the six package files and example requests. Three references cover source/claim checks, verification/corrections and fictional worked examples. An optional claim/evidence template supports complex reviews without imposing a ledger or research workflow on simple answers. No executable truth checker was added: document consistency cannot prove evidence authenticity or claim truth.

## Integration paths

The root index and frontend, quality, engineering-role and SDD coordinators link the new entry point. Backend/database coordinators explicitly use the standard through their existing software-quality entry-point route, preserving their bounded sibling-reference validators. The accuracy skill reuses the existing quality/role assessment rules and does not add a release authority or recursive instruction-loading requirement.

The repository validator includes the seventh package, its required references/template, exact README tree, supported metadata, local links, handoff routes and current source fingerprints. Two regression fixtures cover a reference removed together with its route/tree and removed accuracy handoffs, including the quality bridge used by backend/database. Existing high-risk manual/automated and independent security-fix verification rules remain unchanged.

## Review and validation limits

The author reviewed configuration-versus-delivery, zero test discovery, tenant-sensitive mocks, unknown versions/cost, bounded negative searches/corrections and preselected unanswered choices. These are reasoning walkthroughs and fictional teaching examples, not independent model trials. They do not establish that a future agent always follows the skill.

No real application, deployment/provider, external source or purchase decision needed verification for this local package-writing task. No external publication, Git mutation, production probe or host installation was performed. Actual future factual claims still require their own appropriate inspection. Local regression outcomes and missing tools are recorded in [the current shared evidence](SOFTWARE-QUALITY-VERIFICATION.json).

## Executed checks

The complete JavaScript regression suite passed **146 tests, zero failures or skips**. Both domain package validators and the repository structural check passed. Before refreshing the audit record, `--check-report` correctly returned exit 1 for stale source fingerprints; that expected negative case does not count as a passing repository result. After refreshing current source fingerprints, the final CLI check passed (exit 0) across 161 files, 141 Markdown files, 66 skill headers and 1,093 valid local links.

```text
node --test engineering-roles/scripts/evaluate-engineering-review.test.mjs frontend-design/scripts/reference-examples.test.mjs software-quality/scripts/evaluate-quality-gate.test.mjs software-quality/scripts/validate-repository.test.mjs backend-design/scripts/evaluate-release-gate.test.mjs backend-design/scripts/validate-package.test.mjs database-design/scripts/check-database-review.test.mjs database-design/scripts/validate-package.test.mjs
node software-quality/scripts/validate-repository.mjs
node software-quality/scripts/validate-repository.mjs --check-report
```

The bundled Python attempted `C:/Users/Administrator/.codex/skills/.system/skill-creator/scripts/quick_validate.py evidence-and-accuracy`, but it stopped before validation with `ModuleNotFoundError: No module named 'yaml'`. No dependency was installed and official validation is not claimed. SQLite teaching sources were unchanged and their earlier 18-test outcome remains historical; no new SQLite execution is claimed for this task.

## Changed files

Added the six files in the package README tree and this audit. Modified the root README, all six existing package entry points, software-quality README, repository validator/tests and current shared verification JSON. No existing file was removed. Specialist skills, existing technical references, other executable helpers and SQLite fixtures were preserved. The current JSON retains historical snapshots separately from current checks; source fingerprints cannot authenticate test logs, reviewer identity or a future answer's truth.
