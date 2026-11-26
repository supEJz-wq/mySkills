# Verification, Reporting and Corrections

Use with [the accuracy skill](../SKILL.md) before consequential decisions and completion reports. Reuse existing [quality evidence rules](../../software-quality/references/release-and-ci.md) and [role evidence rules](../../engineering-roles/references/evidence-requirements.md).

## Check what actually happened

Distinguish a planned invocation, a started process, a completed process and an observed asserted outcome. A yielded/background command is still running until completion is observed. Tool output may report a queued action rather than a visible/successful final state. Verify the relevant result instead of upgrading an acknowledgment to success.

For tests, inspect discovery/counts, exit status, failures, cancellations, skipped work and assertion scope where available. An empty discovery or all-skipped run is not positive coverage. A pass establishes only what executed at that source/configuration snapshot and boundary. Missing dependencies/tools and inaccessible environments mean blocked/not-tested checks, not passing exclusions.

For code changes, inspect the actual affected implementation and meaningful adjacent behavior. Run checks proportional to the change under existing project rules. For high risk, retain mandatory manual and automated verification and any real independent security-fix verification; an additional role name or author self-check does not create independence. Don't rerun irrelevant tests solely to increase a count.

For measurements, retain inputs, units, workload, environment, sample/method and actual output as relevant. Verify arithmetic with appropriate deterministic tools when warranted, and label estimates. A benchmark under one set of conditions does not establish a universal capacity or performance guarantee.

## Keep the claim within its proof

Say "the scoped tests passed" when that is what the evidence shows. Do not claim a whole system is secure, production-ready, accessible or scalable from a source review, mock, build, unit suite or package validator. Visual correctness needs actual relevant rendering observations; a generated screenshot or design proposal does not prove implementation behavior.

Separate evidence states naturally: inspected source, observed runtime, executed automated check, inference, assumption, proposal and unknown. A factual report can be complete while its assessed project remains incomplete. Do not turn a known failed control into a general caveat or a passed overall status. Apply the existing fail/incomplete/conditional rules when a release assessment is requested.

## Refresh only affected evidence

Bind important results to the actual source/configuration/schema/artifact and environment. A material edit invalidates the conclusions it could affect; preserve old results as historical. A harmless prose edit does not automatically require unrelated runtime checks, while an authorization, contract, query or dependency change needs relevant rechecks.

An old audit can provide context without establishing current verification. Source hashes identify content consistency, not authenticity of test logs, reviewer identity or completeness of scope. Do not replace a real control assessment with an evidence parser's result.

## Correct errors and propagate consequences

When a meaningful claim is found wrong, state the incorrect conclusion and corrected fact plainly, with the evidence that changed it. Update affected recommendations, requirement/design/task links and reports. If the original claim led to a code change or risky action, assess the actual impact and perform only authorized remediation; a text correction does not reverse an external effect.

Keep the original observation when useful for diagnosis, but mark its outdated/incorrect interpretation. Do not conceal a contradiction by editing a requirement or weakening a check to match a defect. Rerun affected checks after a real fix and report any verification still unavailable.

## Proportionate final review

Before responding, ask whether each material claim says more than its evidence supports, whether any relevant conflict/gap is hidden, and whether the answer still serves the user's request. State the supported result early, then the material limits. Avoid repetitive caveats, invented confidence percentages, unnecessary questionnaires and categorical claims that this process prevents all hallucinations.
