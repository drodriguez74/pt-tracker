# Operation Fit

Client-only React PWA. No backend; all data is in the browser's localStorage.

## Commands
- `npm ci`, `npm run dev`, `npm test`, `npm run lint`, `npm run build`
- Run `npm run verify` (lint, test, build) before calling work done.
- Node version is in `.nvmrc`.
- `scripts/qa-tap-through.mjs` is a manual real-browser smoke test; see its header.

## Layout
- `src/workout/`: session state machine (keep the reducer pure; pass `now` in)
- `src/utils/`: logic. `src/data/`: exercise library and schedule
- `src/tabs/`, `src/components/`: UI

## Invariants
- Calendar days are local `YYYY-MM-DD` via `utils/dates.js`. Never use `toISOString()` for a day.
- A workout belongs to `session.date`, not the current date.
- Set counts come from `getSetCount(ex)`. Never hard-code 3.
- Exercise names are storage keys. Renaming one needs a migration.
- Every exercise needs an entry in `data/exerciseDemos.js`.
- Library-only categories are never scheduled or suggested.

## UI
- Colours come from the tokens in `src/index.css` (both themes). For see-through versions use `tint()` from `utils/tint.js`; never append hex alpha.
- Orange is the accent, each training day has its own colour (`data/schedule.js`), green means done.
- Controls are at least 44px; reading text is 13px or more, in sentence case.

## Data and secrets
- Write through `writeStorage`/`saveStorage` in `utils/storage.js`, so failures are shown to the user.
- Validate anything loaded or imported before using it.
- A new or changed storage key needs its check in `utils/backupSchema.js`, or imports may reject or miss it.
- Never read API keys from `import.meta.env`, and never log them.
- Keep the storage-key table in `README.md` current.

## AI features
- All API calls go through `utils/aiCoach.js`.
- Cache keys should include every input that changes the advice.
- Never show advice generated for a different exercise.

## Testing
- Each bug fix gets a regression test.
- Use fake timers and a fixed date for date-dependent tests. No network calls.
