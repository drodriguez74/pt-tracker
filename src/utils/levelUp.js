import { ALL_EXERCISES, exerciseCategoryMap, findExercise, getProgressionPath } from "../data/exercises";
import { daysBetween } from "./dates";
import { applyProgression, getExercisesForDate, getLoggedDates, getSetCount, parseTargetReps, setKey } from "./exercise";
import { conflictsWith, progressionForWeek } from "./rotation";

const STRUGGLING = 0.8; // share of the target reps at or below which a session was too hard

/**
 * The most recent session of an exercise before today, or null unless every set
 * of it has a rep count: sets ticked without one say nothing about difficulty.
 * Targets depend on the mission week, so only this mission's sessions count.
 */
function lastSession(name, completed, { today, missionStartDate }) {
  const base = findExercise(name);
  if (!base || !missionStartDate) return null;
  const date = getLoggedDates(completed).find(
    (d) => d < today && d >= missionStartDate && getExercisesForDate(completed, d).includes(name));
  if (!date) return null;
  const week = Math.floor(daysBetween(missionStartDate, date) / 7);
  const ex = applyProgression(base, progressionForWeek(week));
  const target = parseTargetReps(ex.sets);
  const reps = Array.from({ length: getSetCount(ex) }, (_, i) => completed[setKey(date, name, i)]);
  return target !== null && reps.every((r) => typeof r === "number") ? { target, reps } : null;
}

const beatTarget = ({ target, reps }) => reps.every((r) => r > target);
const fellShort = ({ target, reps }) => reps.reduce((a, b) => a + b, 0) <= target * reps.length * STRUGGLING;

/**
 * A step up or down the exercise's progression path, based on logged reps:
 * { direction: "harder" | "easier", name } or null.
 * Harder only ever means the very next step; easier may skip past unsuitable ones.
 */
export function suggestLevel(ex, completed, { today, missionStartDate, ailments = [], gymType, taken = new Set() }) {
  const path = getProgressionPath(ex.name);
  if (!path) return null;
  const session = lastSession(ex.name, completed, { today, missionStartDate });
  if (!session) return null;

  const suitable = (name) => {
    const step = findExercise(name);
    return !!step && !taken.has(name) && !conflictsWith(step, ailments)
      && !ALL_EXERCISES[exerciseCategoryMap[name]]?.libraryOnly
      && !((gymType ?? "bodyweight") === "bodyweight" && step.requiresWeights);
  };
  const at = path.steps.indexOf(ex.name);

  if (beatTarget(session)) {
    const next = path.steps[at + 1];
    return next && suitable(next) ? { direction: "harder", name: next } : null;
  }
  if (fellShort(session)) {
    const name = path.steps.slice(0, at).reverse().find(suitable);
    return name ? { direction: "easier", name } : null;
  }
  return null;
}
