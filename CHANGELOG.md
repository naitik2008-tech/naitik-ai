## web 77 (2 Jan 2027)
Added (Settings → Appearance; code is in vfx.js)
- Living background drawn on the phone: black hole around the logo, aurora, galaxy, warp drive, or plain. It speeds up while the AI is working and sends out a ring of light when the answer arrives.
- Six colour themes. High / battery saver quality. Sparks where a button is pressed. Moving light ring around the logo, softer message and chip animation.
- The settings sheet turns see-through on that page so the choice is visible at once.
Battery: about 30 pictures a second, 12 after 45 seconds without a touch, stopped when hidden or covered; a slow phone gets a smaller, then a still picture. Reduced-motion setting is respected.
Fixed
- In the Light theme the top bar stayed dark and the name in it could not be read.

## web 76 (2 Jan 2027)
Fixed
- Long AI answers could be cut off silently: the 15 / 10 / 45 second limits now apply only to the wait for the answer to start. A stalled or length-limited answer is marked incomplete with a Continue button.
- An empty or broken reply from one AI model now moves on to the next one. Total waiting is limited to about the time the app itself waits.
- The Qwen backup model no longer puts its "thinking" text inside answers.
- Database indexes: admin lists and counts no longer read whole tables (D1 free plan limits rows read).
- A stranger's wrong password guesses from one connection no longer lock the real owner out (20 tries from many connections still do).
- New email accounts are limited per network per day. The link checker reads at most 200 KB of a page.
- On a very slow network the saved copy of the app opens after about 4 seconds.
- Copy button reports failure instead of failing silently; option chips are easier to tap.

## web 75 (1 Jan 2027)
Added
- Owner dashboard `admin.html`: sign-ins, users, stars and feedback (refreshes by itself), usage and estimated cost, errors, 50-question AI test, team roles, action log, encrypted backup and restore, demo with made-up data.
- Plans: free trial, Pro switched on by the owner, cancel, receipts; download all own data; delete now removes all records.
- "Do it / Teach me" buttons, scam check, business helper (replies, orders, appointments, follow-ups), support and star feedback, start card for new users.
- Backup AI model on Cloudflare when Gemini and Groq fail. Scanned PDFs are attached as page photos.
- `terms.html` (draft), `sell.html`, SETUP.md, CODE.md, LICENSES.md.
Fixed / changed
- Security headers; server errors no longer show internal details; web text is marked untrusted for the AI.
- Duplicate buttons under answers removed; action buttons no longer squeeze.
- Smaller logo and icon; black-hole opening plays once a day.
- `COMMERCIAL=1` turns off sources and models not allowed in paid use.
- Privacy page rewritten for what is now stored, including free-tier AI data use and the 18+ rule.

## web 74 (31 Dec 2026)
Added (all free, stored on the phone; code is in features.js)
- YouTube and Instagram buttons on the home screen, in the chat drawer and in Settings.
- Search everything: chats, notes, planner, quiz mistakes, tools, space objects, saved satellite list, flight lookup; recent searches and clear; arrow keys and Enter; Ctrl+K.
- Chats: rename, pin, folders, delete with confirmation, TXT and Markdown export. Pinned chats are not pushed out by the 40-chat limit.
- Answers: math shown as symbols, copy button on code, stop button, regenerate, simpler / shorter / more detail, share, "incomplete" notice.
- Science tools: unit converter, percentage, equations, matrix, statistics, graph, date, physics, chemistry.
- Planner: to-do, daily plan, study plan, notes, reminders (only while the app is running), focus timer, backup and merge-only restore.
- Satellite finder with orbit details, filters, saved list and recent searches. Flight and aircraft lookup (adsbdb.com) with source, time, history and favourites.
- Attached files: type, size, preview, remove one file; unsupported or oversized files are explained.
- Offline banner; typed text is kept when offline or after the app closes; jump to latest message.
- Home dashboard with sections that can be hidden. Better focus outline, reduced-motion support, narrow-phone header.
Fixed
- Privacy page pointed to the wrong YouTube handle.

## web 73
- The maker's personal name was removed from the app: header, AI instructions, video watermark and file names, sharing text, manifest and privacy page.
- The app is now also served by the server itself at https://naiqora.aiwords007.workers.dev/ (only the app's own files are served).
- The old address keeps working while OLD_ORIGIN is set in wrangler.jsonc.
- Logging in on a new phone or address now adds the cloud chats to the phone's chats; a new, small chat list no longer replaces the backup.
Tested with a fake server setup on a computer. Not tested on Cloudflare itself or on a phone.

## web 72
Fixed
- The ＋ menu lost every tool (only Photo and Camera stayed) after the first chat message.
- Character Studio showed "Play" and "Save video" before any movie existed.
- Video Editor printed the logo twice on videos made by this app (logo now starts switched off for them).
- Some English screens mixed in half-translated Gujarati; photo idea buttons now fill English text in English mode.
- The header line was cut off on narrow phones.
- The quiz share link pointed to a page that does not exist.
- Chinese, Japanese and Korean text is kept when a translation or script is asked for.
- Icon-only buttons now have names for screen readers.
Security and privacy
- Diagnostic pages are closed unless DIAG_KEY (12+ characters) is set in Cloudflare. The Telegram chat id is no longer accepted as a key.
- Privacy page: location and outside services described.
New (in features.js)
- Notebook: save answers, then make a quiz, summary or PDF from them.
- Search across all saved chats and notes.
- Quiz mistake practice that also works offline.
- Attached PDF or text file goes straight to quiz, summary, explanation or table.
- "Ask AI" on the space screens.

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
