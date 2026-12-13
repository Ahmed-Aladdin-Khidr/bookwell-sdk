# Calendly connection contract acceptance

Contract0.14 is the shared wire boundary for clinician-owned connection settings, not completed provider integration. Current private scope requires a verified Firebase clinician and server-side clinic membership. Owner/receptionist rights alone never authorize another user's connection. No provider secret, access/refresh token, code, state, verifier or patient data may appear in account projections, command fields or analytics.

Begin and complete are the only app operations that intentionally opt into exact-origin credentialed browser requests for a __Host-bookwell_calendly Secure/HttpOnly/SameSite=Lax short-lived binding (Path=/, no Domain attribute). General account routes remain bearer-only. Provider callback navigation cannot carry Firebase bearer identity: state plus browser binding may only stage an encrypted code. It redirects to the exact branded app without identifiers/codes/state. Fresh bearer authentication and explicit connection confirmation are still required before server-side exchange/persistence. A redirect alone is never successful sign-in or connected status.

The generated browser-callback method is documentation/wire coverage only: neither Flutter nor React should call it to log in or transport codes. Native integration management uses the normal external browser, never an embedded OAuth WebView. Actual browser handoff/cookie/CSRF/referrer protections require separate integration acceptance.

Disconnect immediately disables local use. revocationPending describes outstanding provider cleanup honestly; replayed requests must not reactivate a connection or duplicate token exchanges. Optimistic version checks prevent stale disconnects from removing a newly established connection. Encrypted connection persistence, serialized refresh rotation, retry/uncertain-delivery handling and short-lived attempt cleanup remain backend requirements.

Categorical clinician_integrations screen/action events cover settings, connect, complete and disconnect; never include provider email/name, clinic/actor IDs, URLs, scopes, codes, state or raw errors. DNT/GPC/opt-out apply. Per-platform actual emitted-and-received analytics remain release gates.

This feature intentionally does not introduce automatic patient mirroring, event-type selection or webhook delivery; those require an independent consented outbox/quota contract and actual provider tests. Register only a personal-owned sandbox app until the full connection flow is verified. No invitation or booking is authorized by the connection contract.
