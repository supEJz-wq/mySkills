---
name: backend-integrations
description: Secure backend outbound APIs, URL fetching, callbacks, webhooks and provider side effects. Use for integrations, SSRF-prone destinations, signature/replay handling and bounded retries; do not trust provider data automatically.
---

# Backend Integrations

## Purpose

Own external-service contracts, credential use, outbound destination policy, callback authenticity, retry/replay and reconciliation behavior.

## When to activate

Use for provider APIs, URL fetchers/proxies, redirects, webhook receivers, email/payment/SMS integrations or third-party data consumers.

## Scope and boundaries

[Business-logic-validation](../business-logic-validation/SKILL.md) owns local state transitions; [database-design](../../../database-design/SKILL.md) owns durable atomicity; [backend-deployment-operations](../backend-deployment-operations/SKILL.md) owns egress/network controls; [authentication-authorization](../authentication-authorization/SKILL.md) owns workload/caller identity; resource admission is shared with [backend-performance](../backend-performance/SKILL.md).

## Workflow

1. Inspect endpoints, SDK/version, provider contract, credentials, DNS/proxy/egress path, callback handler and service sandbox availability.
2. Define trusted destinations/protocols/ports, data schemas, auth/signature rules, time/size/cost bounds and failure/retry/idempotency semantics.
3. Implement outbound policy using a vetted URL parser, destination validation and network controls; consider resolution/connect-time mismatch, address families and redirects at each hop.
4. Verify webhook signatures on the provider-specified original bytes and timestamp/context with supported libraries; deduplicate event/effect identities durably and handle reordering.
5. Test contract errors, bounded timeouts/retries, invalid/replayed callbacks, duplicate deliveries and local/provider partial failure with deterministic mocks or authorized sandboxes; reconcile uncertain side effects.

## Implementation rules

- Prefer destination allowlists when business needs permit. Naive hostname regexes or a single pre-resolution IP check do not establish SSRF resistance; redirects and DNS changes can alter the destination.
- Keep sensitive network destinations and cloud metadata protected by actual egress policy. Ordinary tests use controlled resolver/transport fixtures; do not probe real internal or third-party hosts.
- Do not blindly retry non-idempotent external actions or assume a timed-out/aborted request had no effect. Reconcile through provider-supported identifiers/state.
- A valid signature proves the configured authenticity check, not entitlement to apply arbitrary tenant/order/amount fields. Match event state to the authoritative business record.

## Common failure modes

- Accepting a parsed/re-serialized body for a raw-body signature protocol.
- An event marked processed before its durable business effect, or a retry sending duplicate charges/messages.

## Completion criteria

Outbound/callback trust and resource boundaries are implemented and checked, duplicate/replay/error/uncertain-effect paths are evidenced, and real-provider versus mock evidence is labeled.

## Related references

- [SSRF/webhook/file scenarios](../../references/integration-upload-boundaries.md)
- [durable idempotency/outbox decisions](../../references/data-integrity-patterns.md)
