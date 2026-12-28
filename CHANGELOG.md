## web 71
- Photos: when the server said "log in" or "daily limit reached", the app still made the picture with a public service. It now stops and shows the reason.

## web 70
- Satellites: shows how old the orbit data is; if CelesTrak cannot be reached, saved data up to 3 days old is used and marked OLD (before: it failed).
- Position accuracy was NOT checked against a reference.

## web 69
- Daily limit per person (25 photos, 200 chats; change with IMG_PER_DAY / CHAT_PER_DAY) to protect the free allowance.
- Requests larger than 8 MB are refused.
Tested with a fake server and database only.

## web 68
- Chat really sends 24 messages now (web 64 notes said so, but the app was still sending 16).
- Long PDFs: shows how many pages were read and warns when text was left out.
- Several text/PDF files are combined instead of replacing each other; warns when photo and file are mixed.
- Offline: the app opens without internet (chat and AI still need internet).
- Data retention: expired sessions, and error/guest rows older than 30 days, are cleared at sign-in.
- Added tests.mjs (node tests.mjs).
Tested with a fake server/database and desktop Chromium. Not tested on a real phone or real services.

## web 67
- Fixed garbled chat answers: when the server failed, the app silently used a weak public AI (shown as "backup"). Removed; the server error is now shown.

## web 66
- Owner gets a Telegram notice on signup/login (name, email, approximate city); stated on the login screen and in privacy.html.
- Added privacy.html.

# NAIQORA web 64

## Fixed / added
- New login screen: email login, create account, reset password, show password, clear error messages, "Not now".
- Google sign-in code (hidden until googleClientId + GOOGLE_CLIENT_ID are set).
- 10 free minutes without login (checked by the server); photos and video plans need an account.
- Removed the default diagnostic password; diagnostic pages need DIAG_KEY (or TG_CHAT).
- Security headers: nosniff, no-store, no-referrer.
- Account deletion also removes the failed-login record.
- Flights: an empty answer now tries the next source; radar refresh 35 s (was 20 s, over the hourly limit).
- Chat context 24 messages (was 16). Chinese/Japanese/Korean text is kept when asked for.
- Privacy text mentions flight-radar position and account data.

## Tested (mock server and database, desktop Chromium)
Guest rules, image needs login, Google token checks, account delete, old diagnostic password rejected,
login screen flow, home cards in 3 languages, JavaScript syntax.

## Not tested
Real phone, real Cloudflare/AI/flight services, real Google sign-in, Android APK.

## Still open
Full audit of the whole app, splitting index.html, OCR/PDF improvements, multiple attachments,
satellite accuracy check, performance work, offline support, automated test suite in the repo.
Known limit: a guest can get new free minutes by clearing browser data.
