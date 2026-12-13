# Push notification contract — MVP

Authenticated installation registration supports standards-based web/PWA push and Android FCM. Native iOS public APNs distribution is outside the free release; supported iPhone Home Screen PWA push uses web registration. Every new subscription requires explicit permission. Decline/unsupported devices retain the in-app inbox.

Endpoints and delivery tokens are private capabilities: encrypt at rest; never return them from status projections, place them in URLs or log/track them. Keep service-account and VAPID private keys in server encrypted secrets. The server must validate HTTPS provider host/path allowlists, decoded P256/auth keys, versioned commands, account ownership, conflicts across users/devices and bounded limits. Generic lock-screen messages reveal no clinic/patient/appointment details. Opening the app reauthorizes the inbox.

Logout must remove the OS subscription/token and unregister the matching account installation. Rotate/refresh safely; failed delivery invalidates only the matching endpoint/version, not a newer registration. Durable bounded retries must recheck current recipient eligibility before dispatch. Self-test requires explicit action and rate limiting; queued is not a delivery receipt.

This PR adds only contract, generated clients and validators. Backend encryption/dispatch, actual provider credentials, web/native permissions/settings, logout cleanup, live delivery and all-platform analytics remain separate acceptance work. No production flag, subscription or delivery is enabled by this contract.
