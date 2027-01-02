# NAIQORA — how the code fits together

## Files
| File | What it is |
|---|---|
| `index.html` | the app: chat, photo and video tools, study and space screens, login |
| `features.js` | later features: search, planner, science, chat management, scam check, business helper, support, plan box |
| `patch.js` | very small live fixes |
| `vfx.js` | colour themes, living background (WebGL), touch sparks, the Appearance choices |
| `worker.js` | the server (Cloudflare Worker): AI, search, accounts, limits, plans, admin |
| `admin.html` | owner and team dashboard |
| `sw.js`, `manifest.json`, `version.json` | offline, install, update notice |
| `config.json` | server address, Google client ID, optional brand |
| `wrangler.jsonc` | Cloudflare deployment settings |
| `privacy.html`, `terms.html`, `sell.html` | public pages |
| `tests.mjs` | server tests with a fake database and fake AI |

No build step: upload the files and Cloudflare deploys. The Worker serves only the files in its `APP_FILES` list.

## Requests
The app sends `POST` with JSON to the Worker. `mode` chooses the job:

| mode | job |
|---|---|
| (none) | chat; streams when `stream` is set |
| `image`, `edit`, `prompt`, `vplan` | pictures and video plans (login needed for pictures and plans) |
| `auth_signup`, `auth_login`, `auth_google`, `auth_reset`, `auth_me`, `auth_logout`, `auth_delete`, `auth_status` | accounts |
| `auth_plan`, `auth_cancel_plan`, `auth_export` | plan and own data |
| `sync_put`, `sync_get` | chat backup |
| `track` | new-user and feedback notices |
| `ev`, `errlog` | feature counts, error text |
| `urlcheck`, `air` | link check, flights |
| `admin` | dashboard; needs `key`, then `action` |

## Database (D1; created by the server on first use)
`users, sessions, sync, logins, feedback, usage, events, plans, receipts, team, audit, blocked, fails, quota, guests, errlog`

Every user row is reached through the user's own session token; tables are separated by `uid`. Deleting an account runs `wipeUser()`.

## Roles (`NEED` in worker.js)
viewer 1: totals, usage (emails masked), errors, setup flags · support 2: sign-ins, users, feedback · manager 3: plans, block, receipts · owner 4: delete, team, audit, backup, restore.

## Security notes
- Keys are only in Cloudflare secrets. Nothing secret is in the repo.
- Passwords: PBKDF2-SHA256 with salt. Session tokens are stored hashed.
- Web search text is passed to the AI marked as untrusted; this lowers, but does not remove, prompt-injection risk.
- The admin page has a strict content security policy and writes all values as text.
- Backups are encrypted in the browser (AES-GCM, PBKDF2).

## Adding a feature
Put new screens in `features.js` (it has helpers on `window.NQ`). Add a server `mode` in `handle()` and a test in `tests.mjs`. Raise `web` in `version.json`, `BUILD` in `features.js`, and the cache name in `sw.js`.
