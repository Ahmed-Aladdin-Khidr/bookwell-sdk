# Historical implementation snapshot — superseded14December2026

This is the pre-launch README preserved for technical history. Its prototype, disabled-production, pending-feature and old-domain statements are historical, not current setup or release status. Use the repository root README and current source/configuration.

# Bookwell API contract and clients

Versioned OpenAPI is the shared source for the independent Node-compatible backend, React and native Flutter clients. The contract covers accounts, private clinic workspaces, staff invitations, public clinic listings, availability, booking, reception, queue, notifications and scheduled video. Consumer implementation and deployed launch acceptance remain separate gates.

`npm ci && npm run validate` validates the YAML and authenticated operation identities. TypeScript Fetch and Dart Dio clients are generated with OpenAPI Generator7.28.0. Run `npm run generate`; CI builds both clients and rejects generated-source drift. Generated clients are published as reviewed Git source. Consumers pin a reviewed tag/commit; never follow an unpinned default branch during release builds.

Feature modules own their UI and workflow state. Flutter uses Riverpod generation for typed asynchronous providers and explicit notifiers for mutation workflows. The contract describes network data; it does not invent booking, admission or deletion state machines. Generated files are not hand-edited. CI must regenerate and fail on drift before client publication.

The independent API is deployed at https://api.booking.aladdinpop.com/v1 on a free Cloudflare Worker with dedicated D1 storage. Account writes remain disabled until identity and WordPress-record migration acceptance. A contract addition does not by itself deploy or activate a feature.

The three Dart templates are overrides of OpenAPI Generator7.28.0: the pubspec targets the pinned Dart3.12 SDK and compatible copy-with tooling; the API template suppresses only generator-produced unused imports, removing redundant per-import ignores. Generated API files are never edited directly. Client contract tests cover typed Arabic account round trips, unknown role rejection, bearer propagation and authorization errors. Generated Dart serializer files and dependency locks are committed for reproducible Git consumption.

React and Node consumers import `@aladdin/bookwell-contract/client` from the pinned Git dependency. The committed ESM bundle and TypeScript declarations require no consumer-side generation or install scripts. After regenerating the contract, run `npm ci --prefix clients/typescript`, `npm run package:client` and `node --test`; CI repeats packaging and rejects artifact drift. Flutter consumes `clients/dart` from the same reviewed commit.

New clinic memberships use the generic `practitioner` role across medical specialties. The legacy `dentist` wire value remains readable for existing WordPress memberships during an explicit migration; it must not be used to limit clinic types or confer permissions from the client.

Version0.3 adds owner-scoped staff/invitation contracts, bounded pagination, verified-email acceptance and revocation. Private invitation tokens belong only in authenticated request/response bodies and share-link fragments; metadata lists never include them. Invitation creation sends no email. Server authorization, atomic acceptance and offboarding replay protection must be verified in the backend before enabling the feature.

Use `npm run verify:clients` for the same complete verification path locally and in CI. It enters the correct TypeScript/Dart directories, regenerates source/validators, packages the client and runs all wire tests. Local Flutter SDKs can supply `BOOKWELL_DART_BIN=/path/to/flutter/bin/dart`; CI uses its pinned Dart on PATH. The final CI step still rejects generated-source drift.

## Public directory contract (0.4)

Anonymous directory reads use deliberately separate public summary/profile projections. New workspaces remain private; only an owner can publish or withdraw listing settings. Publishing requires an explicit complete public profile and consent; contact fields are never inherited from account/staff records. Withdrawing can retain an owner-only draft. Server business rules enforce publication prerequisites in addition to generated structural validation.

English/Arabic fields, bounded specialty/location filters and12-item default pages support mobile clients. The contract invents no availability/verification badges and exposes no appointments, memberships, staff emails or patient identities. Implementation and UI acceptance are separate feature PRs; contract generation alone does not make a clinic discoverable.

Discovery analytics vocabulary (contract0.5): directory, public-profile publication and team/invitation actions use fixed categories. Events cannot include clinic IDs/slugs, invitation tokens, specialty/filter values or contact information. The API collector must deploy this schema before clients emit the new categories. Public browsing never creates a Firebase guest identity.

Contract version updates have one source: edit `info.version` in `spec/openapi.yaml` and run `npm run generate`. The generator synchronizes root package/lock and TS/Dart generator metadata before generating clients. It never changes unrelated dependency versions. Run `npm run verify:clients` and review generated drift before publishing a focused PR.

## Appointment availability (0.6)

Owners and practitioners can create explicitly labelled clinic/video slots. Owners may assign current practitioners; other practitioners manage only their own slots, while receptionists can inspect clinic availability. Public browsing lists upcoming open slots only for published clinics, with separate projections excluding staff account IDs, patient fields and booking records. Every instant is an exact UTC epoch millisecond number; clients display it in the clinic timezone. Bounded chronological cursor pagination supports mobile loading.

Creation needs explicit consent, a stable idempotency key and a5–180minute duration in5minute steps. Server rules additionally enforce the90day horizon, active clinic membership, cross-clinic practitioner overlap protection and atomic authorization in writes. Cancelling a booked slot conflicts; patient booking/cancellation is a separate feature. Shared structural validators cannot establish those storage/state guarantees. New availability analytics categories must be deployed to the collector before client instrumentation is enabled.

## Patient booking contract (0.7)

Verified patients can book deliberate public availability with an explicit clinic-profile/contact access consent and stable request ID, then list, inspect or cancel only their own appointments. Patient identity, roles, clinic/practitioner selection and instants are server-derived, never submitted as replacement fields. The backend must atomically claim a slot, reject overlapping active patient appointments and add only missing patient membership without replacing staff roles. Matching retries return the original current record, including a cancellation; they never reopen it.

Patient responses contain a deliberate public clinic/contact snapshot and clinician labels, not internal workspace names, staff contacts or patient identifiers. Withdrawal from public discovery preserves an existing patient's appointment and necessary clinic contact. A current practitioner-availability flag exposes the need to contact the clinic for handover without erasing history. Creation yields scheduled status; physical arrival confirmation, clinic queue and consultation transitions are separate feature implementations. The shared status vocabulary is declared now so both clients can read later workflow transitions consistently.

The new structural validators and TS/Dart wire tests establish only payload/authentication boundaries. Real SQLite concurrency/ownership/revocation/cancellation tests, both consumer interfaces, analytics and runtime acceptance are required before release. Production account writes remain disabled; contract publication is not booking activation.

Public slot detail (0.7.1) lets a client reload the exact selected time after authentication, even when it came from a later availability page. It returns only the same deliberately public slot projection as listing, with no bearer/guest identity. The backend must apply identical publication, current-practitioner and upcoming-open guards. This avoids arbitrary page scans and unverified timing/clinician labels in URL-carried booking intents.

Arrival contract0.8 separates a patient's arrival request from receptionist/owner confirmation. A request does not change scheduled status; check-in records the first staff timestamp. Both require deliberate present=true input, server identity/role/clinic-local-day checks and idempotent timestamps. Private staff schedule pages include minimum consented contact details only for owners/receptionists or a practitioner's own appointments. Public availability and future queue projections never include the staff response. Video admission remains separate. This contract does not activate the backend or publish clients.

## Platform administration contract (0.9)

A separate Platform API defines current admin access, aggregate overview, bounded clinic/audit pages and versioned, idempotent clinic publication moderation. Authority comes from a server-held allowlist of live verified Firebase UIDs, never clinic ownership or client claims. Pausing must atomically block discovery/new bookings while preserving existing patient care, and every change must have an audit entry. Generated clients and strict validators contain no patient contacts or provider secrets. See PLATFORM-ADMIN-ACCEPTANCE.md for implementation and launch evidence requirements; publishing this contract does not enable administration or production account writes.

## Live queue and clinic consultation contract (0.10)

Public queue reads expose only current clinic-day physical counts, without names, IDs or booking lists. Verified patients can privately read their own position in the assigned clinician queue; arrival requests alone do not join it. Position is not a promised waiting time. The contract specifies15second foreground refresh with background suspension, bounded retries and stale-state feedback.

Separate confirmed start/complete operations belong only to the current assigned practitioner, not reception or ownership alone. The backend must enforce one simultaneous consultation per clinician across clinics, immutable first timestamps, live authorization, atomic races and no backward transitions on retries. Video admission remains separate. Generated clients and validators prove wire boundaries only; see QUEUE-ACCEPTANCE.md for backend/client/runtime/analytics launch evidence still required.

Staff response compatibility0.10.1 adds optional `canManageConsultation`, computed by the server from the viewer's current practitioner membership and appointment assignment. Missing means false. Owners/receptionists must not infer this access from ownership, clinician display names or a client role. The capability is a UI hint, not mutation authority; transitions always recheck live server permissions and state. Patient/public responses and transition request bodies never carry it.

Live staff projection0.10.2 adds authenticated getStaffClinicQueue: bounded current-day arrival requests/confirmed waiting and all ongoing physical consultations, including overnight sessions. Owners/receptionists see clinic contacts; other practitioners see only their assigned patients. The separate arrivalRequests count is private and never inflates public confirmed waiting. Per-page totals and contact rows share one database snapshot. In-consultation, checked-in and unconfirmed requests form stable cursor groups. No contact/identifier/cursor data belongs in analytics or browser navigation.

Notification inbox0.11 adds live-recipient `/me/notifications` and explicit idempotent read acknowledgement, with bounded private projections and generated TypeScript/Dart clients. Categories are translated by clients; no free-form messages, patient contacts, external URLs or clinical notes. `NOTIFICATIONS-ACCEPTANCE.md` defines transactional event generation, current-access guards and client/analytics/runtime gates. This contract alone does not implement email/push delivery or activate production accounts.

## Video inbox events (0.13)

`video_requested` is a private update for the currently assigned clinician; `video_admitted` tells the patient they may join. Neither event starts devices or grants media access. They reuse the bounded inbox/read-acknowledgement and reauthorized appointment navigation contract. No session IDs, join URLs, SDP, ICE, contact details or free-form message fields are added. Each accepted session may produce its own event; mutation retries must not duplicate it, and migration must not invent historical events.

Deploy compatible React/native consumers before the backend begins producing the new enum values. This contract does not implement push delivery or on-demand calls. Both remain separate required work, and account activation stays gated.

## Clinician-owned Calendly connection (0.14)

The generated settings/begin/complete/disconnect contract separates Firebase identity from the provider browser callback and never exposes provider tokens or patient data. General account calls remain bearer-only; only explicit integration operations opt into the short-lived browser binding. See CALENDLY-CONNECTION-ACCEPTANCE.md for replay, scope, callback, consent, analytics and backend/client acceptance still required. This contract does not implement automatic patient mirroring or register a provider app.

CI restores the exact pinned OpenAPI Generator JAR after npm ci, using its generator release as the cache key. Client/contract version changes do not force a new download of the same generator. A cache miss still uses the original official download; no mirror, alternate client identity or unbounded retry is used. Both generated-client checks and drift rejection remain required.
