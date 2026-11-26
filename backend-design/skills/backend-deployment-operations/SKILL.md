---
name: backend-deployment-operations
description: Review and implement backend runtime configuration, secrets and key lifecycle, validated defaults, least-privilege service identities and deployment, proxy/TLS/CORS boundaries, rollout and operational recovery. Use for infrastructure, credentials, crypto material, environment loading, shared middleware or production settings; deployment execution requires explicit authorization.
---

# Backend Deployment, Secrets and Operations

## Purpose

Own delivered backend configuration, secret/key and service-identity boundaries, deployment permissions, change rollout and operational control evidence without reproducing sensitive values.

## When to activate

Use for deployment definitions, environment/config loading, secrets managers, credentials/keys, certificate handling, network/proxy/TLS/CORS, service/container identities, production security flags, administrative interfaces or shared runtime infrastructure.

## Scope and boundaries

[Authentication-authorization](../authentication-authorization/SKILL.md) owns session/token usage; [error-handling-logging](../error-handling-logging/SKILL.md) owns log redaction; [backend-integrations](../backend-integrations/SKILL.md) owns downstream credential use; [database-design](../../../database-design/SKILL.md) owns migrations, backup/restore and retention; [software-quality](../../../software-quality/SKILL.md) and the [release gate](../../references/security-release-gate.md) assess readiness without authorizing deployment.

## Workflow

1. Inspect actual manifests/IaC/CI definitions, artifact sources, configuration names/loading/precedence, deployment definitions, client-delivered artifacts, service roles, exposed surfaces, proxies and logging without printing secret values.
2. Separate public identifiers from privileged secrets; map each secret to permitted consumers, source, environment, scope, renewal/revocation and owner. Validate required configuration at startup or the documented boundary, removing insecure debug/TLS/auth/proxy/CORS/admin defaults and unexplained fallback credentials.
3. Map expected effective settings and identities: least privilege, approved secret stores/workload identities, maintained crypto facilities, TLS verification/termination, trusted forwarding, admin access, network/egress restrictions and resource bounds. Plan key rotation with overlap only where supported, revocation and service recovery.
4. Plan rollout/rollback/forward repair, migration ordering, secret/config readiness, health/startup checks, audit signals and incident/owner paths.
5. Use existing configuration/container/IaC/dependency/secret checks and safe local/test startup; exercise missing/invalid configuration, redacted errors and delivered responses/runtime settings where permitted. Record local versus deployed evidence and missing permissions; perform actual deployment only within authorized scope.

## Implementation rules

- A config file or ignored `.env` filename is intended state, not proof of delivered controls or protection if values reach browser bundles, source maps, static payloads, image layers, build caches or logs. Verify actual topology/headers/permissions where accessible.
- If a privileged credential is exposed, treat it as compromised: record redacted location/type without printing the value, recommend revocation/rotation and assess propagation. Do not rotate production credentials without authorization.
- Do not broaden CI/cloud/service-account privileges, trust all proxies, allow arbitrary credentialed origins, disable TLS/certificate validation, echo tokens in commands/reports, commit usable secrets as test fixtures or default missing keys to fixed strings.
- Cryptographic parameter/key choices follow current vetted library/provider requirements and threat model; do not invent algorithms or claim encryption alone ensures access control.
- Protect build/release credentials and review boundaries; a local JSON release result is not a protected CI approval or formal certification. Do not run production migrations, resets or destructive recovery merely to validate documentation.

## Common failure modes

- Printing a found secret to prove it exists, defaulting a missing key to a fixed string, or scanning only current source while claiming Git history, deployed artifacts or logs are clean.
- A development server pass presented as a production rollout pass, or an accepted risk recorded for one revision/environment applied to another deployment.

## Completion criteria

Secret/config roles, validated defaults, least-privilege consumers, lifecycle and expected versus observed runtime controls are explicit; rollout/repair/monitoring responsibilities are documented, and actual checks and unverified deployment/history locations reach the gate.

## Related references

- [configuration, deployment and recovery evidence](../../references/operations-recovery.md)
- [secrets and crypto guidance](../../references/primary-sources.md)
