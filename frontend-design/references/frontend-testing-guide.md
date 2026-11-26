# Frontend Testing Guide

Reference for [Frontend Validation](../skills/frontend-validation/SKILL.md). This guide supports its automated testing rules with reusable examples; the [validation guide](frontend-validation-guide.md) supplies broader QA scenarios and an evidence template. Do not copy all its checklists into every test suite.

## Choose coverage from the actual risk

Inspect the existing runner/configuration, installed APIs, script names, discovery patterns, fixtures, data services, and CI conventions first. Use the repository's actual package manager; command examples in documentation are not authorization to install a tool.

| Behavior | Useful first layer | Additional boundary worth covering |
| --- | --- | --- |
| Nontrivial price/quantity input rule | Unit boundary/invalid cases | UI correction feedback; authoritative server validation separately |
| Editable form | Component interaction and error recovery | Request mapping, duplicate guard, representative browser submit |
| Search with remote pagination | Integration request/state transitions | Direct URL/history browser journey |
| Modal focus lifecycle | Component/browser tests depending on native APIs | Real keyboard/focus and assistive-technology evidence |
| Authentication-dependent workflow | Integration session UI plus real test-service journey when available | Service-side authorization tests owned by backend |
| Static copy/spacing adjustment | Existing focused checks and rendered inspection | New automation only if a meaningful regression risk justifies it |

Choose the smallest useful set of tests. A unit test of a trivial function and the same assertion repeated in every browser add little confidence. Keep critical boundaries and failure/recovery coverage rather than a fixed test-count or coverage-percentage quota.

## Test-data and mock strategy

| Data/state | Fixture strategy | What it does not prove |
| --- | --- | --- |
| Stable list | Small realistic IDs and content, including long labels | Production volume/performance |
| Empty result | Contract-valid empty collection | Failed requests are handled |
| Invalid response | Missing/wrong fields the boundary should reject | Every possible malformed response is safe |
| Delay or out-of-order completion | Controlled resolution via existing request mocks | Real network performance |
| Expired/denied session | Supported provider/test-service fixture | Backend enforcement if only the UI was mocked |
| Mutation failure/recovery | Contract-specific rejection then success | Delivery/persistence in a real service |

Prefer mocking the external transport/service boundary over internal rendering/logic modules when the integration is under test. Keep fixtures aligned with the real schema, including error bodies, IDs, and pagination fields. Do not make mocks accept requests a real server would reject. Explicitly distinguish mocked tests from authorized real test-service journeys.

Isolate each test's cookies, storage, identity, cache, clock/timezone, and records as needed. Use existing test-scoped setup/cleanup and synthetic data; do not reset production/shared databases. A fake clock should advance the work needed by the scenario and be restored afterward. Record any missing service rather than switching to hardcoded production success.

## Selectors, interactions, and assertions

- Use accessible roles/names and labels when the runner supports them; they model the public UI contract and can reveal naming defects.
- Prefer scoped stable test hooks for repeated data, visualization/canvas, or otherwise ambiguous controls. Do not force misleading ARIA merely to make a selector convenient.
- Avoid CSS styling selectors, `nth-child` chains, array positions in reorderable lists, and queries that silently match the wrong duplicate control.
- Interact as a user would, through the supported event helpers or browser. Assert the visible result, current URL/state contract, field error relationship, focus target, or service effect appropriate to that test layer.
- Await actual conditions rather than arbitrary sleeps. Use runner-supported retrying assertions and mock completion controls; do not conceal race bugs with repeated clicks or large timeouts.
- Preserve sufficient failure context: expected/actual values, relevant trace/screenshot where available, and environment. A screenshot alone does not prove keyboard behavior or a service write.

These user-visible behavior and isolation principles align with [Playwright's best practices](https://playwright.dev/docs/best-practices). They do not require adopting Playwright when the repository already uses another suitable runner.

## Worked regression: stale search response

Contract: the results must always correspond to the latest committed query.

1. Start query `press` and hold its response.
2. Commit query `print`; resolve its response with a distinct valid item set.
3. Assert the committed query/input and visible items correspond to `print`.
4. Resolve the older `press` response afterward.
5. Assert the `print` results remain, with no stale loading/error state or unexpected navigation.

Run through the existing request/controller/cache layer. If requests are deliberately aborted, verify the cancellation path and ensure stale completion cannot change the UI. Do not claim this regression was observed before the fix or passed afterward unless both runs actually happened.

## Worked integration: form failure then retry

Use the actual configured rules, not invented field limits. Submit invalid input and assert accessible correction feedback with no mutation. Correct it, submit, hold the response, and exercise repeated activation to verify the appropriate in-flight guard. Resolve a contract-valid error; assert entered values remain and retry is usable. Retry successfully and assert errors/pending clear and confirmation matches the response. A mocked success covers the UI/contract path only; a real test-service read after refresh is separate persistence evidence.

## Worked browser journey: paginated route

Directly open a nested public route under its configured base path; apply a filter; choose the next page; use Back; then refresh. Assert actual URL/result/page behavior, correct assets, and absence of unexpected runtime failures. Check the relevant production-preview rewrite behavior when available. Client navigation in a development server alone does not prove deployment refresh works.

## Optional existing browser-tool example

Use this only in a repository that already supports the installed Playwright and axe integration. Adapt the route, base URL, package APIs and configuration. It is a scan of one route/viewport, not a full accessibility pass; [responsive-accessibility](../skills/responsive-accessibility/SKILL.md) owns the actual criteria and manual checks. Include WCAG 2.1 tags as well as 2.2 rather than skipping intermediate rules.

```ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('contact page has no violations in the selected automated rules', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/contact');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});
```

Do not invoke package-download shortcuts to make this example run. Native layout, keyboard/focus, contrast on media, AT and real-device behavior remain distinct evidence.

## Reliability and review checklist

Add relevant [content/state stress](design-delivery-playbook.md) and [browser delivery failures](browser-delivery-playbook.md) to the actual runner: long/localized/missing content, composition input, failed chunks, stale private history and delayed responses after account change. These are scenario choices, not an instruction to duplicate every case at every layer.

For screenshot regressions, control the relevant environment/fonts/content and review changed regions. Mask only deliberately nondeterministic data that is outside the behavior being assessed. Never hide a broken control, blindly refresh baselines or treat one rendering engine's pixels as universal cross-browser evidence.

- Tests run independently and in any supported order; isolation does not depend on an earlier login or mutation test.
- Mock handlers and clocks are restored; unexpected live service traffic is not silently accepted.
- Relevant moved/renamed tests are discovered. Inspect names/counts and configured browser projects instead of trusting only an exit code.
- Snapshots/baselines are reviewed for intent; coverage is examined for meaningful gaps, not treated as correctness.
- Investigate flakes using actual traces and state transitions. Retries can aid diagnosis but do not fix order dependence or race conditions.
- Automated accessibility checks supplement manual keyboard, visual, and assistive-technology evidence from [Responsive Accessibility](../skills/responsive-accessibility/SKILL.md).
- Report actual commands, tests run, outcomes, environments, mocks, and missing coverage through frontend-validation. Separate application failures from a runner/environment that never reached assertions.
