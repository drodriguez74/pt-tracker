import { describe, it, expect } from "vitest";
import { computeRadarScores } from "../utils/radar";

const WED = "2026-11-11"; // rest day
const THU = "2026-11-12"; // Full Body, has a warm-up
const score = (input) => computeRadarScores({ today: THU, ...input });
const none = { Push: 0, Pull: 0, Legs: 0, Core: 0, Cardio: 0, Mobility: 0 };

describe("balance radar", () => {
  it("credits a make-up workout done on a rest day", () => {
    const completed = { [`${WED}:Standard Push-up-0`]: true, [`${WED}:Dead Bug-0`]: 8 };
    expect(score({ completed, completedWorkoutDates: [WED] })).toEqual({ ...none, Push: 1, Core: 1 });
  });

  it("credits only what was logged, not the weekday's plan", () => {
    const completed = { [`${THU}:Standard Push-up-0`]: true, [`${THU}:Dead Bug-0`]: false };
    expect(score({ completed, completedWorkoutDates: [] })).toEqual({ ...none, Push: 1 });
  });

  it("counts an axis once per day, including weighted alternatives", () => {
    const completed = {
      [`${WED}:Standard Push-up-0`]: true,
      [`${WED}:Incline Push-up-0`]: true,
      [`${WED}:DB Floor Press-0`]: true,
    };
    expect(score({ completed })).toEqual({ ...none, Push: 1 });
  });

  it("keeps the warm-up's mobility credit on completed weekday workouts", () => {
    expect(score({ completedWorkoutDates: [THU, WED] })).toEqual({ ...none, Mobility: 1 });
  });

  it("adds logged activities, ignoring future ones", () => {
    const activities = [{ date: WED, type: "run" }, { date: WED, type: "yoga" }, { date: "2026-11-14", type: "walk" }];
    expect(score({ activities })).toEqual({ ...none, Cardio: 1, Mobility: 1 });
  });
});
