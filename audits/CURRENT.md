# Current Audit Index

Updated 27 November 2026. This file labels which artifact may be called current evidence. Everything else in `audits/` describes its own historical snapshot.

## Active record

| Artifact | Status | Covers |
| --- | --- | --- |
| [SOFTWARE-QUALITY-VERIFICATION.json](SOFTWARE-QUALITY-VERIFICATION.json) | **Current** | SHA-256 fingerprints of all 146 package/root-index source files (nine packages, 48 `SKILL.md` headers including `architecture-engineering`, `threejs-3d` and `tdd-engineering`), executed local checks, limitations and runtime boundaries. |

Only the active record supports a "current fingerprints" claim. A passing structural run without `--check-report` is not current evidence. After any package edit, run:

```text
node software-quality/scripts/validate-repository.mjs --check-report
```

Exit 1 with `Current audit source fingerprints are stale or incomplete` must be repaired in the same change: re-run the checks and refresh the active record. Historical files are not updated to imitate a pass.

## Package audits (snapshot-scoped, pre-deduplication)

Historical snapshots below describe earlier 65–66 skill states prior to the 66 → 45 consolidation and may name retired skills.

| Artifact | Snapshot | What it records |
| --- | --- | --- |
| [THREEJS-3D-UPGRADE-AUDIT.md](THREEJS-3D-UPGRADE-AUDIT.md) | 12 November 2026 changes, audited 27 November 2026 | Later Three.js/3D guidance added to eight frontend files after the older frontend audit; executed checks and explicit browser limits. |
| [FRONTEND-DESIGN-AUDIT.md](FRONTEND-DESIGN-AUDIT.md) | 26 October 2026 | Frontend specialist upgrade, content/browser delivery guidance and the checks run for that snapshot. Does not cover the later 3D guidance. |
| [EVIDENCE-AND-ACCURACY-AUDIT.md](EVIDENCE-AND-ACCURACY-AUDIT.md) | 1 November 2026 | Shared accuracy standard, integration paths and its checks. |
| [ENGINEERING-ROLES-AUDIT.md](ENGINEERING-ROLES-AUDIT.md) | Earlier snapshot | Senior roles, Git/CI safeguards, package structure and checks. |
| [SPEC-DRIVEN-DEVELOPMENT-AUDIT.md](SPEC-DRIVEN-DEVELOPMENT-AUDIT.md) | Earlier snapshot | SDD workflow, templates, traceability and checks. |
| [SOFTWARE-QUALITY-AUDIT.md](SOFTWARE-QUALITY-AUDIT.md) | 26 October 2026 | Unified-quality rollout; counts below apply to that earlier snapshot. |

## Historical build reports

[BACKEND-DESIGN-BUILD-REPORT.md](BACKEND-DESIGN-BUILD-REPORT.md), [DATABASE-DESIGN-BUILD-REPORT.md](DATABASE-DESIGN-BUILD-REPORT.md), [BACKEND-DESIGN-VERIFICATION.json](BACKEND-DESIGN-VERIFICATION.json) and [DATABASE-DESIGN-VERIFICATION.json](DATABASE-DESIGN-VERIFICATION.json) describe their original reviewed files. Their results were superseded by the shared quality record and are retained for traceability only.

## Archive

[archive/verification-2026-11-01.json](archive/verification-2026-11-01.json) is the byte-for-byte previous active record, preserved when the fingerprints were refreshed on 27 November 2026. Its `checks` and `limitations` apply to the earlier snapshot, not to current sources.

## Relocation note

Audit artifacts were moved from the repository root into this folder on 27 November 2026. Markdown link targets were rewritten for the new relative location; prose, results and hashes in historical reports were otherwise preserved. The archived JSON was copied before the active record was refreshed and was not edited.
