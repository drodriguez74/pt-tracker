import { describe, it, expect } from "vitest";
import {
  parseSets, getExerciseSeconds, parseTargetReps, getSetCount, applyProgression,
  setsDoneCount, isExerciseDone, getExercisesForDate, getLoggedDates, estimateMinutes,
} from "../utils/exercise";
import { PROGRESSION } from "../data/schedule";
import { ALL_EXERCISES } from "../data/exercises";
import { buildDayExercises, rotateCategory } from "../utils/rotation";

describe("parseSets", () => {
  it("classifies reps, time, and distance", () => {
    expect(parseSets("3x10")).toMatchObject({ count: 3, amount: 10, kind: "reps" });
    expect(parseSets("3x8/side")).toMatchObject({ kind: "reps", suffix: "/side" });
    expect(parseSets("3x10 steps")).toMatchObject({ kind: "reps" });
    expect(parseSets("3x30s")).toMatchObject({ amount: 30, kind: "time" });
    expect(parseSets("2x20s/side")).toMatchObject({ count: 2, kind: "time" });
    expect(parseSets("3x20m/side")).toMatchObject({ kind: "distance" });
    expect(parseSets(undefined)).toBeNull();
  });

  it("parses every exercise in the library", () => {
    for (const cat of Object.values(ALL_EXERCISES)) {
      for (const ex of cat.exercises) {
        expect(parseSets(ex.sets), ex.name).not.toBeNull();
        if (ex.freeWeightAlt) expect(parseSets(ex.freeWeightAlt.sets), ex.freeWeightAlt.name).not.toBeNull();
      }
    }
  });
});

describe("timers and rep targets", () => {
  it("only simple holds get a countdown", () => {
    expect(getExerciseSeconds({ sets: "3x30s" })).toBe(30);
    expect(getExerciseSeconds({ sets: "3x20s/side" })).toBeNull();
    expect(getExerciseSeconds({ sets: "3x10" })).toBeNull();
  });

  it("only rep work gets a rep target", () => {
    expect(parseTargetReps("3x10/side")).toBe(10);
    expect(parseTargetReps("3x30s")).toBeNull();
    expect(parseTargetReps("3x20m/side")).toBeNull();
  });
});

describe("applyProgression", () => {
  const [w1, w2, w3, w4] = PROGRESSION;

  it("scales reps and sets across the 4-week block", () => {
    const pushup = { name: "Standard Push-up", sets: "3x10" };
    expect(applyProgression(pushup, w1)).toMatchObject({ sets: "3x8", setCount: 3 });
    expect(applyProgression(pushup, w2)).toMatchObject({ sets: "3x10", setCount: 3 });
    expect(applyProgression(pushup, w3)).toMatchObject({ sets: "4x10", setCount: 4 });
    expect(applyProgression(pushup, w4)).toMatchObject({ sets: "4x12", setCount: 4 });
  });

  it("scales hard moves proportionally instead of jumping to the headline reps", () => {
    expect(applyProgression({ name: "Pull-up", sets: "3x5" }, w4).sets).toBe("4x6");
    expect(applyProgression({ name: "Archer", sets: "3x6/side" }, w1).sets).toBe("3x5/side");
  });

  it("adds a set to timed holds but keeps the hold length", () => {
    expect(applyProgression({ name: "Plank", sets: "3x30s" }, w4)).toMatchObject({ sets: "4x30s", setCount: 4 });
  });

  it("leaves 2-set mobility work alone", () => {
    expect(applyProgression({ name: "Cat-Cow", sets: "2x10" }, w4)).toMatchObject({ sets: "2x10", setCount: 2 });
  });

  it("does not mutate the library entry", () => {
    const ex = { name: "X", sets: "3x10" };
    applyProgression(ex, w4);
    expect(ex).toEqual({ name: "X", sets: "3x10" });
  });
});

describe("completed-set log", () => {
  const D = "2026-11-12";
  const ex = { name: "Push-up (wide)", setCount: 4 };
  const completed = {
    [`${D}:Push-up (wide)-0`]: 10,
    [`${D}:Push-up (wide)-1`]: true,
    [`${D}:Push-up (wide)-3`]: true, // gap at set 2
    [`${D}:Dead Bug-0`]: false,      // un-ticked
    "2026-11-10:Plank (standard)-0": true,
  };

  it("counts contiguous sets and requires every set for done", () => {
    expect(setsDoneCount(completed, D, ex)).toBe(2);
    expect(isExerciseDone(completed, D, ex)).toBe(false);
    expect(isExerciseDone({ ...completed, [`${D}:Push-up (wide)-2`]: 9 }, D, ex)).toBe(true);
    expect(isExerciseDone(completed, D, { name: "Push-up (wide)", setCount: 2 })).toBe(true);
  });

  it("defaults to the set count in the prescription, then 3", () => {
    expect(getSetCount({ sets: "2x10" })).toBe(2);
    expect(getSetCount({ name: "mystery" })).toBe(3);
  });

  it("lists exercises and dates with logged sets", () => {
    expect(getExercisesForDate(completed, D)).toEqual(["Push-up (wide)"]);
    expect(getLoggedDates(completed)).toEqual([D, "2026-11-10"]);
  });
});

describe("estimateMinutes", () => {
  it("accounts for set count and rest", () => {
    const three = estimateMinutes([{ sets: "3x10", setCount: 3 }], 60); // 135 + 120 = 255s
    const four  = estimateMinutes([{ sets: "4x10", setCount: 4 }], 60); // 180 + 180 = 360s
    expect(three).toBe(5);
    expect(four).toBe(6);
  });
});

describe("rotation", () => {
  it("prefers beginner moves in weeks 1–2 and harder ones after", () => {
    expect(rotateCategory("pushVariations", 3, 0).every(e => e.difficulty === "beginner")).toBe(true);
    expect(rotateCategory("pushVariations", 3, 2).every(e => e.difficulty !== "beginner")).toBe(true);
  });

  it("changes the selection week to week", () => {
    const names = w => rotateCategory("lowerBody", 3, w).map(e => e.name).join();
    expect(names(2)).not.toBe(names(3));
  });

  it("builds a full day with progression applied", () => {
    const thu = buildDayExercises("THU", { rotationWeek: 3 });
    expect(thu).toHaveLength(8);
    expect(thu.every(e => e.setCount === 4)).toBe(true);
    expect(new Set(thu.map(e => e.name)).size).toBe(8);
  });

  it("returns nothing on rest days", () => {
    expect(buildDayExercises("WED", { rotationWeek: 0 })).toEqual([]);
  });

  it("swaps in weighted alternatives in gym mode", () => {
    const body = buildDayExercises("MON", { rotationWeek: 2, gymType: "bodyweight" }).map(e => e.name);
    const gym  = buildDayExercises("MON", { rotationWeek: 2, gymType: "commercial" }).map(e => e.name);
    expect(gym).not.toEqual(body);
  });

  it("make-up sessions use another week's rotation but this week's progression", () => {
    const makeup = buildDayExercises("MON", { rotationWeek: 5, progressionWeek: 0 });
    expect(makeup.every(e => e.setCount === 3)).toBe(true);
  });
});

// ── Library integrity + swaps ─────────────────────────────────────────────────
import { EXERCISE_DEMOS } from "../data/exerciseDemos";
import { PROGRESSION_PATHS, findExercise, getProgressionPath, AILMENTS } from "../data/exercises";
import { weekSchedule } from "../data/schedule";
import { applySwaps, safeSubstitute, conflictsWith } from "../utils/rotation";

const ALL = Object.values(ALL_EXERCISES).flatMap(c => c.exercises);

describe("exercise library integrity", () => {
  it("has no duplicate names", () => {
    const names = ALL.map(e => e.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("every exercise — and every weighted alternative — has step-by-step instructions", () => {
    for (const ex of ALL) {
      expect(EXERCISE_DEMOS[ex.name]?.steps?.length, ex.name).toBeGreaterThanOrEqual(2);
      expect(EXERCISE_DEMOS[ex.name]?.cues?.length, ex.name).toBeGreaterThanOrEqual(2);
      if (ex.freeWeightAlt) expect(EXERCISE_DEMOS[ex.freeWeightAlt.name]?.steps?.length, ex.freeWeightAlt.name).toBeGreaterThanOrEqual(2);
    }
  });

  it("every substitute, caution key, and progression step is real", () => {
    const ailmentKeys = new Set(AILMENTS.map(a => a.key));
    for (const ex of ALL) {
      for (const s of ex.substitutes ?? []) expect(findExercise(s), `${ex.name} → ${s}`).not.toBeNull();
      for (const c of ex.caution ?? []) expect(ailmentKeys.has(c), `${ex.name} caution ${c}`).toBe(true);
      expect(["beginner", "intermediate", "advanced"]).toContain(ex.difficulty);
    }
    for (const p of PROGRESSION_PATHS) for (const s of p.steps) expect(findExercise(s), `${p.key} → ${s}`).not.toBeNull();
  });

  it("no exercise sits on two progression paths", () => {
    const seen = new Set();
    for (const p of PROGRESSION_PATHS) for (const s of p.steps) { expect(seen.has(s), s).toBe(false); seen.add(s); }
    expect(getProgressionPath("Knee Push-up").key).toBe("push");
    expect(getProgressionPath("March in Place")).toBeNull();
  });

  it("covers the moves in BetterMe's published beginner plans", () => {
    // Our name for each movement they list (high-impact ones map to our low-impact version).
    const theirs = ["Chair Squat", "Bodyweight Squat", "Tempo Squat", "Split Squat", "Wall Push-up", "Incline Push-up",
      "Knee Push-up", "Standard Push-up", "Kneeling Plank", "Plank (standard)", "Forearm Plank", "Single-Leg Plank",
      "Reverse Lunge", "Forward Lunge", "Side Lunge", "Walking Lunge", "Low-Impact Jumping Jacks", "Fast Step-up",
      "High Knee March", "March in Place", "Slow Mountain Climbers", "Skater Step", "Arm Circles (forward & back)",
      "Hip Circle (standing)", "Ankle Circle", "Wrist Circle", "Good Morning (bodyweight)", "Leg Swing (front/back)",
      "Arm Swings", "Pull-up (overhand)", "Hanging Knee Raise", "Wall-Supported Pike Hold", "Butt Kicker March",
      "Hip Thrust (bench)", "Flutter Kick", "Chair Dip", "Australian Pull-up", "Towel Bicep Curl", "Doorframe Row",
      "Romanian Deadlift (BW)", "Sit-up (controlled)", "Crunch (controlled)", "Jog in Place (soft)", "Invisible Jump Rope"];
    for (const name of theirs) expect(findExercise(name), name).not.toBeNull();
  });
});

describe("bodyweight plans never need equipment", () => {
  it("leaves weight-only moves out unless a gym is set", () => {
    for (let week = 0; week < 12; week++) {
      for (const day of weekSchedule) {
        for (const ex of buildDayExercises(day.day, { rotationWeek: week, gymType: "bodyweight" })) {
          expect(findExercise(ex.name)?.requiresWeights, `${ex.name} wk${week} ${day.day}`).toBeFalsy();
        }
      }
    }
  });

  it("never repeats an exercise within a day, in any week or gym mode", () => {
    for (const gymType of ["bodyweight", "commercial"]) {
      for (let week = 0; week < 12; week++) {
        for (const day of weekSchedule) {
          const names = buildDayExercises(day.day, { rotationWeek: week, gymType }).map(e => e.name);
          expect(new Set(names).size, `${gymType} wk${week} ${day.day}: ${names}`).toBe(names.length);
        }
      }
    }
  });
});

describe("joint-friendly swaps", () => {
  const day = [findExercise("Standard Push-up"), findExercise("Dead Bug"), findExercise("Pike Push-up")]
    .map(e => applyProgression(e, PROGRESSION[2]));

  it("finds a substitute that is itself safe and not already in the workout", () => {
    const pushup = findExercise("Standard Push-up"); // caution: wrists → Incline Push-up, Wall Push-up
    expect(safeSubstitute(pushup, ["wrists"]).name).toBe("Incline Push-up");
    expect(safeSubstitute(pushup, ["wrists"], new Set(["Incline Push-up"])).name).toBe("Wall Push-up");
    expect(safeSubstitute(findExercise("Dead Bug"), ["wrists"])).toBeNull();
  });

  it("falls back to the gentlest safe move in the category when no listed substitute is safe", () => {
    const planche = findExercise("Pseudo Planche Push-up"); // substitutes both load the wrists
    const sub = safeSubstitute(planche, ["wrists", "shoulders"]);
    expect(sub).not.toBeNull();
    expect(conflictsWith(sub, ["wrists", "shoulders"])).toBe(false);
    expect(sub.difficulty).toBe("beginner");
    // Dips have nothing wrist-and-shoulder-safe, so it borrows from push
    const dip = safeSubstitute(findExercise("Parallel Bar Dip"), ["wrists", "shoulders"]);
    expect(conflictsWith(dip, ["wrists", "shoulders"])).toBe(false);
  });

  it("with wrist and shoulder limits, auto-swap clears every flagged push and dip day", () => {
    for (let week = 0; week < 8; week++) {
      const base = buildDayExercises("MON", { rotationWeek: week });
      const out = applySwaps(base, { ailments: ["wrists", "shoulders"], autoSwap: true, progressionWeek: week });
      expect(out.filter(e => conflictsWith(e, ["wrists", "shoulders"])).map(e => e.name), `week ${week}`).toEqual([]);
      expect(new Set(out.map(e => e.name)).size).toBe(out.length);
    }
  });

  it("does nothing without limitations or with auto-swap off", () => {
    expect(applySwaps(day, { ailments: [], autoSwap: true })).toEqual(day);
    expect(applySwaps(day, { ailments: ["wrists"], autoSwap: false })).toEqual(day);
  });

  it("auto-swaps conflicts, keeps the week's progression, and never duplicates", () => {
    const out = applySwaps(day, { ailments: ["wrists"], autoSwap: true, progressionWeek: 2 });
    expect(out.map(e => e.name)).toEqual(["Incline Push-up", "Dead Bug", "Wall Push-up"]);
    expect(out[0]).toMatchObject({ swappedFrom: "Standard Push-up", autoSwapped: true, setCount: 4, sets: "4x12" });
    expect(out.some(e => conflictsWith(e, ["wrists"]))).toBe(false);
  });

  it("honours manual choices: swap in by hand, or pin the original", () => {
    const manualIn = applySwaps(day, { ailments: ["wrists"], manual: { "Standard Push-up": "Wall Push-up" } });
    expect(manualIn[0]).toMatchObject({ name: "Wall Push-up", swappedFrom: "Standard Push-up", autoSwapped: false });

    const pinned = applySwaps(day, { ailments: ["wrists"], autoSwap: true, manual: { "Standard Push-up": false } });
    expect(pinned[0].name).toBe("Standard Push-up");
    expect(pinned[2].name).not.toBe("Pike Push-up"); // the other conflict still swaps
  });

  it("with every limitation selected, auto-swap leaves far fewer flagged moves across the whole plan", () => {
    const everything = AILMENTS.map(a => a.key);
    let before = 0, after = 0;
    for (let week = 0; week < 8; week++) for (const d of weekSchedule) {
      const base = buildDayExercises(d.day, { rotationWeek: week });
      const swapped = applySwaps(base, { ailments: everything, autoSwap: true, progressionWeek: week });
      expect(new Set(swapped.map(e => e.name)).size).toBe(swapped.length);
      before += base.filter(e => conflictsWith(e, everything)).length;
      after += swapped.filter(e => conflictsWith(e, everything)).length;
    }
    expect(after).toBeLessThan(before / 2);
  });
});
