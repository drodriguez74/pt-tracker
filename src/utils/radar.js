import { weekSchedule, DAY_ABBRS } from "../data/schedule";
import { exerciseCategoryMap } from "../data/exercises";
import { localDateStr, parseDateStr } from "./dates";

const CAT_TO_AXIS = {
  pushVariations: "Push", dipsTriCeps: "Push",
  pullVariations: "Pull", back: "Pull",
  lowerBody: "Legs",
  core: "Core",
  cardioConditioning: "Cardio",
  mobilityWarmup: "Mobility",
};

const ACTIVITY_TYPE_TO_AXIS = {
  run: "Cardio", walk: "Cardio", bike: "Cardio", swim: "Cardio", sport: "Cardio",
  yoga: "Mobility", stretch: "Mobility",
};

export const RADAR_AXES = ["Push", "Pull", "Legs", "Core", "Cardio", "Mobility"];

/**
 * Days each muscle group was trained, from what was actually logged, plus one
 * per logged activity. A group counts once per day however many moves hit it.
 */
export function computeRadarScores({ completed = {}, completedWorkoutDates = [], activities = [], today = localDateStr() }) {
  const days = new Set(); // "date|axis"

  for (const [key, value] of Object.entries(completed)) {
    if (!value) continue;
    const name = key.slice(11).replace(/-\d+$/, "");
    const axis = CAT_TO_AXIS[exerciseCategoryMap[name]];
    if (axis) days.add(`${key.slice(0, 10)}|${axis}`);
  }

  // Weekday workouts open with a warm-up of mobility moves, which isn't logged set by set.
  for (const date of completedWorkoutDates) {
    const abbr = DAY_ABBRS[parseDateStr(date).getDay()];
    if (weekSchedule.find(d => d.day === abbr)?.warmup) days.add(`${date}|Mobility`);
  }

  const scores = Object.fromEntries(RADAR_AXES.map(axis => [axis, 0]));
  for (const day of days) scores[day.split("|")[1]]++;
  for (const a of activities) {
    const axis = ACTIVITY_TYPE_TO_AXIS[a.type];
    if (axis && a.date <= today) scores[axis]++;
  }
  return scores;
}
