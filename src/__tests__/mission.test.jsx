// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "../App";
import { addDays } from "../utils/dates";

const TODAY = "2026-11-12";
const click = (name) => fireEvent.click(screen.getByRole("button", { name }));
const stored = (key) => JSON.parse(localStorage.getItem(key) || "null");
const ring = () => screen.getByText("Mission", { selector: "div" }).parentElement.textContent;
// A reached milestone is struck through.
const doneMilestones = () =>
  [/Build the habit/, /Noticeable strength/, /Core stronger/]
    .filter((goal) => screen.getByText(goal).style.textDecoration === "line-through").length;

/** A finished mission: 20 workouts ending `lastDaysAgo` days ago. */
function seed({ lastDaysAgo = 1 } = {}) {
  const dates = Array.from({ length: 20 }, (_, i) => addDays(TODAY, -(i + lastDaysAgo)));
  localStorage.setItem("pt-onboarded", "true");
  localStorage.setItem("pt-mission-start", addDays(TODAY, -30));
  localStorage.setItem("pt-completed-dates", JSON.stringify(dates));
  localStorage.setItem("pt-completed", JSON.stringify({ [`${dates[0]}:Dead Bug-0`]: 10 }));
  return { dates, completed: stored("pt-completed") };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] });
  vi.setSystemTime(new Date(2026, 10, 12, 10, 0, 0));
  localStorage.clear();
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe("starting a new mission", () => {
  it("keeps every logged set and workout date, and starts counting from zero", () => {
    const before = seed();
    render(<App />);
    click("Progress");
    expect(doneMilestones()).toBe(3);
    click(/Start Mission 2/);

    expect(stored("pt-completed-dates")).toEqual(before.dates);
    expect(stored("pt-completed")).toEqual(before.completed);
    expect(localStorage.getItem("pt-mission-start")).toBe(TODAY);
    expect(ring()).toContain("0/ 20");
    expect(doneMilestones()).toBe(0);
  });

  it("starts tomorrow if today's workout already counted for the old mission", () => {
    const before = seed({ lastDaysAgo: 0 });
    render(<App />);
    click("Progress");
    click(/Start Mission 2/);

    expect(localStorage.getItem("pt-mission-start")).toBe(addDays(TODAY, 1));
    expect(stored("pt-completed-dates")).toEqual(before.dates);
    expect(ring()).toContain("0/ 20");
  });

  it("keeps history when restarted from Settings too", () => {
    const before = seed();
    render(<App />);
    click("Settings");
    click("Restart");
    click("Tap again to confirm");
    expect(stored("pt-completed-dates")).toEqual(before.dates);
    expect(stored("pt-completed")).toEqual(before.completed);
  });

  it("still erases history from Reset Workout Progress", () => {
    seed();
    render(<App />);
    click("Settings");
    click("Reset");
    click("Tap again to confirm");
    expect(stored("pt-completed-dates")).toEqual([]);
    expect(stored("pt-completed")).toEqual({});
  });
});
