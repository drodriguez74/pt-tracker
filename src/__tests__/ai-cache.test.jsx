// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";

const askCoach = vi.fn();
vi.mock("../utils/aiCoach", async (importOriginal) => ({
  ...(await importOriginal()),
  askCoach: (...args) => askCoach(...args),
  hasApiKey: () => true,
}));

import PreWorkoutBrief from "../components/schedule/PreWorkoutBrief";
import ExerciseDemoModal from "../components/ExerciseDemoModal";
import ProgressTab from "../tabs/ProgressTab";
import { AILMENTS, findExercise } from "../data/exercises";

const flush = () => act(async () => {});
const ask = () => fireEvent.click(screen.getByRole("button", { name: /Get coaching tips/ }));

beforeEach(() => {
  localStorage.clear();
  askCoach.mockReset();
});
afterEach(cleanup);

describe("pre-workout brief cache", () => {
  const brief = ({ ailments = [], names = ["Dead Bug"] } = {}) => (
    <PreWorkoutBrief
      dayExercises={names.map(findExercise)} dayData={{ focus: "Core" }}
      prefs={{ ailments }} completed={{}} todayStr="2026-11-12"
    />
  );

  it("reuses the reply while nothing changes", async () => {
    askCoach.mockResolvedValue("• FIRST");
    render(brief());
    ask();
    await flush();
    cleanup();
    render(brief());
    ask();
    expect(screen.getByText("FIRST")).toBeTruthy();
    expect(askCoach).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["limitations", { ailments: ["knees"] }],
    ["the exercise list", { names: ["Glute Bridge"] }],
  ])("asks again after %s changes", async (_what, change) => {
    askCoach.mockResolvedValueOnce("• OLD").mockResolvedValueOnce("• NEW");
    const view = render(brief());
    ask();
    await flush();
    view.rerender(brief(change));
    expect(screen.queryByText("OLD")).toBeNull();
    ask();
    await flush();
    expect(screen.getByText("NEW")).toBeTruthy();
  });

  it("drops a reply that arrives after the inputs changed", async () => {
    let resolve;
    askCoach.mockReturnValueOnce(new Promise((r) => { resolve = r; }));
    const view = render(brief());
    ask();
    view.rerender(brief({ ailments: ["knees"] }));
    await act(async () => resolve("• OLD"));
    expect(screen.queryByText("OLD")).toBeNull();
    expect(screen.getByRole("button", { name: /Get coaching tips/ })).toBeTruthy();
  });
});

describe("form tip cache", () => {
  it("asks again when the age range changes, keeping one entry per exercise", async () => {
    askCoach.mockResolvedValueOnce("• OLD").mockResolvedValueOnce("• NEW");
    const modal = (ageRange) => (
      <ExerciseDemoModal demoEx={findExercise("Dead Bug")} setDemoEx={() => {}} prefs={{ ailments: ["knees"], ageRange }} AILMENTS={AILMENTS} />
    );
    render(modal("40–49"));
    await flush();
    cleanup();
    render(modal("60+"));
    await flush();
    expect(screen.getByText("NEW")).toBeTruthy();
    expect(Object.keys(localStorage).filter((k) => k.startsWith("pt-form-tips:"))).toHaveLength(1);
  });
});

describe("weekly summary cache", () => {
  const tab = (ailments) => (
    <ProgressTab
      streak={{ current: 1, best: 1, total: 1 }} workoutsCompleted={1} missionActiveDays={1} missionDay={1} weekNumber={0}
      completedWorkoutDates={["2026-11-12"]} completed={{}} activities={[]} activeAilments={[]}
      prefs={{ ailments }} restartMission={() => {}} setActiveTab={() => {}}
    />
  );

  it("is reused until the limitations change", async () => {
    askCoach.mockResolvedValueOnce("OLD SUMMARY").mockResolvedValueOnce("NEW SUMMARY");
    render(tab([]));
    await flush();
    cleanup();
    render(tab([]));
    expect(screen.getByText("OLD SUMMARY")).toBeTruthy();
    cleanup();
    render(tab(["knees"]));
    await flush();
    expect(screen.getByText("NEW SUMMARY")).toBeTruthy();
    expect(askCoach).toHaveBeenCalledTimes(2);
  });
});
