import { describe, it, expect } from "vitest";
import { calcStreak, isScheduledRestDay } from "../data/schedule";

// Week of Mon 2026-11-09. Schedule: Wed + Sun are rest days.
const MON = "2026-11-09", TUE = "2026-11-10", WED = "2026-11-11", THU = "2026-11-12",
      FRI = "2026-11-13", SAT = "2026-11-14", SUN = "2026-11-15", NEXT_MON = "2026-11-16",
      NEXT_TUE = "2026-11-17";

describe("isScheduledRestDay", () => {
  it("matches the weekly plan", () => {
    expect(isScheduledRestDay(WED)).toBe(true);
    expect(isScheduledRestDay(SUN)).toBe(true);
    expect(isScheduledRestDay(MON)).toBe(false);
    expect(isScheduledRestDay(SAT)).toBe(false);
  });
});

describe("calcStreak", () => {
  it("is zero with no activity", () => {
    expect(calcStreak([], { today: MON })).toEqual({ current: 0, best: 0, total: 0 });
  });

  it("counts consecutive training days", () => {
    expect(calcStreak([MON, TUE], { today: TUE })).toMatchObject({ current: 2, best: 2, total: 2 });
  });

  it("does not break on a scheduled rest day", () => {
    expect(calcStreak([MON, TUE, THU], { today: THU }).current).toBe(3);
  });

  it("carries a full week of the plan (5 sessions, 2 rest days) into the next week", () => {
    const all = [MON, TUE, THU, FRI, SAT, NEXT_MON];
    expect(calcStreak(all, { today: NEXT_MON })).toMatchObject({ current: 6, best: 6 });
  });

  it("breaks when a scheduled training day is missed", () => {
    // Skipped Tuesday
    expect(calcStreak([MON, THU], { today: THU })).toMatchObject({ current: 1, best: 1 });
  });

  it("stays alive today until the day is over", () => {
    // Trained Tuesday; it's Thursday morning and today's session isn't done yet
    expect(calcStreak([MON, TUE], { today: THU }).current).toBe(2);
    // ...but by Friday, Thursday was missed
    expect(calcStreak([MON, TUE], { today: FRI }).current).toBe(0);
  });

  it("stays alive across a rest-day weekend", () => {
    expect(calcStreak([SAT], { today: NEXT_MON }).current).toBe(1);
    expect(calcStreak([SAT], { today: NEXT_TUE }).current).toBe(0);
  });

  it("counts activity logged on a rest day", () => {
    expect(calcStreak([TUE, WED, THU], { today: THU }).current).toBe(3);
  });

  it("ignores duplicate dates and remembers the best run", () => {
    const r = calcStreak([MON, MON, TUE, FRI], { today: FRI });
    expect(r).toEqual({ current: 1, best: 2, total: 3 });
  });
});
