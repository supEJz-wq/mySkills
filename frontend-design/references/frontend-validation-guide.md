# Frontend Validation Guide

Supporting scenarios and evidence template for [Frontend Validation](../skills/frontend-validation/SKILL.md). Use the relevant cases against the real product contract and existing tools. The skill owns check statuses, defect impact/resolution and the inspect–check–fix–retest workflow; this guide does not redefine them.

## Choose scope

| Changed scope | Proportionate evidence |
| --- | --- |
| Copy or minor style | Relevant source/build checks if present, affected rendering/overflow and links/keyboard where changed |
| Form/custom widget | Contract-valid/invalid/boundary input, state transitions, keyboard/focus and useful existing behavior tests |
| Shared layout/routes/file moves | Representative consumers, direct loads/refresh/history, asset paths, existing build and test discovery |
| API/session/core workflow | Relevant success/empty/error/malformed/stale/session paths, recovery and meaningful integration/browser coverage |

List preconditions, action, expected outcome and evidence method for each important behavior. Use approved rules and service schemas. Do not invent limits or assume email syntax proves deliverability. Prefer isolated test services/fixtures for consequential operations and record simulated boundaries.

## Form example: error and recovery

Illustrative contract: email is required and message length is 20–500 characters. Substitute the real rules before using these cases.

| Action | Expected observation |
| --- | --- |
| Submit empty required fields | Useful accessible correction, focus reaches error as designed, no request |
| Submit invalid email with valid message | Correction feedback; no successful request |
| Try 19, 20, 500 and 501 message characters | Configured endpoints accepted/rejected as defined |
| Repeat submit while response is delayed | Appropriate single in-flight operation and visible pending feedback |
| Service rejects then user retries | Input retained, usable retry, success only after contract-valid response |
| Mocked success | UI/contract behavior verified; real delivery/persistence still unverified |

For numeric/date/phone/password inputs, test configured bounds, locales, optional values and paste/autofill as relevant. Do not replace validators with a stricter regex merely for QA. [Interaction-ux](../skills/interaction-ux/SKILL.md) owns correction/recovery, and [responsive-accessibility](../skills/responsive-accessibility/SKILL.md) owns labels, errors, focus and announcements.

## Useful runtime scenarios

| Scenario | Exercise | Boundary to record |
| --- | --- | --- |
| Mobile navigation | Open, follow real link, return, reopen/dismiss, cross actual breakpoint | Disclosure versus modal; relevant focus/scroll and hidden-control behavior |
| Modal task | Keyboard trigger, initial focus, forward/back navigation, cancel, focus return, reopen | Native/browser versus DOM-emulated checks; AT tested separately |
| Search/filter | Apply, empty result, reset, page, Back, service error/retry | Full local dataset versus remote pages; current query retained |
| Route regression | Nested direct entry, refresh, another route, Back, unknown route | Dev preview versus production-host rewrites/statuses |
| Media/download | Real path, correct resource, actual layout state | Assets generated locally versus served deployment |

For detailed keyboard/ARIA behavior use the accessibility owner; for transition examples use [interaction patterns](interaction-patterns.md). Verify outcomes, not just element presence or handler invocation.

## Request-state cases

Use the existing mock/interception layer or authorized service to drive relevant states deterministically. [API integration](../skills/api-data-integration/SKILL.md) owns handling and cache/cancellation rules.

| Condition | Expected outcome to check |
| --- | --- |
| Delay | Perceivable pending, usable surrounding content, stable relevant layout |
| Valid response / empty collection | Correct data mapping / intentional empty result rather than error or spinner |
| HTTP/network failure | Clear error, useful context retained, suitable recovery |
| Malformed body | Controlled contract failure or justified fallback; no fake success |
| Cancellation / timeout | Pending ends appropriately; no stale completion or unexplained failure |
| Older query resolves last | Current query's data remains; no stale error/loading override |
| Mutation rejection / retry | No accidental duplicates, preserved draft, authoritative reconciliation |
| Session expiry / account switch | Honest sign-in/denied feedback and no stale private cache |

A cancelled request may already have changed the server. A mock, optimistic toast or browser-storage write does not prove persistence. When available and authorized, real read-after-write/refresh evidence is distinct from UI success.

## Layout, accessibility and focused reviews

For substantial work, compare actual rendered states with the recorded hierarchy/density/content acceptance decisions in [design delivery](design-delivery-playbook.md). Use [browser delivery](browser-delivery-playbook.md) to choose supported-engine direct-entry, hydration, failed-asset/storage and history/session cases. A source review or production build does not establish that those cases ran.

Use the single [responsive-accessibility matrix](../skills/responsive-accessibility/SKILL.md) to select widths, zoom, breakpoint edges and interaction states. Record exact dimensions and actual engines; viewport emulation is not a physical-device or cross-browser test. Its semantic, keyboard, contrast, reflow and AT checks are separate from screenshots.

Review actual console/runtime/hydration errors, unhandled rejections and failed assets/requests during the selected journeys. Expected injected failures need usable feedback and are not unexpected console defects. Follow existing scripts and lockfiles; do not silence warnings or upgrade broadly to pass.

Select focused [security](../skills/frontend-security/SKILL.md), [performance](../skills/frontend-performance/SKILL.md), [SEO](../skills/seo-metadata/SKILL.md) and [visual QA](../skills/anti-ai-slop-qa/SKILL.md) only when relevant. Their findings/evidence feed the same report. Do not infer server controls from local configuration or frontend checks.

## Automation handoff

[Frontend-validation](../skills/frontend-validation/SKILL.md) and its [testing guide](frontend-testing-guide.md) own layer selection, fixtures, selectors, assertions, red/green regressions and reliability. Reuse results instead of duplicating tests/procedures here. A missing runner need not block useful manual/source checks.

## Report template

Scale this to the task; a small fix can use a short paragraph and a few evidence rows. Empty fields below are a template, not claims of performed checks.

| Field | Fill from actual work |
| --- | --- |
| Scope/environment | Changed routes/features; baseline failures; dev/production mode; mocked/real services |
| Expected result | Requirement or existing contract being assessed |
| Commands/tests | Exact executed command, exit/outcome and relevant names/counts |
| Browser coverage | Actual engine/version if known, dimensions, states and actions exercised |
| Content and delivery | Actual long/missing/localized data, themes/input conditions, direct-entry and relevant failure/lifecycle cases; explicit exclusions |
| Result/evidence | Status defined in frontend-validation plus output/artifact/observation |
| Defects | Location, steps, expected/actual, impact/severity, change and retest/resolution |
| Gaps | Relevant checks not run, blockers/reasons, unresolved defects and next action |

Tool failure before assertions is Blocked; an executed product check failing its expectation is Failed. If only one viewport ran, report that viewport rather than “responsive passed.” If there is no browser evidence, appearance and runtime behavior remain unverified. Reuse this record in the [quality index](quality-checklist.md) rather than creating another sign-off system.
