// Helpers for exercise prescriptions ("3x10", "3x30s", "3x8/side", ...)
// and for reading the completed-set log.

export const DEFAULT_SET_COUNT = 3;

/** "3x10/side" → { count: 3, amount: 10, kind: "reps", suffix: "/side" } */
export function parseSets(sets) {
  const m = typeof sets === "string" ? sets.match(/^(\d+)\s*[x×]\s*(\d+)(.*)$/) : null;
  if (!m) return null;
  const suffix = m[3];
  const kind = /^s(\W|$)/.test(suffix) ? "time" : /^m(\W|$)/.test(suffix) ? "distance" : "reps";
  return { count: parseInt(m[1], 10), amount: parseInt(m[2], 10), kind, suffix };
}

/** Seconds for a single timed hold, or null if the set isn't a simple countdown. */
export function getExerciseSeconds(ex) {
  const p = parseSets(ex?.sets);
  if (!p || p.kind !== "time") return null;
  if (p.suffix.includes("/side") || p.suffix.includes("/dir")) return null;
  return p.amount;
}

/** Target reps for a rep-based set, or null for timed / distance work. */
export function parseTargetReps(sets) {
  const p = parseSets(sets);
  return p && p.kind === "reps" ? p.amount : null;
}

export function getSetCount(ex) {
  return ex?.setCount ?? parseSets(ex?.sets)?.count ?? DEFAULT_SET_COUNT;
}

/**
 * Apply the weekly progression to an exercise.
 * - Standard 3-set work takes the week's set count (3 → 4 in weeks 3–4).
 * - Rep targets scale relative to the 10-rep baseline (week 1 = 0.8×, week 4 = 1.2×),
 *   so a 3x5 pull-up becomes 4x6 rather than jumping to 4x12.
 * - Timed holds, distances, and 2-set mobility work keep their own numbers.
 */
export function applyProgression(ex, prog) {
  const p = parseSets(ex.sets);
  if (!p) return { ...ex, setCount: DEFAULT_SET_COUNT };
  if (!prog || p.count !== 3) return { ...ex, setCount: p.count };
  const amount = p.kind === "reps" ? Math.max(1, Math.round(p.amount * (prog.reps / 10))) : p.amount;
  return { ...ex, sets: `${prog.sets}x${amount}${p.suffix}`, setCount: prog.sets };
}

// ── Completed-set log: { "YYYY-MM-DD:Exercise Name-setIdx": true | reps } ──────

export const setKey = (dateStr, name, i) => `${dateStr}:${name}-${i}`;

/** Number of sets logged from the start with no gaps (set 0, 1, 2...). */
export function setsDoneCount(completed, dateStr, ex) {
  const count = getSetCount(ex);
  let n = 0;
  while (n < count && completed[setKey(dateStr, ex.name, n)]) n++;
  return n;
}

export function isExerciseDone(completed, dateStr, ex) {
  const count = getSetCount(ex);
  for (let i = 0; i < count; i++) if (!completed[setKey(dateStr, ex.name, i)]) return false;
  return true;
}

/** Unique exercise names with at least one set logged on a date. */
export function getExercisesForDate(completed, dateStr) {
  const seen = new Set();
  const prefix = dateStr + ":";
  for (const key of Object.keys(completed)) {
    if (!key.startsWith(prefix) || !completed[key]) continue;
    seen.add(key.slice(prefix.length).replace(/-\d+$/, ""));
  }
  return [...seen];
}

/** Dates (newest first) that have at least one logged set. */
export function getLoggedDates(completed) {
  const dates = new Set();
  for (const key of Object.keys(completed)) {
    if (completed[key]) dates.add(key.slice(0, 10));
  }
  return [...dates].sort().reverse();
}

export function estimateMinutes(exs, restSeconds = 60) {
  let secs = 0;
  for (const ex of exs) {
    const sets = getSetCount(ex);
    const hold = getExerciseSeconds(ex);
    secs += (hold ?? 45) * sets;                 // timed hold, or ~45 s/set
    secs += restSeconds * Math.max(0, sets - 1); // rest between sets
  }
  secs += 30 * Math.max(0, exs.length - 1);      // ~30 s transition between exercises
  return Math.max(5, Math.round(secs / 60));
}
