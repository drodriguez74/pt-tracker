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
