# Quality Coverage Index

Supporting reference for [Frontend Validation](../skills/frontend-validation/SKILL.md). Use this to choose and consolidate checks; domain skills remain the source of detailed requirements. A focused edit uses relevant rows, not a mandatory full-site sign-off.

## Select coverage

| Changed concern | Evidence to consider | Requirement owner |
| --- | --- | --- |
| Published factual content | Approved source or clearly pending/demo label; no invented proof | [Anti-AI-slop QA](../skills/anti-ai-slop-qa/SKILL.md) |
| New visual direction/composition | Brief-to-result review; relevant after-state views; specific craft findings | [Art direction](../skills/design-art-direction/SKILL.md), [visual QA](../skills/anti-ai-slop-qa/SKILL.md) |
| Repeated styles/themes | Canonical token consumers, used visual variants and actual states | [Design systems](../skills/design-systems/SKILL.md) |
| Responsive/accessible UI | Affected matrix conditions, keyboard/focus, semantic names, measured contrast, relevant AT/scan evidence | [Responsive-accessibility](../skills/responsive-accessibility/SKILL.md) |
| Real content and application density | Long/missing/localized content, actual data/task hierarchy, meaningful state/selection/row actions | [Design delivery](design-delivery-playbook.md) with existing design/interaction owners |
| Browser delivery and lifecycle | Supported-engine direct entry, hydration, failed resources/storage and identity/history restoration where relevant | [Browser delivery](browser-delivery-playbook.md) with engineering/API/security owners |
| Navigation/controls/forms | Real destinations, user outcomes, correction/pending/recovery states | [Interaction-ux](../skills/interaction-ux/SKILL.md) |
| Remote data/mutations | Contract-valid/empty/error/stale cases, cache and real-versus-mock boundary | [API integration](../skills/api-data-integration/SKILL.md) |
| Code/components/moves | Available build/lint/types; affected consumers, imports/routes/assets and test discovery | [Engineering](../skills/frontend-engineering/SKILL.md), [components](../skills/component-architecture/SKILL.md), [structure](../skills/project-structure/SKILL.md) |
| Automated regressions | Actual test discovery/results; meaningful assertions; fixtures and limitations | [Frontend-validation](../skills/frontend-validation/SKILL.md) |
| Security-sensitive path | Actual source/sink/session review; observed controls and server/hosting gaps | [Security](../skills/frontend-security/SKILL.md) |
| Loading/rendering cost | Comparable conditions, units and actual measurements; lab/field limits | [Performance](../skills/frontend-performance/SKILL.md) |
| Public delivery/sharing | Initial/rendered metadata, canonical/directives, real assets and relevant host responses | [SEO](../skills/seo-metadata/SKILL.md) |

## Evidence record

Use **Passed**, **Failed**, **Not tested**, **Blocked** with the meanings in frontend-validation. List outside-scope/not-applicable items separately with a reason. Use the same artifact for overlapping checks rather than counting it as independent evidence twice.

| Scope / expected outcome | Method and actual conditions | Result | Evidence / limitation |
| --- | --- | --- | --- |
| Fill only for an applicable check | Actual command, route, browser/viewport/state or measurement | Observed status | Actual output/artifact or reason for gap |

## Before reporting

- Recheck changed fixes and affected consumers; otherwise mark them **Changed, not reverified**.
- Separate source, automated, manual/browser, assistive-technology and real-service evidence.
- Identify unresolved defects, pending production content and unavailable tools/integrations.
- Use the responsive matrix and performance budgets from their owners, not another copy here.
- Do not equate mock success with persistence, a scan with full accessibility, frontend guards with server authorization, or a numeric score with production readiness.

The [validation guide](frontend-validation-guide.md) contains scope examples and a report template; focused references contain domain examples, not additional completion gates.
