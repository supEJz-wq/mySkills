---
name: frontend-validation
description: Coordinate proportionate frontend verification, automated unit/component/integration/end-to-end testing, manual/browser checks, defect triage, fix retesting and observed evidence reporting. Use after implementation, for regressions, flaky tests or requested QA; domain standards remain with their specialist owners.
---

# Frontend Validation and Testing

## Purpose

Check the actual website against requested behavior, design reliable automated test coverage around behavior that can break, fix in-scope defects and consolidate observed evidence. A build, a source review and a screenshot answer different questions; none proves overall correctness.

## When to activate

Use after a website/feature change, a meaningful refactor, a requested QA pass or when automated coverage is justified for a regression, reusable interaction, integration boundary or important journey. A tiny static visual or copy edit needs affected layout checks and available relevant checks without acquiring a new test framework. Apply this to the website, not the skill package's folder layout.

## Scope and boundaries

Own coverage selection, automated test strategy/code (unit, component, integration, end-to-end), fixtures/mocks, selectors, reliability, check execution, manual/browser verification, defect triage, retesting and reporting. For test-first `Red → Green → Refactor` workflows, legacy characterization, test doubles and flaky-test engineering, apply [tdd-engineering](../../../tdd-engineering/SKILL.md). [Responsive-accessibility](../responsive-accessibility/SKILL.md) owns responsive/semantic/keyboard standards and the viewport matrix. [Performance](../frontend-performance/SKILL.md), [security](../frontend-security/SKILL.md), [SEO](../seo-metadata/SKILL.md), [threejs-3d](../threejs-3d/SKILL.md) and [anti-AI-slop QA](../anti-ai-slop-qa/SKILL.md) own their focused reviews. [Project structure](../project-structure/SKILL.md) owns test file placement; [software-quality](../../../software-quality/SKILL.md) and [release-and-ci](../../../software-quality/references/release-and-ci.md) own the canonical check-result, severity and release-assessment definitions. Select relevant handoffs and reuse evidence rather than running parallel duplicate audits.

## Workflow

1. **Inspect.** Find the real app root, repository instructions, relevant local changes, manifest/scripts/lockfile if present, runner/version, test discovery, fixtures, browser/preview setup and service environment. Record baseline failures and absent tools; do not infer installed tools from a framework name or install a runner for a basic check.
2. **Define coverage and test layers.** Map the changed scope and affected consumers to observable acceptance conditions, routes, data/states and browser/layout conditions using real contracts. Select the lowest layer giving useful confidence plus a small set of integration/core browser journeys where boundaries matter, using the [validation guide](../../references/frontend-validation-guide.md) and [testing guide](../../references/frontend-testing-guide.md).
3. **Design isolated tests and fixtures.** Choose realistic isolated data, deterministic IDs/time where needed, service fixtures and reset strategy. Mark mocked versus real boundaries; never use production records, real payments/messages or destructive shared cleanup. Implement tests with actual interactions, stable selectors, meaningful outcome assertions and supported async waiting without reproducing implementation logic in assertions.
4. **Run available project checks.** Execute appropriate configured lint, types, build and targeted automated tests with the existing package manager/tools. Inspect actual output and test discovery/counts. No relevant tests discovered is not a behavioral pass.
5. **Exercise runtime behavior.** Use the available preview/browser for real navigation, controls, forms, recovery and relevant API states. Inspect unexpected console/network/asset/hydration failures. Record actual engine, viewport, mode, service/mock boundary and observations. Use the accessibility owner's matrix for affected layout conditions; add direct loads/history/production-host behavior when routes changed.
6. **Investigate, fix and retest.** Reproduce defects or regressions before the fix when feasible, classify impact, separate baseline failures from regressions and fix within scope. Diagnose flakes rather than raising waits/retries indiscriminately, rerun failed scenarios and affected consumers, and refresh visual evidence after visual changes without weakening assertions.
7. **Report.** Consolidate actual commands, test counts, exercised browsers/viewports/states, defects and gaps once using [release-and-ci](../../../software-quality/references/release-and-ci.md).

## Implementation rules

- Select relevant navigation/link/button/form, input boundary, loading/empty/error/success, layout/overflow, keyboard/semantic, API correctness and technical checks. [Quality checklist](../../references/quality-checklist.md) is an index, not a requirement to tick every domain.
- Unit tests suit nontrivial rules, transformations and state transitions (focusing on boundaries/invalid cases rather than getters or mirroring the algorithm); component tests exercise user input, keyboard/focus and feedback through public interfaces; integration tests cover seams such as forms, routes and cache invalidation; end-to-end tests cover a few complete journeys in a real supported browser. Do not duplicate every assertion at all layers.
- Use role/name/label selectors when available, or stable explicit test hooks when semantics are insufficient; avoid styling classes, DOM-position chains or incidental text. Wait on runner-supported observable conditions rather than fixed sleeps; restore mocks/interceptors and isolate identity/cache/session state.
- Keep fixtures aligned with actual contracts (including empty, malformed, error, delayed and out-of-order responses). Review changed snapshots and coverage reports before updating baselines; for visual regression, inspect changed regions without masking the feature under test or calling a pixel match an accessibility pass.
- Add relevant long/missing/localized/RTL content, composition input, failed chunks/storage and late responses after identity change when risk warrants them using [design delivery](../../references/design-delivery-playbook.md) and [browser delivery](../../references/browser-delivery-playbook.md). For an in-scope Three.js scene, coordinate with [threejs-3d](../threejs-3d/SKILL.md) and verify the scene and fallback separately (reduced-motion, input/scroll, asset-failure, resize and repeat-navigation).
- Source inspection is source evidence; browser observations prove only exercised states; a DOM emulator is not cross-browser layout proof; mocked HTTP/login/localStorage does not prove server authorization or persistence. Missing tools/services are **Blocked** or **Not tested**, never counted as passes.

### Statuses and defects

Use the canonical check results (`Passed`, `Failed`, `Not tested`, `Blocked`), finding severity (`Critical`, `High`, `Medium`, `Low`) and finding lifecycle (`Open`, `Changed, not reverified`, `Fixed and verified`, `Accepted`) defined in [release-and-ci](../../../software-quality/references/release-and-ci.md). Visual QA's S1–S4 are finding categories, not an alternative functional severity scale. Coordinate backend invariants with [API integration](../api-data-integration/SKILL.md) and [security](../frontend-security/SKILL.md).

## Common failure modes

- Full-site checklists or a second test runner added for tiny edits; testing only element presence, private state or mocked internal modules.
- Empty/partial test runs called "all tests passed," flaky fixed timers, unreviewed snapshot updates or development navigation claimed to verify hosting rewrites.
- An edit labeled fixed before re-execution, a mocked success labeled real persistence, or omitted blocked checks.

## Completion criteria

Assess the requested scope against its acceptance conditions and report open failures explicitly: changed files, actual commands/results and test counts, real browsers/viewports/states exercised, observed evidence, fixes/retest outcomes and unresolved gaps. If the browser is unavailable, runtime behavior and appearance remain unverified. The [validation guide](../../references/frontend-validation-guide.md) provides adaptable cases and an empty report template; never copy illustrative results as observations.

High-risk changes also require the [software-quality release handoff](../../../software-quality/SKILL.md): mandatory actual manual implementation review plus applicable automated verification and one revision-bound assessment across relevant layers.
