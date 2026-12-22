// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import App from "../App";
import { localDateStr, addDays } from "../utils/dates";

// Thursday (Full Body, 8 exercises), 9pm local — late enough that a UTC date would be "tomorrow" in the US.
const NOW = new Date(2026, 10, 12, 21, 0, 0);
const TODAY = "2026-11-12";

function seed({ missionDaysAgo = 15 } = {}) {
  localStorage.clear();
  localStorage.setItem("pt-onboarded", "true");
  localStorage.setItem("pt-mission-start", addDays(TODAY, -missionDaysAgo));
  localStorage.setItem("pt-prefs", JSON.stringify({ name: "", ageRange: "", ailments: [], gymType: "bodyweight", restDuration: 30 }));
}

const completed = () => JSON.parse(localStorage.getItem("pt-completed") || "{}");
const click = (name) => fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] });
  vi.setSystemTime(NOW);
  // Browser APIs jsdom doesn't implement
  window.Audio = class { play() { return Promise.resolve(); } pause() {} };
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("App", () => {
  it("shows today's plan using the local date and the week's progression", () => {
    seed(); // mission day 16 → week 3 → 4 sets
    render(<App />);
    expect(localDateStr()).toBe(TODAY);
    expect(screen.getByText(/Good evening/)).toBeTruthy();
    expect(screen.getAllByText("Full Body").length).toBeGreaterThan(0);
    expect(screen.getByText("4×10")).toBeTruthy();
    // 8 exercises × 4 set buttons
    expect(screen.getAllByRole("button", { name: / set \d$/ })).toHaveLength(32);
  });

  it("uses 3 sets in week 1", () => {
    seed({ missionDaysAgo: 0 });
    render(<App />);
    expect(screen.getAllByRole("button", { name: / set \d$/ })).toHaveLength(24);
  });

  it("logs each set as it's completed and resumes after a reload", () => {
    seed();
    const first = render(<App />);
    click(/Start Workout/);
    expect(screen.getByText("Exercise 1 of 8")).toBeTruthy();

    // Set 1: opens the rep counter, confirm
    click(/Complete Set 1 of 4/);
    click(/^Log \d+ reps?$/);
    expect(screen.getByText("Rest")).toBeTruthy();
    expect(Object.keys(completed())).toHaveLength(1);
    expect(Object.keys(completed())[0]).toMatch(new RegExp(`^${TODAY}:.+-0$`));
    expect(localStorage.getItem("pt-session")).not.toBeNull();

    // Rest runs on the clock: 30s later we're back on the exercise
    act(() => { vi.advanceTimersByTime(31_000); });
    expect(screen.getByRole("button", { name: /Complete Set 2 of 4/ })).toBeTruthy();

    // "Reload" mid-workout — the session comes back where it left off
    first.unmount();
    render(<App />);
    expect(screen.getByRole("button", { name: /Complete Set 2 of 4/ })).toBeTruthy();

    // End early: the logged set is kept, and the button offers to continue
    click("End workout");
    click(/^End Workout$/);
    expect(screen.getByRole("button", { name: /Continue Workout/ })).toBeTruthy();
    expect(Object.keys(completed())).toHaveLength(1);

    // Continue picks up at set 2 of the same exercise
    click(/Continue Workout/);
    expect(screen.getByRole("button", { name: /Complete Set 2 of 4/ })).toBeTruthy();
  });

  it("finishing a workout logs every set of every exercise and marks the day", () => {
    seed({ missionDaysAgo: 0 }); // 3 sets
    render(<App />);
    click(/Start Workout/);

    for (let guard = 0; guard < 200 && !screen.queryByText("Workout Done"); guard++) {
      const skipRest = screen.queryByRole("button", { name: "Skip Rest" });
      const logReps  = screen.queryByRole("button", { name: /^Log \d+ reps?$/ });
      const primary  = screen.queryByRole("button", { name: /^(Complete Set|Done — Next|Finish Workout|Done Early)/ });
      fireEvent.click(skipRest ?? logReps ?? primary);
    }

    expect(screen.getByText("Workout Done")).toBeTruthy();
    const keys = Object.keys(completed());
    expect(keys).toHaveLength(8 * 3); // regression: the last exercise used to get only 2
    expect(JSON.parse(localStorage.getItem("pt-completed-dates"))).toEqual([TODAY]);
    expect(localStorage.getItem("pt-session")).toBeNull();

    click("Back to Schedule");
    expect(screen.getByRole("button", { name: /Workout Complete/ })).toBeTruthy();
  });

  it("ticking set dots by hand toggles sets and completes the day", () => {
    seed({ missionDaysAgo: 0 });
    render(<App />);
    const dots = screen.getAllByRole("button", { name: / set \d$/ });
    fireEvent.click(dots[0]);
    expect(Object.values(completed())).toEqual([true]);
    fireEvent.click(screen.getAllByRole("button", { name: / set 1, done$/ })[0]);
    expect(Object.values(completed())).toEqual([false]);

    screen.getAllByRole("button", { name: / set \d$/ }).forEach(d => fireEvent.click(d));
    expect(JSON.parse(localStorage.getItem("pt-completed-dates"))).toEqual([TODAY]);
  });
});

describe("exercise details are always reachable", () => {
  const cards = () => screen.getAllByRole("button", { name: /— open details$/ });
  const dialog = () => screen.queryByRole("dialog", { name: / details$/ });
  const closeDetails = () => fireEvent.click(screen.getByRole("button", { name: "Close" }));

  it("opens from every card on the Today list", () => {
    seed({ missionDaysAgo: 0 });
    render(<App />);
    expect(cards()).toHaveLength(8);
    for (let i = 0; i < 8; i++) {
      fireEvent.click(cards()[i]);
      expect(dialog(), `card ${i}`).not.toBeNull();
      closeDetails();
      expect(dialog()).toBeNull();
    }
  });

  it("still opens after a long-press has completed a card (regression: taps were swallowed)", () => {
    seed({ missionDaysAgo: 0 });
    render(<App />);

    // Long-press card 0 → completes all sets
    fireEvent.touchStart(cards()[0]);
    act(() => { vi.advanceTimersByTime(700); });
    fireEvent.touchEnd(cards()[0]);
    fireEvent.click(cards()[0]); // the click the browser fires after the press
    expect(dialog()).toBeNull();
    expect(Object.keys(completed())).toHaveLength(3);

    // A normal tap on the now-done card opens details
    fireEvent.touchStart(cards()[0]);
    fireEvent.touchEnd(cards()[0]);
    fireEvent.click(cards()[0]);
    expect(dialog()).not.toBeNull();
    closeDetails();

    // Long-press again, then look at another day: its cards must open too
    fireEvent.touchStart(cards()[1]);
    act(() => { vi.advanceTimersByTime(700); });
    fireEvent.touchEnd(cards()[1]);
    fireEvent.click(screen.getByRole("button", { name: /^MON, / }));
    fireEvent.touchStart(cards()[0]);
    fireEvent.touchEnd(cards()[0]);
    fireEvent.click(cards()[0]);
    expect(dialog()).not.toBeNull();
  });

  it("opens during an active workout, on the rest screen's exercise, and from the summary", () => {
    seed({ missionDaysAgo: 0 });
    render(<App />);
    click(/Start Workout/);

    click(/^How to do /);
    expect(dialog()).not.toBeNull();
    closeDetails();
    // The workout is still there underneath
    expect(screen.getByRole("button", { name: /Complete Set 1 of 3/ })).toBeTruthy();

    for (let guard = 0; guard < 200 && !screen.queryByText("Workout Done"); guard++) {
      fireEvent.click(
        screen.queryByRole("button", { name: "Skip Rest" }) ??
        screen.queryByRole("button", { name: /^Log \d+ reps?$/ }) ??
        screen.queryByRole("button", { name: /^(Complete Set|Done — Next|Finish Workout|Done Early)/ })
      );
    }
    const summaryRows = screen.getAllByRole("button", { name: /ⓘ$/ });
    expect(summaryRows).toHaveLength(8);
    fireEvent.click(summaryRows[3]);
    expect(dialog()).not.toBeNull();
  });

  it("opens from the Library and from a rest-day session preview", () => {
    seed({ missionDaysAgo: 0 });
    render(<App />);
    click("Library");
    const first = screen.getAllByRole("button").find(b => /Push-up/.test(b.textContent) && !/Variations/.test(b.textContent));
    fireEvent.click(first);
    expect(dialog()).not.toBeNull();
    closeDetails();

    // Rest day (Sunday) → train ahead → ⓘ on a preview row
    cleanup();
    vi.setSystemTime(new Date(2026, 10, 15, 10, 0, 0));
    localStorage.setItem("pt-mission-start", "2026-11-15");
    render(<App />);
    click(/Train ahead/);
    fireEvent.click(screen.getAllByRole("button", { name: /^How to do / })[0]);
    expect(dialog()).not.toBeNull();
  });
});

describe("movement details and swaps", () => {
  const dialogTitle = () => screen.queryByRole("dialog", { name: / details$/ })?.getAttribute("aria-label");

  it("shows instructions and a tappable progression path", () => {
    seed({ missionDaysAgo: 0 });
    render(<App />);
    click("Library");
    fireEvent.click(screen.getAllByRole("button").find(b => b.textContent.startsWith("Knee Push-up")));
    expect(dialogTitle()).toBe("Knee Push-up details");
    const path = screen.getByRole("list", { name: "Push-up path" });
    expect(path.querySelector("[aria-current=step]").textContent).toMatch(/Knee Push-up.*You are here/);
    expect(screen.getByText(/Step 3 of 8/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Standard Push-up.*Harder/ }));
    expect(dialogTitle()).toBe("Standard Push-up details");
    expect(screen.getByText(/Elbows track at 45°/)).toBeTruthy();
  });

  it("shows instructions for weighted alternatives in gym mode", () => {
    seed();
    localStorage.setItem("pt-prefs", JSON.stringify({ ailments: [], gymType: "commercial", restDuration: 30 }));
    render(<App />);
    const cards = screen.getAllByRole("button", { name: /— open details$/ });
    for (let i = 0; i < cards.length; i++) {
      fireEvent.click(screen.getAllByRole("button", { name: /— open details$/ })[i]);
      const dlg = screen.getByRole("dialog", { name: / details$/ });
      // numbered instruction steps are rendered
      expect(dlg.textContent.length, dlg.getAttribute("aria-label")).toBeGreaterThan(200);
      expect(dlg.textContent).toMatch(/Form Cues/i);
      fireEvent.click(screen.getByRole("button", { name: "Close" }));
    }
  });

  it("auto-swaps flagged moves, and lets you undo and re-swap", () => {
    seed(); // week 3 Thursday
    localStorage.setItem("pt-prefs", JSON.stringify({ ailments: ["wrists", "shoulders"], gymType: "bodyweight", restDuration: 30 }));
    render(<App />);
    const swappedNotes = screen.getAllByText(/Swapped for your limitations · was /);
    expect(swappedNotes.length).toBeGreaterThan(0);
    expect(screen.queryByText("Modify")).toBeNull(); // nothing flagged is left

    const original = swappedNotes[0].textContent.match(/was (.+)$/)[1];
    fireEvent.click(screen.getAllByRole("button", { name: /^Undo swap/ })[0]);
    expect(screen.getByRole("button", { name: new RegExp(`^${original.replace(/[()]/g, "\\$&")}, `) })).toBeTruthy();
    expect(screen.getAllByText("Modify")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Swap ${original.replace(/[()]/g, "\\$&")} for .+ today$`) }));
    expect(screen.queryByText("Modify")).toBeNull();
    expect(screen.getByText(new RegExp(`Swapped in · was ${original.replace(/[()]/g, "\\$&")}`))).toBeTruthy();
  });

  it("warns during a workout only about areas you listed", () => {
    const warningsSeen = (ailments) => {
      cleanup();
      seed();
      localStorage.setItem("pt-prefs", JSON.stringify({ ailments, gymType: "bodyweight", restDuration: 30, autoSwap: false }));
      render(<App />);
      click(/Start Workout/);
      let seen = 0;
      for (let i = 0; i < 8; i++) {
        if (screen.queryByText(/^Take care/)) seen++;
        click("Skip Exercise");
      }
      return seen;
    };
    expect(warningsSeen([])).toBe(0);
    expect(warningsSeen(["wrists", "shoulders"])).toBeGreaterThan(0);
  });

  it("turning auto-swap off brings back the original plan with Modify badges", () => {
    seed();
    localStorage.setItem("pt-prefs", JSON.stringify({ ailments: ["wrists", "shoulders"], gymType: "bodyweight", restDuration: 30, autoSwap: false }));
    render(<App />);
    expect(screen.queryByText(/Swapped for your limitations/)).toBeNull();
    expect(screen.getAllByText("Modify").length).toBeGreaterThan(0);
  });
});

describe("gentle sessions on rest days", () => {
  it("runs a guided chair-yoga session that logs an activity, not a mission workout", () => {
    seed({ missionDaysAgo: 3 });
    vi.setSystemTime(new Date(2026, 10, 15, 10, 0, 0)); // Sunday — rest day
    localStorage.setItem("pt-mission-start", "2026-11-12");
    render(<App />);
    expect(screen.getByText("Gentle guided session")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Chair Yoga/ }));
    expect(screen.getByText("Exercise 1 of 6")).toBeTruthy();

    for (let guard = 0; guard < 80 && !screen.queryByText("Workout Done"); guard++) {
      fireEvent.click(
        screen.queryByRole("button", { name: "Skip Rest" }) ??
        screen.queryByRole("button", { name: /^Log \d+ reps?$/ }) ??
        screen.queryByRole("button", { name: /^(Complete Set|Done — Next|Finish Workout|Done Early)/ })
      );
    }
    expect(screen.getByText("Workout Done")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("pt-completed-dates") || "[]")).toEqual([]);
    const activities = JSON.parse(localStorage.getItem("pt-activities"));
    expect(activities).toHaveLength(1);
    expect(activities[0]).toMatchObject({ date: "2026-11-15", label: "Chair Yoga", type: "stretch" });
  });
});
