# Bookwell API contract and clients

Versioned OpenAPI is the shared source for the independent Node-compatible backend, React and native Flutter clients. Initial scope is health, accounts and clinic creation; this is not the complete clinic API yet.

`npm ci && npm run validate` validates the YAML and authenticated operation identities. Generated TypeScript and Dart clients will be published as versioned source with a pinned OpenAPI Generator release. Consumers pin a reviewed tag/commit; never follow an unpinned default branch during release builds.

Feature modules own their UI and workflow state. Flutter uses Riverpod generation for typed asynchronous providers and explicit notifiers for mutation workflows. The contract describes network data; it does not invent booking, admission or deletion state machines. Generated files are not hand-edited. CI must regenerate and fail on drift before client publication.

The production server URL is planned, not deployed. Existing WordPress records require a verified migration before backend cutover.
