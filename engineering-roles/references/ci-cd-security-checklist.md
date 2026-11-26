# CI/CD Security and Artifact Trust

Use with [engineering-roles](../SKILL.md). Reuse [quality CI/release controls](../../software-quality/references/release-and-ci.md), [deployment operations & secrets](../../backend-design/skills/backend-deployment-operations/SKILL.md) and [manual-security-review](../../backend-design/skills/manual-security-review/SKILL.md). Do not assume a provider or enabled hosting control.

## Inspect actual configuration and effective settings

Record provider, triggers, branch/tag/PR filters, reusable workflows, runner identity/isolation, dependencies/actions, job/token permissions, secret source, environment policy, artifact/cache producers and deployment identity. Inspect relevant scripts/IaC as executable inputs, not merely YAML filenames. Distinguish source intent, observed platform setting and actual completed run.

| Boundary | Review and relevant safe verification |
| --- | --- |
| Untrusted input/code | PR/fork/event inputs, workflow checkout/ref selection, shell interpolation and privileged downstream triggers; do not execute untrusted code with privileged secrets |
| Credentials/permissions | Minimum workflow/job/service rights; scoped short-lived identity where supported; protected secret delivery and no credentials in logs/artifacts |
| Runner/isolation | Trusted versus untrusted execution, persistent/self-hosted runner state, network reach and cleanup; a reused runner can cross trust boundaries |
| Third-party/build supply chain | Reviewed action/tool/dependency provenance; immutable pins/commit references where supported and appropriate; controlled updates and lockfile review |
| Artifacts/caches | Producer trust, names/keys/scope, validation/provenance and reviewed source binding; no promotion of untrusted substituted artifacts or poisoned caches |
| Required jobs | Actual tests/scans/configuration/migration outcomes for intended head/artifact; skipped/empty/unavailable checks do not satisfy a required control |
| Deployment | Separate validation and production authority, protected environment/approver settings, exact reviewed artifact and controlled rollout |
| Evidence retention | Sanitized logs, source/build/artifact identifiers, actors/time/approvals, access/retention and retrievable results |

Use structured arguments/environment handling instead of concatenating untrusted event text into shell code. Review credential/permission behavior on error and cancellation. A clean scan or signed artifact alone cannot prove the source was reviewed or built in a trusted workflow.

## Verification and safe failure

Use existing static/configuration, dependency/secret and infrastructure/container checks where available, plus isolated integration/smoke and relevant negative cases. Inspect actual discovery/results and reachable-impact triage. An absent runner/token/staging environment is blocked evidence, not a source-only pass.

Verify that the promoted artifact/digest and effective configuration correspond to the intended reviewed source, tests and migrations. Relevant code/config changes invalidate affected results. A workflow file cannot prove required branch checks, environment approvals, credential isolation or actual rollout are enabled; inspect those separately when authorized.

Define stop conditions and who handles failed/blocked jobs. Keep validation separate from publication/deployment. Do not force-green checks, disable required controls, broaden identities or expose secrets to make a pipeline run. Run production actions only with the actual scoped authorization and the [production release checklist](production-release-checklist.md).

[GitHub secure-use guidance](https://docs.github.com/en/actions/reference/security/secure-use) is a primary provider-specific example, not a statement that this repository uses GitHub Actions. Translate the control to the actual platform and installed feature set.
