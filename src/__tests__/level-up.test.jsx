// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "../App";
import { suggestLevel } from "../utils/levelUp";
import { buildDayExercises } from "../utils/rotation";
import { getProgressionPath, findExercise } from "../data/exercises";
import { addDays } from "../utils/dates";

const TODAY = "2026-11-12"; // a Thursday
const START = addDays(TODAY, -15); // today is in week 3

/** Logs every set of `name` on a date. Week 1 is 3 sets, week 2 is 3 sets. */
const session = (name, daysFromStart, reps, sets = 3) =>
  Object.fromEntries(Array.from({ length: sets }, (_, i) => [`${addDays(START, daysFromStart)}:${name}-${i}`, reps]));

// Standard Push-up (3x10) targets 8 in week 1 and 10 in week 2.
const PUSH = "Standard Push-up";
const opts = { today: TODAY, missionStartDate: START };
const suggest = (completed, extra) => suggestLevel({ name: PUSH }, completed, { ...opts, ...extra });
const beaten = session(PUSH, 8, 11);
const short = session(PUSH, 8, 8);

describe("suggestLevel", () => {
  it("suggests the next step after beating that week's target", () => {
    expect(suggest(session(PUSH, 1, 9))).toEqual({ direction: "harder", name: "Diamond Push-up" });
  });

  it("suggests an easier step after falling well short", () => {
    expect(suggest(short)).toEqual({ direction: "easier", name: "Knee Push-up" });
  });

  it("goes by the last session only", () => {
    expect(suggest({ ...session(PUSH, 1, 9), ...session(PUSH, 8, 10) })).toBeNull();
    expect(suggest({ ...session(PUSH, 1, 9), ...session(PUSH, 8, true) })).toBeNull();
  });

  it("ignores today's sets and anything before this mission", () => {
    expect(suggest(session(PUSH, 15, 14, 4))).toBeNull();
    expect(suggest(session(PUSH, -6, 14))).toBeNull();
  });

  it("never suggests a harder step that conflicts or is already planned, and skips past one when easing off", () => {
    expect(suggest(beaten, { ailments: ["shoulders"] })).toBeNull();
    expect(suggest(beaten, { taken: new Set(["Diamond Push-up"]) })).toBeNull();
    expect(suggest(short, { taken: new Set(["Knee Push-up"]) })).toEqual({ direction: "easier", name: "Incline Push-up" });
  });
});

describe("level suggestion on Today", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] });
    vi.setSystemTime(new Date(2026, 10, 12, 9, 0, 0));
    window.Audio = class { play() { return Promise.resolve(); } pause() {} };
    window.scrollTo = () => {};
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); });

  it("offers the step and swaps it in for today", () => {
    // Any of today's moves that sits below another on its path.
    const planned = buildDayExercises("THU", { rotationWeek: 2 });
    const names = new Set(planned.map((e) => e.name));
    const ex = planned.find((e) => {
      const steps = getProgressionPath(e.name)?.steps ?? [];
      const next = steps[steps.indexOf(e.name) + 1];
      return next && !names.has(next) && findExercise(next) && /x\d+($|\/)/.test(findExercise(e.name).sets);
    });
    const next = getProgressionPath(ex.name).steps[getProgressionPath(ex.name).steps.indexOf(ex.name) + 1];

    localStorage.clear();
    localStorage.setItem("pt-onboarded", "true");
    localStorage.setItem("pt-mission-start", START);
    localStorage.setItem("pt-completed", JSON.stringify(session(ex.name, 8, 40, 4)));
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: `Do ${next} instead of ${ex.name} today` }));
    expect(screen.getByRole("button", { name: `${next} set 1` })).toBeTruthy();
    expect(screen.queryByRole("button", { name: `${ex.name} set 1` })).toBeNull();
  });
});
