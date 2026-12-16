# Booking approval and patient contact — release-one contract

Ahmed's latest16December2026 requirements supersede the earlier plan to defer staff approval: patients submit booking requests with a required contact phone and optional name; the clinic owner or Office assistant reviews and approves/rejects. AI booking on behalf of another patient remains release two.

SDK0.19 adds a typed Reception command, `canApproveBooking` capability hint, and distinct `pending_approval`/`rejected` states. Historical scheduled appointments remain scheduled. Office assistant uses the existing receptionist permission role; ownership is a separate server-controlled authority, never an invite-selectable owner grant.

New create requests require `confirmClinicApproval=true` and an international contact number. Optional names may be omitted or empty. This rejects old automatic-confirmation payloads rather than silently changing their meaning. Contacts are private appointment data and must stay out of AI context, URLs, screenshots containing real records, telemetry and logs. UI normalizes international/Arabic phone input before sending the canonical number; no phone/SMS verification is claimed.

The approval command contains only approve/reject and a stable intent ID. Clinic/appointment are route parameters; identity and membership come from verified server authentication. Runtime must recheck permissions, current state, slot/practitioner/clinic eligibility and patient revocation atomically. Approval is distinct from physical arrival confirmation; rejection releases the reserved slot. No approval tool is added to the AI registry.

Validation: OpenAPI62operations, generated TypeScript build/package,69Node tests,31Dart contract tests and clean Dart analysis. These prove contract/client behavior, not deployed role enforcement or full booking acceptance. API migration, implementation, web/native UI, design review and runtime checks remain required. This PR does not activate AI or publish an app.
