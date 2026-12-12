# Live queue and physical consultation acceptance

Contract0.10 defines new operations; it does not activate a queue service or publish an app. Keep queue, notification and video feature releases separate. No guest Firebase identities.

## Projections and day boundaries

- Public GET /directory/{slug}/queue returns only current clinic-local-day physical waiting/in-consultation totals and server generation time. No names, contacts, appointment IDs, patient lists, per-person tickets or medical records. Only current owner-published/non-paused clinics; the same publication guards as directory/availability apply.
- Private GET /me/appointments/{id}/queue requires current live verified ownership. Existing care remains readable after withdrawal/pause. Others' records are404. Role/identity changes discard late results and private cached UI immediately.
- Public counts are clinic-wide; own position is within the assigned clinician's queue on the appointment's clinic day, ordered by first staff check-in timestamp then appointment ID. Patient arrival requests alone never join the queue. Position is null before check-in, after consultation starts, in terminal states, outside the appointment day or during clinician handover. Do not present the position as a promised waiting time.
- Clinician-in-consultation is a boolean, never another patient's identity. Counts and own position come from one consistent database snapshot. DST/UTC midnight, cross-clinic clinicians, cancellations, offboarding, identity tombstones and platform pause races need real SQLite tests. Queue status vocabulary must stay compatible with PatientAppointment.

## Consultation transitions

- Only the current assigned practitioner can start/complete a physical consultation. Reception and owner privileges alone cannot grant clinical transitions. Recheck membership, patient/practitioner liveness and assignment in the atomic write, not just in a preceding read.
- Start requires a same-clinic-day physically checked-in appointment. No simultaneous consultation for a clinician, including another clinic; an atomic constraint must prevent racing starts. Complete requires an existing owned in-consultation record; an overnight session can still finish.
- Confirmation bodies are exact boolean consent objects. No client status, actor/patient IDs, replacement clinician, notes, diagnosis or timestamps. First started/completed timestamps are immutable. Matching retries return current state; later completed/cancelled records never move backwards. Unknown/ineligible transitions return safe conflicts/permissions.
- Immutable transition timestamps and any active-clinician uniqueness field need an additive migration that preserves existing bookings, check-in/cancellation triggers and timestamps. Do not fabricate historical completion times.

## Client freshness and analytics

- First release uses explicit foreground polling with server refreshAfterSeconds15, bounded timeouts, visibility/background suspension, cancellation on navigation/UID change and backoff on failures. Show updated time and a clear stale/error/retry state; do not label stale data as current. Refresh when returning to foreground. No persistent private queue cache.
- Public browsing is bearer-free; private ownership uses the generated client with current identity. No raw paths, IDs, provider errors, contacts, positions or health data in analytics. Measure fixed view_queue/refresh_queue/start_consultation/complete_consultation actions, outcomes, duration, abandonment and opt-out during pending reads/writes on web, Android and iOS.
- EN/AR/RTL, screen-reader live updates without repetitive announcements,44px controls, enlarged text, reduced motion and independent mobile/desktop performance checks. Do not jump scroll/focus on every refresh or erase useful UI during transient failures.
- Public release needs API SQLite/HTTP/security acceptance, actual React browser/mobile gates, both Flutter emulators, deployed privacy/analytics acceptance and full launch readiness. Notifications and video admission remain pending separate implementations.

Staff UI access0.10.1: the optional `canManageConsultation` flag is server-computed from the current viewer's practitioner membership/assignment and clinician availability. Missing is false. This lets an owner viewing all appointments distinguish their own clinical work without exposing internal clinician IDs or guessing from names. Show physical transition controls only for a clinic appointment with this flag true and the appropriate state. The flag grants no server authority and must never be submitted in transition bodies or analytics.

Private live presence0.10.2: staff need current unconfirmed arrivals, confirmed waiting and ongoing/overnight sessions without scanning the daily appointment planner. getStaffClinicQueue returns a bounded private StaffClinicQueue page and separate arrivalRequests count. Unconfirmed requests never enter public waiting counts. Owners/receptionists can inspect clinic contacts; other practitioners see only current assignments, with capability hints. Per-page totals and rows share one snapshot; permission change after reading discards everything. Clients refresh only while the view is foreground, replace stale private rows (including revocations), keep pagination bounded, and preserve focus/scroll without unnecessary resets. Pending requests require deliberate receptionist presence confirmation; clinical start/complete still belong only to the assigned practitioner.
