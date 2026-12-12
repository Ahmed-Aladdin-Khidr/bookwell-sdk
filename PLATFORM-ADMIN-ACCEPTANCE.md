# Platform administration acceptance

Separate feature from clinic ownership. Contract version 0.9 introduces private platform overview, bounded clinic and audit pages, and versioned clinic publication moderation. Implementations are not released by publishing the contract.

## Authority

- Every operation verifies the current Firebase identity with the existing live liveness verifier, including verified email, disabled/deleted user and token revocation checks. Missing/invalid identity is 401; verified identities outside the server's encrypted UID allowlist are 403.
- No privilege from clinic ownership, Google email, request fields, frontend visibility or a custom client role. Empty/unavailable allowlist denies access. Personal recoverable account only; no personal UID in public source or analytics.
- Admin eligibility is checked for every read and mutation, including after asynchronous reads. Ordinary account-write gating stays intact. Private responses use no-store and fixed safe errors; no patient records, contacts or provider secrets.

## Clinic moderation

- A pause hides the clinic from public directory/detail/availability and atomically prevents new bookings, including a booking racing the pause. Owner publication cannot override a pause. Existing appointment access, cancellation and care remain available.
- Expected version guards stale screens. Every committed update increments version and appends an audit entry atomically. Repeated identical request IDs return their original committed result without a second audit; changed input conflicts. Replaying an older successful request cannot undo a later moderation action.
- Reasons are fixed categories. Audit rows carry a server HMAC actor pseudonym, clinic ID, state, reason, version and timestamp. No raw Firebase UID, email, request body, arbitrary text, credentials or deletion endpoint. Persisted audit history cannot be mutated through the API.
- A platform pause does not rewrite owner publication preference; resuming restores eligibility only if the clinic is still owner-published and otherwise eligible.

## Clients and deployment

- Dedicated platform administration entry point, unavailable to ordinary clinic members. Logout, identity change or permission loss immediately clears private pages; late responses cannot repopulate them.
- EN/AR, RTL, 44px targets and enlarged mobile text. Explicit pause/resume review, meaningful reason selection, conflicts require refreshing the state. No automatic retry of an uncertain mutation with a new request ID.
- Per-platform categorical analytics for view/list/moderate/audit, failures/abandonment/durations and opt-out during pending responses. No clinic IDs, actor keys, contacts, input text or route values in events.
- Prove unauthorized/owner denial, allowlist revocation, liveness errors, bounded pagination, stale and concurrent writes, idempotency, audit atomicity, pause/book races, owner override prevention, no private projection leaks and existing-care continuity against real SQLite and HTTP adapters.
- Public account writes remain disabled until the full launch gate passes. Enabling administration requires verified personal UID configuration and deployed acceptance separately from normal account writes.
