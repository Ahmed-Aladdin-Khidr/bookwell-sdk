# Multiple public clinic phone numbers

Additive0.19.1 contract over office-intake SDK PR34. Existing publicPhone stays the primary public number. Optional additionalPublicPhones stores up to four additional owner-published clinic numbers, also supported in new appointment contact snapshots. Existing profiles and snapshots without the field remain valid. An empty array explicitly clears the extra numbers; absence on an older owner write means preserve the previously saved extras in the API implementation.

This contract changes no account/patient contact field, model permissions or AI tool. Public numbers must come only from the clinic's deliberate publication settings, never staff/patient account phone fields. Backend preservation, owner-only writes and EN/AR patient call controls require separate implementation/verification before release.

Validation: canonical OpenAPI validation, generated TypeScript build/package,71Node tests,32Dart contract tests and clean generated Dart analysis. UI and production release remain pending.
