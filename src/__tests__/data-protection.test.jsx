// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";

const askCoach = vi.fn();
vi.mock("../utils/aiCoach", async (importOriginal) => ({
  ...(await importOriginal()),
  askCoach: (...args) => askCoach(...args),
  hasApiKey: () => !!localStorage.getItem("pt-api-key"),
}));

import App from "../App";
import PreWorkoutBrief from "../components/schedule/PreWorkoutBrief";
import ExerciseDemoModal from "../components/ExerciseDemoModal";
import ProgressTab from "../tabs/ProgressTab";
import { AILMENTS, findExercise } from "../data/exercises";
import { addDays } from "../utils/dates";
import { dismissSaveFailure } from "../utils/storage";

const TODAY = "2026-11-12";
const click = (name) => fireEvent.click(screen.getByRole("button", { name }));
const flush = () => act(async () => {});
const persist = vi.fn(() => Promise.resolve(true));
const reminder = () => screen.queryByText(/back up your history/i);
const saveWarning = () => screen.queryByText(/couldn't save/i);

function seed({ workouts = 0, lastBackup, snoozed } = {}) {
  localStorage.setItem("pt-onboarded", "true");
  localStorage.setItem("pt-mission-start", addDays(TODAY, -30));
  localStorage.setItem("pt-completed-dates", JSON.stringify(Array.from({ length: workouts }, (_, i) => addDays(TODAY, -i - 1))));
  if (lastBackup) localStorage.setItem("pt-last-backup", lastBackup);
  if (snoozed) localStorage.setItem("pt-backup-snooze", snoozed);
}

/** Makes every write throw, as a full or blocked store does. */
function fillStorage() {
  return vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("QuotaExceededError"); });
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] });
  vi.setSystemTime(new Date(2026, 10, 12, 10, 0, 0));
  localStorage.clear();
  dismissSaveFailure();
  askCoach.mockReset();
  persist.mockClear();
  Object.defineProperty(navigator, "storage", { value: { persist }, configurable: true });
  URL.createObjectURL = () => "blob:x";
  URL.revokeObjectURL = () => {};
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

describe("persistent storage", () => {
  it("is requested once the app is in use", () => {
    seed();
    render(<App />);
    expect(persist).toHaveBeenCalled();
  });
});

describe("failed saves", () => {
  it("warns, including during a workout, and can be dismissed", () => {
    seed();
    render(<App />);
    expect(saveWarning()).toBeNull();
    fillStorage();
    click(/Start Workout/);
    click(/Complete Set 1 of/);
    click(/^Log \d+ reps?$/);
    expect(saveWarning()).not.toBeNull();
    click("Dismiss save warning");
    expect(saveWarning()).toBeNull();
  });

  it("does not crash when onboarding or theme writes fail", () => {
    fillStorage();
    render(<App />);
    click(/Continue/);
    click("Skip");
    click(/Begin Mission/);
    expect(saveWarning()).not.toBeNull();
  });
});

describe("backup reminder", () => {
  it.each([
    ["never backed up", { workouts: 5 }],
    ["backed up two weeks ago", { workouts: 5, lastBackup: addDays(TODAY, -14) }],
  ])("shows when %s", (_, state) => {
    seed(state);
    render(<App />);
    expect(reminder()).not.toBeNull();
  });

  it.each([
    ["there is little to lose", { workouts: 4 }],
    ["a backup is recent", { workouts: 5, lastBackup: addDays(TODAY, -13) }],
    ["it was put off this week", { workouts: 5, snoozed: addDays(TODAY, -6) }],
  ])("stays hidden when %s", (_, state) => {
    seed(state);
    render(<App />);
    expect(reminder()).toBeNull();
  });

  it("records an export and goes away", () => {
    seed({ workouts: 5 });
    render(<App />);
    click("Export backup");
    expect(localStorage.getItem("pt-last-backup")).toBe(TODAY);
    expect(reminder()).toBeNull();
  });

  it("can be put off", () => {
    seed({ workouts: 5 });
    render(<App />);
    click("Later");
    expect(localStorage.getItem("pt-backup-snooze")).toBe(TODAY);
    expect(reminder()).toBeNull();
  });
});

describe("coach failures are shown", () => {
  const error = new Error("Invalid API key. Update it in Settings → AI Coach.");
  beforeEach(() => localStorage.setItem("pt-api-key", "sk-ant-fake"));

  it("in the pre-workout brief, with a retry", async () => {
    askCoach.mockRejectedValueOnce(error).mockResolvedValueOnce("• WORKED");
    render(<PreWorkoutBrief dayExercises={[findExercise("Dead Bug")]} dayData={{ focus: "Core" }} prefs={{ ailments: [] }} completed={{}} todayStr={TODAY} />);
    click(/Get coaching tips/);
    await flush();
    expect(screen.getByRole("alert").textContent).toContain("Invalid API key");
    click("Try again");
    await flush();
    expect(screen.getByText("WORKED")).toBeTruthy();
  });

  it("in form tips", async () => {
    askCoach.mockRejectedValueOnce(error);
    render(<ExerciseDemoModal demoEx={findExercise("Dead Bug")} setDemoEx={() => {}} prefs={{ ailments: ["knees"] }} AILMENTS={AILMENTS} />);
    await flush();
    expect(screen.getByRole("alert").textContent).toContain("Invalid API key");
  });

  it("in the weekly summary", async () => {
    askCoach.mockRejectedValueOnce(error);
    render(<ProgressTab streak={{ current: 1, best: 1, total: 1 }} workoutsCompleted={1} missionActiveDays={1} missionDay={1} weekNumber={0}
      completedWorkoutDates={[TODAY]} completed={{}} activities={[]} activeAilments={[]} prefs={{ ailments: [] }} restartMission={() => {}} setActiveTab={() => {}} />);
    await flush();
    expect(screen.getByRole("alert").textContent).toContain("Invalid API key");
  });
});
