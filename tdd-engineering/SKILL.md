---
name: tdd-engineering
description: Lead test-driven software engineering using Red-Green-Refactor, outside-in and inside-out TDD, legacy characterization tests, mocks/fakes/test doubles, test automation architecture, flaky-test remediation, mutation and property-based testing. Use for test-first feature development, regression hardening or test-suite audits; delegates domain test execution, CI gates and release assessments to sibling packages.
---

# Test-Driven Development Engineering

## Purpose

Build reliable, well-factored software through systematic test-first development where tests serve as executable specifications of expected behavior rather than post-hoc verification. Own the `Red → Green → Refactor` cycle, TDD operating modes, legacy characterization workflows, test-double discipline, automation architecture and flaky-test remediation while delegating domain execution and release gates to sibling packages.

## When to activate

Use when implementing new features test-first, refactoring legacy code safely, designing test automation architecture, diagnosing flaky tests, auditing test suite quality or applying mutation/property-based testing. Default to Strict TDD for new features unless the user requests another workflow or legacy code requires characterization tests first.

## Scope and boundaries

Apply [evidence-and-accuracy](../evidence-and-accuracy/SKILL.md) to report only observed test runs, failures and measured coverage—never fabricate execution results or claim unexecuted tests passed.

Delegate domain-specific testing, planning and release decisions without duplicating their manuals:

| Responsibility | Delegated owner |
| --- | --- |
| Testing pyramid strategy, cross-layer journeys, CI pipeline gates and canonical release assessment | [software-quality](../software-quality/SKILL.md) |
| Requirement analysis, acceptance criteria and task dependencies | [spec-driven-development](../spec-driven-development/SKILL.md) |
| System architecture and module testability boundaries | [architecture-engineering](../architecture-engineering/SKILL.md) |
| Frontend component, interaction, accessibility and browser validation | [frontend-design](../frontend-design/SKILL.md) |
| Backend unit/integration/API, concurrency and negative security testing | [backend-design](../backend-design/SKILL.md) |
| Real-engine database, constraint, migration and recovery testing | [database-design](../database-design/SKILL.md) |
| Diff/anti-slop code review and secure Git workflow | [engineering-roles](../engineering-roles/SKILL.md) |

## Workflow

Open and read the linked `references/*.md` and `assets/*.md` files whenever the corresponding phase or condition applies; do not guess their checklists or templates from the summary alone.

Select an operating mode from [TDD modes and legacy](references/tdd-modes-and-legacy.md) and apply the eight-phase cycle:

1. **Requirement Analysis.** Clarify objectives, business rules, user interactions, validation, errors, permissions, constraints and edge cases; coordinate formal specs or acceptance IDs with [spec-driven-development](../spec-driven-development/SKILL.md).
2. **Testing Strategy.** Select unit, integration, contract and E2E test boundaries, test data, fixtures and test doubles using [test doubles and automation](references/test-doubles-and-automation.md) and the shared strategy in [software-quality](../software-quality/SKILL.md). Inspect existing frameworks/versions before writing tests; do not introduce a redundant runner.
3. **RED — Write Failing Test.** Write one focused, deterministic test describing an observable behavior or error condition. Run it and confirm it fails for the intended missing behavior rather than syntax, import or broken-runner errors.
4. **GREEN — Minimal Implementation.** Implement the smallest reasonable production code preserving [architecture-engineering](../architecture-engineering/SKILL.md) boundaries, input validation and expected failure handling. Run the focused test and verify it passes without weakening assertions.
5. **REFACTOR.** Improve readability, remove duplication, tighten naming and clean up dependency boundaries while keeping the relevant suite green.
6. **Integration Verification.** Verify real boundaries across UI/API, service/database, auth/permissions and external contracts through [frontend-design](../frontend-design/SKILL.md), [backend-design](../backend-design/SKILL.md) and [database-design](../database-design/SKILL.md).
7. **Regression Verification.** Run relevant existing regression suites to confirm prior behavior, compatibility and user journeys remain intact.
8. **Final Quality Review and Report.** Assess test quality across the nine dimensions in [test quality and advanced](references/test-quality-and-advanced.md) (including mutation/property-based checks where justified) and record observed outcomes using the [TDD development report](assets/tdd-development-report.md).

## Implementation rules

- **Test first:** Write a failing test before implementing new production behavior; for untested legacy code, add characterization tests or a baseline first per [TDD modes and legacy](references/tdd-modes-and-legacy.md).
- **Red → Green → Refactor:** Keep RED focused on one missing behavior, GREEN minimal without speculative abstractions, and REFACTOR strictly behavior-preserving.
- **Behavior over implementation:** Assert public contracts, user-visible outcomes, API schemas, state transitions and durable side effects—avoid coupling tests to private internals.
- **Independent and deterministic:** Every test must have explicit setup, isolated state, bounded cleanup, clear failure diagnostics and zero execution-order dependence.
- **Meaningful assertions:** Avoid empty assertions, tautologies, tests that mirror production algorithms or excessive assertions spanning unrelated behaviors.
- **Never sacrifice test quality:** Never delete or skip a failing test to force green CI, weaken assertions, mock away the behavior under test, fix flakes with arbitrary sleeps or report unmeasured coverage.

## Common failure modes

- Writing production code first and adding tautological after-the-fact tests that merely mirror implementation logic.
- Proceeding from a RED step whose failure was caused by broken fixtures/syntax rather than missing behavior.
- Mocking internal domain logic or treating mocked passes as proof of real database, API or browser integration.
- Silencing flaky tests with retries or sleeps instead of fixing races, shared state or unstable clocks/selectors.

## Completion criteria

Acceptance criteria have test-first Red/Green/Refactor evidence, positive/negative/boundary and relevant integration/regression cases pass with isolated fixtures, code is cleanly refactored, and actual commands, counts and unverified gaps are reported in [tdd-development-report.md](assets/tdd-development-report.md) with release readiness coordinated via [software-quality](../software-quality/SKILL.md).
