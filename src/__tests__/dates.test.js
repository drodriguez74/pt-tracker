import { describe, it, expect } from "vitest";
import { localDateStr, parseDateStr, addDays, daysBetween, getWeekDates, formatDayLabel } from "../utils/dates";

describe("localDateStr", () => {
  it("uses the local calendar day, even late in the evening", () => {
    // 11:30pm local on Jan 5 — toISOString() would say Jan 6 in US time zones
    expect(localDateStr(new Date(2026, 0, 5, 23, 30))).toBe("2026-01-05");
    expect(localDateStr(new Date(2026, 0, 5, 0, 5))).toBe("2026-01-05");
  });

  it("zero-pads month and day", () => {
    expect(localDateStr(new Date(2026, 2, 9, 12))).toBe("2026-03-09");
  });
});

describe("date arithmetic", () => {
  it("round-trips through parseDateStr", () => {
    expect(localDateStr(parseDateStr("2026-11-12"))).toBe("2026-11-12");
  });

  it("adds days across month, year, and DST boundaries", () => {
    expect(addDays("2026-01-31", 1)).toBe("2026-02-01");
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31");
    expect(addDays("2026-03-07", 2)).toBe("2026-03-09"); // US spring-forward
    expect(addDays("2026-10-31", 2)).toBe("2026-11-02"); // US fall-back
  });

  it("counts whole days between dates", () => {
    expect(daysBetween("2026-03-01", "2026-03-01")).toBe(0);
    expect(daysBetween("2026-03-07", "2026-03-09")).toBe(2);
    expect(daysBetween("2026-03-09", "2026-03-07")).toBe(-2);
  });
});

describe("getWeekDates", () => {
  it("returns Monday through Sunday containing the given day", () => {
    const thursday = new Date(2026, 10, 12, 21, 0); // Thu Nov 12 2026, 9pm
    const week = getWeekDates(0, thursday);
    expect(week).toHaveLength(7);
    expect(week[0]).toBe("2026-11-09");
    expect(week[3]).toBe("2026-11-12");
    expect(week[6]).toBe("2026-11-15");
  });

  it("treats Sunday as the last day of the week", () => {
    expect(getWeekDates(0, new Date(2026, 10, 15, 8))[0]).toBe("2026-11-09");
  });

  it("goes back whole weeks", () => {
    expect(getWeekDates(1, new Date(2026, 10, 12, 12))[0]).toBe("2026-11-02");
  });
});

describe("formatDayLabel", () => {
  it("names today and yesterday", () => {
    expect(formatDayLabel("2026-11-12", "2026-11-12")).toBe("Today");
    expect(formatDayLabel("2026-11-11", "2026-11-12")).toBe("Yesterday");
    expect(formatDayLabel("2026-11-09", "2026-11-12")).toMatch(/Nov 9/);
  });
});
