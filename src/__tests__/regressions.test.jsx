// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";

const askCoach = vi.fn();
vi.mock("../utils/aiCoach", async (importOriginal) => ({
  ...(await importOriginal()),
  askCoach: (...args) => askCoach(...args),
  hasApiKey: () => true,
}));

import App from "../App";
import ErrorBoundary from "../components/ErrorBoundary";
import ExerciseDemoModal from "../components/ExerciseDemoModal";
import { AILMENTS, findExercise } from "../data/exercises";
import { calcStreak } from "../data/schedule";
import { buildDayExercises } from "../utils/rotation";

const click = (name) => fireEvent.click(screen.getByRole("button", { name }));
const stored = (key) => JSON.parse(localStorage.getItem(key) || "null");

beforeEach(() => {
  localStorage.clear();
  askCoach.mockReset();
  window.Audio = class { play() { return Promise.resolve(); } pause() {} };
  Element.prototype.scrollIntoView = () => {};
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("form tips belong to the exercise on screen", () => {
  const modal = (name) => (
    <ExerciseDemoModal demoEx={findExercise(name)} setDemoEx={() => {}} prefs={{ ailments: ["wrists"] }} AILMENTS={AILMENTS} />
  );

  it("drops the previous exercise's tips when the next request fails", async () => {
    askCoach.mockResolvedValueOnce("• STANDARD TIP").mockResolvedValueOnce(null);
    const view = render(modal("Standard Push-up"));
    await act(async () => {});
    expect(screen.getByText("STANDARD TIP")).toBeTruthy();

    view.rerender(modal("Pike Push-up"));
    await act(async () => {});
    expect(screen.queryByText("STANDARD TIP")).toBeNull();
  });

  it("ignores a slow reply for an exercise that is no longer shown", async () => {
    let resolveSlow;
    askCoach
      .mockReturnValueOnce(new Promise((resolve) => { resolveSlow = resolve; }))
      .mockResolvedValueOnce("• PIKE TIP");
    const view = render(modal("Standard Push-up"));
    view.rerender(modal("Pike Push-up"));
    await act(async () => {});
    await act(async () => { resolveSlow("• STANDARD TIP"); });
    expect(screen.getByText("PIKE TIP")).toBeTruthy();
    expect(screen.queryByText("STANDARD TIP")).toBeNull();
  });
});

describe("a workout that crosses midnight", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] });
    vi.setSystemTime(new Date(2026, 10, 12, 23, 59, 30)); // Thursday
    localStorage.setItem("pt-onboarded", "true");
    localStorage.setItem("pt-mission-start", "2026-11-12");
  });

  it("logs every set and the finished workout on the day it started", () => {
    render(<App />);
    click(/Start Workout/);
    click(/Complete Set 1 of/);
    click(/^Log \d+ reps?$/);
    act(() => { vi.advanceTimersByTime(65_000); }); // now Friday

    for (let guard = 0; guard < 200 && !screen.queryByText("Workout Done"); guard++) {
      fireEvent.click(
        screen.queryByRole("button", { name: "Skip Rest" }) ??
        screen.queryByRole("button", { name: /^Log \d+ reps?$/ }) ??
        screen.queryByRole("button", { name: /^(Complete Set|Done — Next|Finish Workout|Done Early)/ })
      );
    }

    const dates = new Set(Object.keys(stored("pt-completed")).map((k) => k.slice(0, 10)));
    expect([...dates]).toEqual(["2026-11-12"]);
    expect(stored("pt-completed-dates")).toEqual(["2026-11-12"]);
  });
});

describe("error boundary", () => {
  const Broken = () => { throw new Error("boom"); };

  it("offers a backup and a reload instead of a blank screen", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    localStorage.setItem("pt-completed", '{"a":true}');
    let blob;
    URL.createObjectURL = (b) => { blob = b; return "blob:x"; };
    URL.revokeObjectURL = () => {};
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    render(<ErrorBoundary><Broken /></ErrorBoundary>);
    expect(screen.getByRole("alert")).toBeTruthy();
    click("Export backup");
    expect(blob).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reload" })).toBeTruthy();
  });
});

describe("viewing another day of the week", () => {
  const TODAY = "2026-11-12";  // Thursday, mission day 8 (second mission week)
  const MONDAY = "2026-11-09"; // mission day 5 (still the first mission week)
  const monday = buildDayExercises("MON", { rotationWeek: 0, gymType: "bodyweight" });
  const logged = (date, ex, sets) =>
    Object.fromEntries(Array.from({ length: sets }, (_, i) => [`${date}:${ex.name}-${i}`, true]));
  const card = (name) => screen.getByRole("button", { name: (n) => n.startsWith(`${name}, `) && n.endsWith("open details") });

  function open(completed) {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] });
    vi.setSystemTime(new Date(2026, 10, 12, 10, 0, 0));
    localStorage.setItem("pt-onboarded", "true");
    localStorage.setItem("pt-mission-start", "2026-11-05");
    localStorage.setItem("pt-completed", JSON.stringify(completed));
    render(<App />);
  }

  it("shows that day's own log, using the plan of its mission week", () => {
    open({ ...logged(MONDAY, monday[0], 3), ...logged(MONDAY, monday[1], 1) });
    click(/^MON, /);
    expect(card(monday[0].name).getAttribute("aria-label")).toContain(", done");
    expect(card(monday[1].name).textContent).toContain("1/3");
    expect(screen.getByText("Week 1 · Build the habit")).toBeTruthy();
  });

  it("does not show today's sets as done on another day", () => {
    open(Object.assign({}, ...monday.map((ex) => logged(TODAY, ex, 4))));
    click(/^MON, /);
    expect(screen.queryAllByRole("button", { name: /, done — open details$/ })).toHaveLength(0);
  });

  it("lists sets logged that day that are not in the plan", () => {
    open(logged(MONDAY, { name: "Dead Hang" }, 2));
    click(/^MON, /);
    expect(screen.getByText(/Also logged: Dead Hang/)).toBeTruthy();
  });
});

describe("activities on future days", () => {
  it("cannot be logged", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] });
    vi.setSystemTime(new Date(2026, 10, 12, 10, 0, 0));
    localStorage.setItem("pt-onboarded", "true");
    localStorage.setItem("pt-mission-start", "2026-11-12");
    render(<App />);
    click(/^SAT, /);
    expect(screen.queryByRole("button", { name: "+ Log Activity" })).toBeNull();
    click(/^MON, /);
    expect(screen.getByRole("button", { name: "+ Log Activity" })).toBeTruthy();
  });

  it("already saved ones don't count toward the streak until their day", () => {
    expect(calcStreak(["2026-11-14"], { today: "2026-11-12" })).toEqual({ current: 0, best: 0, total: 0 });
    expect(calcStreak(["2026-11-12", "2026-11-14"], { today: "2026-11-12" })).toEqual({ current: 1, best: 1, total: 1 });
  });
});
