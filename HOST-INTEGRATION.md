# Host Integration

Status: **not tested with any specific host.** This file is a manual loading procedure and a list of known boundaries. Do not report that installation, automatic discovery or nested-skill registration succeeded unless it was actually observed in the target host.

## Manual loading procedure

1. Make the complete folder readable to the agent, including every nested `skills/` directory. There is no installer, package manifest or host-specific metadata in this repository.
2. Point the agent explicitly at the relevant root `SKILL.md`. Do not assume the host will discover specialists automatically.
3. Confirm that a linked specialist can be read from the root, for example [frontend-design/skills/design-art-direction/SKILL.md](frontend-design/skills/design-art-direction/SKILL.md). A host that only scans one directory level will not see those files unless the root is loaded first.
4. Confirm the inventory locally:

   ```text
   node software-quality/scripts/validate-repository.mjs
   ```

   The expected snapshot reports 161 files, 140 Markdown files, 48 `SKILL.md` headers and 1,026 valid local links. A different host may expose fewer skills; report the actual observed count instead of assuming this one.

5. Confirm the current-evidence state separately:

   ```text
   node software-quality/scripts/validate-repository.mjs --check-report
   ```

   Exit 0 requires the active [audits/SOFTWARE-QUALITY-VERIFICATION.json](audits/SOFTWARE-QUALITY-VERIFICATION.json) to match the package sources. See [audits/CURRENT.md](audits/CURRENT.md).

## Known identifier mismatch

The folder `frontend-design/` declares `name: frontend-design-director` in its root frontmatter. This is intentional, preserved by the package instructions and enforced by the repository validator; all other roots use their folder name as the identifier. A host that keys skills strictly by folder name needs an explicit alias or mapping. **Do not rename the identifier to resolve this inside a website task** — the validator treats a change as metadata corruption, and the package explicitly instructs maintainers to preserve it.

## Runtime and dependency boundaries

- JavaScript helpers use Node built-ins only; an installed compatible Node runtime is required.
- The optional SQLite teaching example needs Python with `sqlite3`: `python database-design/scripts/test_sqlite_example.py`. It is not an application database audit.
- No application, CI provider, database service, credentials or deployment target is supplied. Nothing here installs dependencies or creates accounts.
- Audit reports and their archived snapshots are documentation, not runtime instructions.

## Still unverified

Recursive/nested skill registration, automatic host discovery, host-specific permission boundaries, provider/CI settings and any deployment or production behavior. These remain gaps until checked in the actual host by an authorized operator. No claim of successful installation or discovery is made in this repository.
