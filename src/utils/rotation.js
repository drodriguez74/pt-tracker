import { ALL_EXERCISES, exerciseCategoryMap, findExercise } from "../data/exercises";
import { weekSchedule, PROGRESSION } from "../data/schedule";
import { applyProgression } from "./exercise";

export function progressionForWeek(weekNumber) {
  return PROGRESSION[Math.min(Math.max(weekNumber, 0), PROGRESSION.length - 1)];
}

function applyGymMode(ex, gymType) {
  if ((gymType ?? "bodyweight") === "bodyweight" || !ex.freeWeightAlt) return ex;
  const { name, sets, notes, equipment } = ex.freeWeightAlt;
  return { ...ex, name, sets, notes, equipment, freeWeightAlt: undefined };
}

/**
 * Pick `count` exercises from a category for a given mission week.
 * Weeks 1–2 prefer beginner moves, later weeks prefer intermediate/advanced;
 * the window slides each week so the whole library gets used.
 */
export function rotateCategory(catKey, count, weekNumber, gymType) {
  const bodyweightOnly = (gymType ?? "bodyweight") === "bodyweight";
  // Moves that can't be done without a weight never appear in a bodyweight plan.
  const exs = (ALL_EXERCISES[catKey]?.exercises || []).filter(e => !(bodyweightOnly && e.requiresWeights));
  if (!exs.length) return [];
  const earlyWeeks = weekNumber <= 1;
  const preferred = exs.filter(e => earlyWeeks ? e.difficulty === "beginner" : e.difficulty !== "beginner");
  const fallback  = exs.filter(e => earlyWeeks ? e.difficulty !== "beginner" : e.difficulty === "beginner");
  const pool = preferred.length >= count ? preferred : [...preferred, ...fallback];
  const offset = (weekNumber * count) % pool.length;
  return [...pool.slice(offset), ...pool.slice(0, offset)].slice(0, count);
}

/**
 * The full exercise list for a scheduled day.
 * `rotationWeek` picks the exercises; `progressionWeek` sets the sets/reps
 * (they differ when previewing a make-up or train-ahead session).
 */
export function buildDayExercises(dayAbbr, { rotationWeek, progressionWeek = rotationWeek, gymType } = {}) {
  const data = weekSchedule.find(d => d.day === dayAbbr);
  if (!data?.cats?.length) return [];
  const prog = progressionForWeek(progressionWeek);
  return data.cats.flatMap((catKey, i) =>
    rotateCategory(catKey, data.catCounts?.[i] ?? 3, rotationWeek, gymType)
      .map(ex => applyProgression(applyGymMode(ex, gymType), prog))
  );
}

// ── Joint-friendly swaps ──────────────────────────────────────────────────────

export const conflictsWith = (ex, ailments) =>
  ailments.length > 0 && !!ex.caution?.some(c => ailments.includes(c));

// Where to look when a category has nothing safe left.
const SIBLING_CATEGORY = { dipsTriCeps: "pushVariations", pushVariations: "dipsTriCeps", pullVariations: "back", back: "pullVariations" };
const DIFFICULTY_RANK = { beginner: 0, intermediate: 1, advanced: 2 };

/**
 * A safer exercise to do instead of `ex`: one that doesn't conflict with these
 * limitations and isn't already in the workout.
 * Prefers the hand-picked substitutes; if none of those are safe, falls back to
 * the gentlest safe bodyweight move in the same category, then a sibling category.
 */
export function safeSubstitute(ex, ailments = [], taken = new Set()) {
  const ok = (e) => e && e.name !== ex.name && !taken.has(e.name) && !conflictsWith(e, ailments)
    && !ALL_EXERCISES[exerciseCategoryMap[e.name]]?.libraryOnly;
  for (const name of ex.substitutes ?? []) {
    const sub = findExercise(name);
    if (ok(sub)) return sub;
  }
  if (!conflictsWith(ex, ailments)) return null; // nothing to avoid — only offer curated options
  const cat = exerciseCategoryMap[ex.swappedFrom ?? ex.name];
  for (const key of [cat, SIBLING_CATEGORY[cat]]) {
    if (!key || ALL_EXERCISES[key]?.libraryOnly) continue; // never suggest high-impact or skill moves
    const pool = (ALL_EXERCISES[key]?.exercises ?? [])
      .filter(e => ok(e) && !e.requiresWeights)
      .sort((a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty]);
    if (pool.length) return pool[0];
  }
  return null;
}

/**
 * Replace exercises with their safer substitutes.
 * - `manual` is { [originalName]: substituteName | false } — a name swaps it in,
 *   `false` keeps the original even when auto-swap would replace it.
 * - With `autoSwap`, anything that conflicts with the user's limitations is
 *   replaced automatically when a safe substitute exists.
 * Swapped entries carry `swappedFrom` (and `autoSwapped`) so the UI can explain and undo.
 */
export function applySwaps(exercises, { ailments = [], autoSwap = false, manual = {}, progressionWeek = 0 } = {}) {
  const prog = progressionForWeek(progressionWeek);
  const taken = new Set(exercises.map(e => e.name));
  return exercises.map(ex => {
    const choice = manual[ex.name];
    let sub = null, auto = false;
    if (typeof choice === "string") {
      const picked = findExercise(choice);
      if (picked && !taken.has(picked.name)) sub = picked;
    } else if (choice !== false && autoSwap && conflictsWith(ex, ailments)) {
      sub = safeSubstitute(ex, ailments, taken);
      auto = true;
    }
    if (!sub) return ex;
    taken.add(sub.name);
    return { ...applyProgression(sub, prog), swappedFrom: ex.name, autoSwapped: auto };
  });
}

// ── Gentle sessions (Wall Pilates, chair yoga, somatic & tai chi) ─────────────

export const GENTLE_CATEGORIES = Object.entries(ALL_EXERCISES)
  .filter(([, cat]) => cat.gentle)
  .map(([key, cat]) => ({ key, label: cat.label, color: cat.color }));

/**
 * A short guided session from one of the gentle categories. `seed` (the mission
 * day) slides the window so consecutive rest days get different moves.
 */
export function buildGentleSession(catKey, seed = 0, count = 6) {
  const exs = ALL_EXERCISES[catKey]?.gentle ? ALL_EXERCISES[catKey].exercises : [];
  if (!exs.length) return [];
  const n = Math.min(count, exs.length);
  const offset = ((seed % exs.length) + exs.length) % exs.length;
  return [...exs.slice(offset), ...exs.slice(0, offset)]
    .slice(0, n)
    .map(ex => ({ ...applyProgression(ex, null), gentle: true }));
}
