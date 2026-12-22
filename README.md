# 🪖 Operation Fit

A military-style calisthenics PWA built for consistent, low-impact training. Designed for 40+ athletes with physical limitations, but works for anyone.

---

## Features

### Workout Tracking
- **Weekly Schedule** — 7-day plan (Upper, Core/Lower, Full Body, Back/Cardio, Core/Mobility, 2× Rest)
- **Active Workout Mode** — Guided session with set dots, rest timer, exercise timer, and swipe gestures
- **Set Logger** — Tap dots to log individual sets; long-press a card to complete all sets at once
- **Resume anywhere** — Every set is saved the moment you complete it. End early, reload, or let the phone kill the app: reopening resumes the session, and **Continue Workout** picks up at the next unlogged set
- **30-Day Mission** — Progress tracked by workouts completed (not calendar days). Starting a new mission keeps your history
- **Streak Tracking** — Current, best, and total active days on the Progress tab. Scheduled rest days never break a streak; missing a training day does
- **Workout History** — Completed days marked on the weekly calendar

### Hands-Free Controls
When a workout session is active, you can advance without touching the screen:

**Voice commands** (say any of these while exercising):
| Command | Action |
|---|---|
| `done` `complete` `next` `finish` `rep` | Complete current set (or skip rest if resting) |
| `skip` `pass` | Skip the current exercise |

Voice recognition stays active throughout the session and auto-restarts between utterances. A status indicator in the top bar shows `🎙 listening` when active. On iOS, the browser may prompt for microphone permission on first use.

**Double-knock** (tap the back of your phone twice):
- Set your phone face-down on a bench or flat surface
- Give it two firm knocks with a knuckle within half a second
- The app logs your set — no screen touch needed
- A brief on-screen flash confirms the action was registered
- iOS users: tap **✊ enable tap** in the workout top bar once to grant motion permission (required by iOS)

### Rest Timer
- Configurable: **30s / 45s / 1 min / 1:30** — set it in Settings → Workout
- Animated breathing ring counts down; turns red at 10 seconds
- Audio chime at 3s warning and when rest ends
- Haptic feedback when transitioning back to exercise
- Tap **Skip Rest** or say `done` to jump straight to the next set

### AI Coach (requires API key)
- **Coach Chat** — Tap the orange chat button (bottom right) for a context-aware assistant. Knows your ailments, today's workout, streak, and mission week. Ask anything mid-workout.
- **Personalized Form Tips** — Open any exercise's demo modal; if you have ailment flags set, AI generates targeted cues for your specific limitations
- **Weekly Narrative** — Progress tab shows a coach-written summary once per day based on your actual completion data
- **Pre-Workout Brief** — Tap "Get coaching tips for today" on the Schedule tab before starting; AI reviews yesterday's workout and your limitations

See [AI Setup](#ai-setup) below to enable these features.

### Exercise Library
- 392 exercises across 14 categories, every one with step-by-step instructions and form cues — including the weighted alternatives used in gym mode
- **Competitor parity** — covers every exercise named in 17 published sources: 16 BetterMe articles (calisthenics plans and guides, the 21-day schedule, the 28- and 90-day programs, Wall Pilates, chair yoga, and somatic exercises) and a published 21-day calisthenics plan. Tai chi, which BetterMe's store listing advertises, is covered with the opening moves of the standard 24-form. Calisteniapp's public ~735-entry dictionary is partly covered (about 200 of its names map to our entries); bar-freestyle tricks, named combination sequences, one-arm lever / hefesto families, and most weighted/explosive/isometric sub-variants are deliberately left out. BetterMe's paywalled in-app catalog can't be checked. `src/__tests__/competitors.test.js` holds the name-by-name crosswalk and fails if any goes missing
- **Low-impact stays low-impact** — high-impact moves (burpees, jump squats, box jumps…) elite skills (levers, planche, human flag, muscle-up), and rings/kettlebell/barbell work live in three library-only categories. They are never scheduled or suggested as a substitute, and each high-impact move links to its low-impact version
- **Progression paths** — push-up, pull-up, dip, squat, glute/hinge, plank, abs, L-sit, handstand, back lever, front lever, planche, and human flag ladders. Any exercise on a path shows where it sits and lets you tap to the easier or harder step
- Search by name or keyword; filter by difficulty
- Tap any exercise anywhere (Today list, during a workout, workout summary, Library, rest-day preview) to open its details
- Bodyweight plans never include a move that needs equipment

| Category | Count | Scheduled |
|---|---|---|
| 💪 Push Variations | 23 | yes |
| 🤸 Pull & Row | 17 | yes |
| ↕️ Dips & Triceps | 9 | yes |
| 🔥 Core & Abs | 55 | yes |
| 🦵 Lower Body | 47 | yes |
| 🧍 Back & Posture | 16 | yes |
| 💨 Cardio & Conditioning | 20 | yes |
| 🧘 Mobility & Warm-Up | 40 | yes |
| ⚡ Power & Plyometrics | 13 | library only |
| 🏅 Skills & Statics | 78 | library only |
| 🏋️ Rings, Kettlebell & Barbell | 33 | library only |
| 🧱 Wall Pilates | 12 | gentle session |
| 🪑 Chair Yoga | 9 | gentle session |
| 🌬️ Somatic & Tai Chi | 20 | gentle session |

### Recovery & Safety
- **Recovery Warnings** — Automatic amber banner when the same muscle group was trained yesterday, or after 3+ consecutive training days. Dismissible per day.
- **Auto-swap for your joints** — Tell the app which joints are limited and it replaces every conflicting exercise with a safe one automatically (hand-picked substitute first, then the gentlest safe move in the category). Each swap is labelled and can be undone in one tap; turn the whole thing off in Settings
- **Ailment Badges** — With auto-swap off (or after an undo), conflicting exercises show an amber **Modify** badge with **Swap in** for the safer option
- **Warm-Up Callout** — Each training day surfaces a 2–3 min warm-up routine before the exercise list
- **Gentle guided sessions** — On rest days, start a 6-move Wall Pilates, Chair Yoga, or Somatic & Tai Chi session in the same guided runner. It logs as an activity, so it keeps your streak alive without counting as a mission workout
- **Rest Day Training** — On rest days, a "Do tomorrow's workout today" option appears using a fresh exercise rotation that won't repeat when the day actually arrives

### Progressive Training
- Exercises rotate weekly through the full library — you won't see the same set every Monday
- Difficulty scales by week: beginner exercises in weeks 1–2, intermediate/advanced in weeks 3–4
- Sets and reps follow the 4-week block (3×8 → 3×10 → 4×10 → 4×12). Weeks 3–4 add a real fourth set to log; rep targets scale from each exercise's baseline (a 3×5 pull-up becomes 4×6, not 4×12); timed holds keep their duration; 2-set mobility work is unchanged
- **Harder or easier steps** — if every set beat the target last time you did a move, today's card suggests the next step on that movement's progression path; if the reps came to 80% of the target or less, an easier one. It only suggests: **Swap in** applies it for today. Needs logged rep counts (sets ticked by hand don't count), and only looks at the current mission

### App & Platform
- **PWA** — Install to your home screen via your browser's "Add to Home Screen" option
- **Dark / Light theme** — Toggle in the top-right corner
- **Responsive** — Works on mobile, tablet, and desktop
- **Screen Wake Lock** — Screen stays on during active workout sessions
- **Earphone controls** — Next track = complete set (or skip rest), Previous track = skip exercise

---

## Getting Started

### Prerequisites
- Node.js 24 (see `.nvmrc`)
- npm 9+

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for production

```bash
npm run build
npm run preview
```

---

## AI Setup

AI features use the Anthropic API (Claude Haiku) through the official `@anthropic-ai/sdk`, loaded on first use.

1. Get an API key at [console.anthropic.com](https://console.anthropic.com)
2. In the app, open **Settings → AI Coach**, paste the key, and tap **Save**

The key is stored only in that browser's `localStorage` (`pt-api-key`). It is never read from build-time environment variables, so it is not in the JavaScript bundle and is safe to deploy to a public host. It is also excluded from backups, so you enter it once per device.

All AI features degrade gracefully — if no key is set, they simply don't appear.

---

## Backup & Restore

All data lives in the browser's `localStorage`. **Settings → Data** has:

- **Export backup** — downloads `pt-tracker-backup-YYYY-MM-DD.json` with all history, preferences, and caches (not the API key)
- **Import backup…** — replaces everything on the device with a backup file, after a confirmation. Damaged or unsupported files are rejected before anything changes, and a failed write restores the previous data

Use it to move between devices or as insurance against cleared browser data. The app asks the browser to keep its storage, reminds you to export every two weeks, and warns you if a save fails.

---

## Development

```bash
npm run dev     # dev server
npm test        # unit + integration tests (Vitest)
npm run lint    # ESLint
npm run build   # production build
npm run verify  # lint, test and build
```

`scripts/qa-tap-through.mjs` is a real-browser smoke test (headless Chrome, touch emulation) that taps through every screen and checks the page stays responsive — see the header of the file for how to run it. Run it before deploying; it catches browser-only failures the unit tests can't.

CI (`.github/workflows/ci.yml`) runs lint, tests, and the build on every push and pull request.

Conventions worth knowing:

- **Dates are local calendar days.** Always use `src/utils/dates.js` (`localDateStr`, `addDays`, …). Never `toISOString()` — that's the UTC day.
- **Sets per exercise come from the exercise** (`getSetCount(ex)`), which the weekly progression sets. Don't hard-code 3.
- **The accent colour is `var(--accent)`** in `index.css`.

---

## Weekly Schedule

| Day | Focus | Categories |
|---|---|---|
| Monday | Upper Body | Push, Dips & Triceps |
| Tuesday | Core + Lower | Core, Lower Body |
| Wednesday | **Rest** | — |
| Thursday | Full Body | Push, Pull, Lower, Core |
| Friday | Back + Cardio | Back & Posture, Cardio |
| Saturday | Core + Mobility | Core, Mobility |
| Sunday | **Rest** | — |

---

## Settings

| Setting | Options |
|---|---|
| Name | Text (used in greetings and coach prompts) |
| Age Range | Under 40 / 40–49 / 50–59 / 60+ |
| Rest Duration | 30s / 45s / 1 min / 1:30 |
| Physical Limitations | Shoulders, Lower Back, Knees, Wrists, Neck, Hips |
| Auto-swap flagged exercises | On / off (default on) |
| AI Coach | Anthropic API key (stored on this device only) |
| Data | Export / import a JSON backup |
| Restart Mission | Begins a new mission at week 1; history and streak are kept (tap twice to confirm) |
| Reset Progress | Clears all logged sets and completed days; keeps profile (tap twice to confirm) |

---

## localStorage Keys

| Key | Type | Description |
|---|---|---|
| `pt-completed` | `object` | `"YYYY-MM-DD:ExerciseName-setIndex"` → `true` or reps logged (local date) |
| `pt-mission-start` | `string` | ISO date mission began |
| `pt-completed-dates` | `string[]` | Local dates of completed workout days |
| `pt-activities` | `array` | Extra activities (walk, run, …) |
| `pt-theme` | `string` | `dark` or `light` |
| `pt-onboarded` | `string` | Set once the first-run flow is done |
| `pt-last-backup` | `string` | Local date of the last backup export |
| `pt-backup-snooze` | `string` | Local date the backup reminder was put off |
| `pt-session` | `object` | In-progress workout, for resume; cleared when it ends |
| `pt-swaps` | `object` | Today's manual exercise swaps `{ date, map }` |
| `pt-api-key` | `string` | Anthropic API key; never exported |
| `pt-prefs` | `object` | `{ name, ageRange, ailments[], gymType, restDuration }` |
| `pt-coach-history` | `array` | Last 20 AI Coach messages |
| `pt-form-tips:*` | `string` | Cached AI form cues, one per exercise; redone when the prompt changes |
| `pt-weekly-narrative` | `object` | Cached weekly progress narrative `{ date, profile, text }`; redone daily or on profile change |
| `pt-brief:*` | `string` | Cached pre-workout brief per day and prompt (pruned after 7 days) |
| `pt-warn-dismissed:*` | `string` | Per-day dismissal state for recovery warning (pruned after 7 days) |

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 (functional components + hooks) |
| Build tool | Vite 5 |
| Styling | Inline styles + CSS custom properties for theming |
| State | `useState` / `useReducer` / `useRef` |
| Persistence | `localStorage` |
| PWA | `vite-plugin-pwa` (Workbox, cache-first) |
| AI | Anthropic API via `@anthropic-ai/sdk` — Claude Haiku (model set in `src/utils/aiCoach.js`) |
| Tests | Vitest + Testing Library (jsdom) |
| Lint / CI | ESLint 9, GitHub Actions |
| Icons | `react-icons` (Feather + game icons) |

---

## Project Structure

```
pt-tracker/
├── src/
│   ├── App.jsx                     # Root — state, tab routing, derived values
│   ├── index.css                   # CSS variables (theme, --accent), focus styles, keyframes
│   ├── components/
│   │   ├── CoachChat.jsx           # AI Coach chat sheet
│   │   ├── CoachError.jsx          # Inline AI failure message
│   │   ├── StorageNotices.jsx      # Save-failure warning, backup reminder
│   │   ├── ErrorBoundary.jsx       # Crash screen with backup export
│   │   ├── ExerciseDemoModal.jsx   # Exercise demo + AI form tips
│   │   ├── Onboarding.jsx          # First-run flow
│   │   ├── Toast.jsx               # Streak notification toast
│   │   └── schedule/
│   │       ├── LogActivitySheet.jsx  # Log a walk / run / etc.
│   │       ├── PreWorkoutBrief.jsx   # AI tips for today
│   │       ├── RecoveryWarning.jsx   # Overlap / consecutive-day warning
│   │       └── RestDayView.jsx       # Rest day + make-up / train-ahead sessions
│   ├── data/
│   │   ├── exercises.js            # All exercises, ailments, category map
│   │   ├── exerciseDemos.js        # Step-by-step instructions per exercise
│   │   └── schedule.js             # Week schedule, progression, streak logic
│   ├── tabs/                       # Library, Schedule, Progress, Settings
│   ├── utils/
│   │   ├── aiCoach.js              # Anthropic client: API key, one-shot + streaming
│   │   ├── backupSchema.js         # Shape checks for imported backups
│   │   ├── dates.js                # Local-date helpers (the only place dates are formatted)
│   │   ├── radar.js                # Muscle-group balance scores
│   │   ├── exercise.js             # Set parsing, progression, completed-set log helpers
│   │   ├── rotation.js             # Weekly exercise rotation + gym mode
│   │   └── storage.js              # localStorage, backup/restore, cache pruning
│   ├── workout/
│   │   ├── ActiveWorkoutView.jsx   # Guided session UI (exercise/rest/done screens)
│   │   ├── sessionReducer.js       # Pure workout state machine (timestamp-based timers)
│   │   ├── useWorkoutSession.js    # Hook: persistence, timers, wake lock, media keys
│   │   └── useHandsFreeInput.js    # Voice + double-knock input
│   └── __tests__/                  # Vitest suites
├── .github/workflows/ci.yml
├── eslint.config.js
├── vite.config.js
└── package.json
```

---

## Roadmap

- [ ] Workout history browser — browse past workouts by week
- [ ] Volume charts — sets per category per week, trend lines
- [ ] Export to CSV
- [ ] AI-generated Phase 2 mission on 30-day completion

---

## License

Personal use only. Not intended for redistribution.

