import { getExerciseSeconds, getSetCount } from "../utils/exercise";

// Pure workout state machine. All timing is timestamp-based (`now` is passed
// in with each action) so timers stay correct when the tab is throttled or
// the phone is locked.

export const initialState = {
  phase: "idle",            // idle | exercise | resting | done
  exercises: [],
  exerciseIdx: 0,
  setIdx: 0,                // index of the set about to be performed
  setsDone: [],             // sets completed per exercise
  restEndsAt: null,
  restTotalSeconds: 60,
  restSecondsLeft: 60,
  exerciseEndsAt: null,     // only for timed holds
  exerciseSecondsLeft: null,
  startedAt: null,
  skipped: [],
  date: null,               // local day the session started
  label: null,              // title for sessions that aren't the day's plan
};

const secondsUntil = (endsAt, now) => Math.max(0, Math.ceil((endsAt - now) / 1000));

function enterExercise(state, exerciseIdx, now) {
  const secs = getExerciseSeconds(state.exercises[exerciseIdx]);
  return {
    ...state,
    phase: "exercise",
    exerciseIdx,
    setIdx: state.setsDone[exerciseIdx] ?? 0,
    restEndsAt: null,
    restSecondsLeft: 0,
    exerciseEndsAt: secs !== null ? now + secs * 1000 : null,
    exerciseSecondsLeft: secs,
  };
}

/** Next exercise after `fromIdx` that still has sets left, or -1. */
function nextIncomplete(state, fromIdx) {
  for (let i = fromIdx + 1; i < state.exercises.length; i++) {
    if ((state.setsDone[i] ?? 0) < getSetCount(state.exercises[i])) return i;
  }
  return -1;
}

export function reducer(state, action) {
  const now = action.now ?? Date.now();

  switch (action.type) {
    case "START_WORKOUT": {
      const exercises = action.exercises;
      if (!exercises?.length) return state;
      const rest = action.restSeconds ?? 60;
      let setsDone = exercises.map((ex, i) => Math.min(action.setsDone?.[i] ?? 0, getSetCount(ex)));
      let first = setsDone.findIndex((n, i) => n < getSetCount(exercises[i]));
      if (first === -1) {
        // Everything already logged — treat as a fresh repeat.
        setsDone = exercises.map(() => 0);
        first = 0;
      }
      return enterExercise({
        ...initialState,
        exercises,
        setsDone,
        restTotalSeconds: rest,
        startedAt: now,
        date: action.date ?? null,
        label: action.label ?? null,
      }, first, now);
    }

    case "COMPLETE_SET": {
      if (state.phase !== "exercise") return state;
      const { exercises, exerciseIdx } = state;
      const setsDone = [...state.setsDone];
      setsDone[exerciseIdx] = (setsDone[exerciseIdx] ?? 0) + 1;
      const next = { ...state, setsDone };

      const moreSets = setsDone[exerciseIdx] < getSetCount(exercises[exerciseIdx]);
      const nextIdx = moreSets ? exerciseIdx : nextIncomplete(next, exerciseIdx);
      if (nextIdx === -1) {
        return { ...next, phase: "done", setIdx: setsDone[exerciseIdx], exerciseEndsAt: null };
      }

      const rest = action.restSeconds ?? state.restTotalSeconds ?? 60;
      return {
        ...next,
        phase: "resting",
        exerciseIdx: nextIdx,
        setIdx: setsDone[nextIdx] ?? 0,
        restEndsAt: now + rest * 1000,
        restTotalSeconds: rest,
        restSecondsLeft: rest,
        exerciseEndsAt: null,
        exerciseSecondsLeft: null,
      };
    }

    case "TICK": {
      if (state.phase === "resting") {
        const left = secondsUntil(state.restEndsAt, now);
        if (left <= 0) return enterExercise(state, state.exerciseIdx, now);
        return left === state.restSecondsLeft ? state : { ...state, restSecondsLeft: left };
      }
      if (state.phase === "exercise" && state.exerciseEndsAt !== null) {
        const left = secondsUntil(state.exerciseEndsAt, now);
        return left === state.exerciseSecondsLeft ? state : { ...state, exerciseSecondsLeft: left };
      }
      return state;
    }

    case "SKIP_REST":
      if (state.phase !== "resting") return state;
      return enterExercise(state, state.exerciseIdx, now);

    case "SKIP_EXERCISE": {
      if (state.phase !== "exercise" && state.phase !== "resting") return state;
      const skipped = [...state.skipped, state.exercises[state.exerciseIdx].name];
      const nextIdx = nextIncomplete(state, state.exerciseIdx);
      if (nextIdx === -1) return { ...state, skipped, phase: "done", exerciseEndsAt: null };
      return enterExercise({ ...state, skipped }, nextIdx, now);
    }

    case "END_WORKOUT":
      return { ...initialState };

    default:
      return state;
  }
}

/**
 * Validate a session loaded from storage. Returns a usable state or null.
 * A session from a previous day is discarded; an in-progress timed hold is
 * restarted rather than silently auto-completed.
 */
export function restoreSession(saved, { today, now = Date.now() }) {
  if (!saved || saved.date !== today) return null;
  if (saved.phase !== "exercise" && saved.phase !== "resting") return null;
  if (!Array.isArray(saved.exercises) || !saved.exercises[saved.exerciseIdx]) return null;
  if (!Array.isArray(saved.setsDone)) return null;
  const state = { ...initialState, ...saved };
  return state.phase === "exercise" ? enterExercise(state, state.exerciseIdx, now) : state;
}
