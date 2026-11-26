---
name: file-upload-security
description: Secure backend upload, processing, import/export and download boundaries, storage authorization and resource limits. Use for files, archives or document/media processors; client validation and MIME headers alone are insufficient.
---

# File Upload Security

## Purpose

Own file admission, processing isolation, storage access and authorized download/export behavior.

## When to activate

Use for upload/download/import/export, archives, media/doc processing, object-store links and user-controlled file paths.

## Scope and boundaries

[Input-validation-output-encoding](../input-validation-output-encoding/SKILL.md) owns ordinary metadata/schema; [authentication-authorization](../authentication-authorization/SKILL.md) owns caller/resource access; [backend-integrations](../backend-integrations/SKILL.md) owns remote fetching; [backend-deployment-operations](../backend-deployment-operations/SKILL.md) owns sandbox/service permissions; [backup-recovery](../../../database-design/skills/backup-recovery/SKILL.md) owns retention/deletion.

## Workflow

1. Trace file source and metadata through admission, temporary storage, scan/transform/parser, final storage, asynchronous work and retrieval.
2. Define supported content, authenticated permission/quota, actual size/count/decompressed/complexity limits, quarantine/rejection policy and lifecycle.
3. Use server-generated storage identity, safe path resolution and constrained access. Treat filename, extension, declared content type and archive entries as untrusted.
4. Isolate parsers/transformers with least privilege, patched versions, time/memory/concurrency budgets and suitable network/filesystem restrictions. Serve active/untrusted content safely according to its actual type/use.
5. Test harmless unsupported content, oversized metadata/body limits, traversal/archive entry handling, scan failures, direct unauthorized downloads, link scope/expiry and cleanup using synthetic fixtures.

## Implementation rules

- Content inspection and extension/media-type policy are complementary; one header/signature check or antivirus scan does not prove safe content.
- Prevent archive path escape, symlink escape and decompression amplification at extraction; assess final resolved destinations and processor behavior.
- Signed links are bearer capabilities: restrict method/resource/expiry, prevent unintended sharing/cache exposure and decide how revocation/authorization changes affect issuance and use.
- Do not fetch attacker-controlled remote content as an upload convenience without the outbound URL/egress policy. No malware, huge archive or live external target is needed for ordinary verification.

## Common failure modes

- Publicly readable uploads by default, trusting client paths, processing before permission/size checks or bypassing quarantine on scanner outage.
- Testing only upload rejection while download/export bypasses tenant isolation.

## Completion criteria

Admission, processing, storage and retrieval enforce the intended access/resource/lifecycle policy with relevant safe negative checks and explicit gaps.

## Related references

- [file and outbound boundary examples](../../references/integration-upload-boundaries.md)
