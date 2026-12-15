# AI proposal contract 0.17 — local review

Base: released main0974c9d. Additive schemas and generated TypeScript/Dart models: bounded provider request, one-tool proposal, upfront provider/privacy disclosure and typed tool arguments. No new HTTP operation or service activation is introduced. Existing61operations remain.

Tools: clarify, find_clinics, find_slots, prepare_booking and read_schedule. No model execute/approved/HTML/URL/provider-override field. Opaque choice refs are resolved only by the authenticated backend. Request context and disclosure hashes support stale/privacy-change detection.

OpenAPI's x-tool-arguments registry owns per-tool argument schemas. The generator adds their strict one-of correlation to the portable runtime validator while clients use the portable envelope type; this avoids the Dart generator collapsing distinct argument objects into one variant. Generated files are not hand edited. All five argument shapes have a Dart round-trip regression check.

Validation: OpenAPI61operations; TypeScript build and portable package;64Node tests;29Dart contract tests; Dart analyzer clean. API branch's7proposal-review and3actual SQLite-backed domain-tool tests also use these validators. The generated Dart argument types have a regression check against union collapse.

This is an additive contract proposal, with no HTTP host or service activation. Consumers must use a reviewed immutable Git pin. Temporary local path overrides are for development only and must not enter published consumer manifests. Backend production host/pins are separate changes.

New mandatory RAG acceptance is separate: reviewed Bookwell gold dataset plus independent public retrieval comparison. This contract does not implement or pass retrieval, grounding, privacy-isolation or real-provider release acceptance.
