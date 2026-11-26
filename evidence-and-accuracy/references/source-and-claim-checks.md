# Source and Claim Checks

Use with [the accuracy skill](../SKILL.md) for project analysis, research and recommendations. Choose evidence according to what the claim asserts, rather than collecting citations for their own sake.

## Establish what kind of support is needed

| Claim | Appropriate support | Important limit |
| --- | --- | --- |
| User wants a behavior or has a constraint | Actual request/answer or authoritative project requirement | An agent recommendation is not a selected requirement; conflicting intent needs resolution |
| A file, dependency or API exists in this project | Inspected current files/manifests/lockfiles and relevant call sites | Examples, remembered names and an installed package do not prove an API is used correctly |
| Code enforces a behavior | Actual implementation/control path and suitable verification | A declaration, comment or matching identifier alone does not prove enforcement |
| A deployed setting is effective | Authorized inspection of the actual environment/effective configuration or observed behavior | A local configuration file shows intent, not necessarily delivery |
| External version, price, capability or compatibility is current | Relevant current official documentation/service source, plus installed/deployed context when applicable | Publication and event/effective dates can differ; unknown provider/version stays unknown |
| A calculation/measurement supports a decision | Stated inputs, units, method, conditions and checked result | A correct calculation cannot repair unverified inputs or an unrepresentative workload |
| An action/test succeeded | Actual command/tool result, discovered/executed scope, observations and relevant artifacts | Exit status alone may not establish assertions, full coverage or downstream success |

General stable explanations and clearly labeled hypothetical examples may use established knowledge and transparent reasoning. Current or consequential uncertain facts need appropriate checks; if access is unavailable, state the limit and avoid a definite unsupported claim. Do not demand web research for facts already adequately established by current local evidence.

## Inspect context and applicability

Read the actual supporting material, not just its title, search snippet or another AI's summary. For technical questions, prefer the actual implementation and relevant official documentation/primary sources. If primary material is unavailable, identify what the available source can and cannot establish; do not silently present secondary reporting as direct inspection.

Check target product, version, environment, actor/principal, source snapshot and dates where they change the answer. A valid statement about another engine, service tier, browser or library version can still be irrelevant to this project. An old source may accurately describe its historical context without establishing current behavior.

Trace consequential behavior through actual callers, validation, authority and effects as needed. Search targeted paths first, then broaden when a material unresolved concern requires it. Treat negative results as bounded: "No matching references in the searched files" is different from "This feature does not exist anywhere." An inspected file may contain dormant code or rely on settings elsewhere.

## Seek disconfirming evidence

Ask what would make the conclusion wrong: an alternate writer, disabled setting, failing branch, unsupported version, stale cache, omitted test suite or changed requirement. Check those plausible alternatives in proportion to risk. Conflicting material should be reported/resolved by relevance and actual authority, not averaged away or hidden behind a preferred source.

Do not infer the user's intent from code when the request conflicts with it. Follow the [SDD interview](../../spec-driven-development/references/project-discovery-interview.md) to clarify consequential choices while preserving known answers. A reversible proposed assumption can support independent safe work when appropriate; required answers remain pending.

## Cite only what supports the claim

Use actual inspected links/files and accurate locations. Make clear whether a source directly states the conclusion or supports an inference. Keep quotation distinct from paraphrase and within applicable limits; do not supply a quote from memory. If a page/attachment cannot be read, say so rather than reconstructing its contents.

Do not add a citation merely because it shares keywords. Source count, authority labels and a polished table cannot authenticate evidence. Keep secrets, private content and unnecessary personal data out of reports; use sanitized references without publishing restricted material.
