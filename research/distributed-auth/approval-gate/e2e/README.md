# Passkey browser regression

The CI workflow runs the same standalone HTML used by the approval experiment
against the pinned public Kratos image. A Chromium virtual authenticator performs
real WebAuthn registration and sign-in; Kratos verifies both ceremonies and the
test checks the resulting active session and passkey method. Screenshots and a
recording are uploaded on every run. No secrets backend or real account is used.

Coverage: profile-to-credential transition (including Kratos's HTTP 400 UI), nested
registration options, credential encoding, required traits, enrollment session,
and a new sign-in after cookies are cleared. Browser exceptions fail the test.

This does not certify Safari/iOS, physical user verification, Cloudflare Access,
request approval, or Connect. Those remain separate integration tests.

CI installs Playwright in an isolated runner directory and creates a disposable
Kratos SQLite database, with generated test-only cookie/cipher keys. The harness
removes its owned container at exit. Run this browser stack in CI, not locally.
