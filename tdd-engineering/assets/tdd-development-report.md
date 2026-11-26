# TDD Development Report

Record only observed commands, counts and results; explicitly mark any unexecuted checks or gaps. Never fabricate test runs or coverage.

## Feature

- **Name:** [Feature or fix name]
- **Purpose:** [Brief summary of expected behavior]
- **Mode:** Strict TDD | Outside-In TDD | Inside-Out TDD | Legacy TDD

## Requirements

- [Acceptance criterion / requirement ID and expected outcome]

## RED

- **Test(s) written:** [File and test names]
- **Observed failure:** [Command and exact failure confirming the missing behavior, not broken syntax/setup]

## GREEN

- **Minimal implementation:** [Summary of production changes]
- **Focused check result:** [Command and observed pass]

## REFACTOR

- **Improvements made:** [Structure, naming, duplication removal]
- **Regression check result:** [Command and observed pass]

## Test Execution

- **Unit tests:** [Command, counts, status]
- **Integration / API / DB tests:** [Command, counts, status, real vs mocked boundary]
- **End-to-end / UI tests:** [Command, counts, status]
- **Other applicable checks:** [Lint, typecheck, security, mutation/property tests]

## Quality Results

- **Passed / Failed / Skipped:** [Exact counts]
- **Coverage (if measured):** [Tool and scope]
- **Known risks and outstanding work:** [Explicit gaps, blockers or follow-ups]

## Files Changed

- **Production files:** [Paths]
- **Test files:** [Paths]

