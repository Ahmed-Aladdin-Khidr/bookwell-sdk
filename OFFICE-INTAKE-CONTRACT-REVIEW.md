# Office intake and queue contract candidate

This contract describes the approved patient/office workflow. It does not activate endpoints, grant permissions, or publish the apps. Consumers must pin the reviewed immutable commit and implement/test tenant and role enforcement before release.

Patients reserve a time immediately with required reviewed name and canonical international phone. Office confirmation can happen in advance; physical arrival remains separate and requires the supplied phone. Office-only contact snapshots are excluded from patient/public responses, AI context and telemetry. Phone ownership is not SMS-verified during early access.

Owner/office-assistant commands cover confirmation, explicit rejection with manual phone follow-up, clinic-owned manual appointments/walk-ins, reviewed same-slot replacement and present-patient queue controls. A clinic-owned office record does not create or claim a Firebase identity. Queue revisions support stale-review rejection. Assigned practitioners retain clinical consultation authority. Server enforcement requires backend tests; schemas alone cannot prove authorization, atomicity or privacy.

The agent tool registry is unchanged. AI-assisted staff booking for another patient remains unsupported in this release; adding manual office endpoints does not make that AI case passed. Invitation behavior stays on the existing email-bound expiring/revocable link.

Validation on17December2026: OpenAPI validation, generated TypeScript build/package,69Node tests,31Dart contract tests and clean generated Dart analysis. Tests include required contacts, restricted command shapes, explicit replacement acknowledgements, source/revision round-trips and existing contract behavior. Backend/device acceptance remains pending. This replaces the unmerged pre-visit-approval prototype885ea72; it introduces no pending-approval status or compulsory pre-visit approval gate.
