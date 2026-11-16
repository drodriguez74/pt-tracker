import { describe, it, expect } from "vitest";
import { reducer, initialState, restoreSession } from "../workout/sessionReducer";

const T0 = 1_000_000;
const exs = [
  { name: "A", sets: "3x10", setCount: 3 },
  { name: "B", sets: "3x30s", setCount: 3 },   // timed hold
  { name: "C", sets: "2x10", setCount: 2 },
];

const start = (opts = {}) =>
  reducer(initialState, { type: "START_WORKOUT", exercises: exs, restSeconds: 60, date: "2026-11-12", now: T0, ...opts });

/** Complete a set and skip the rest period. */
const doSet = (s, now = T0) => reducer(reducer(s, { type: "COMPLETE_SET", now }), { type: "SKIP_REST", now });

describe("workout session reducer", () => {
  it("starts on the first exercise", () => {
    const s = start();
    expect(s).toMatchObject({ phase: "exercise", exerciseIdx: 0, setIdx: 0, setsDone: [0, 0, 0], date: "2026-11-12" });
  });

  it("ignores an empty exercise list", () => {
    expect(reducer(initialState, { type: "START_WORKOUT", exercises: [] })).toBe(initialState);
  });

  it("rests between sets, then moves to the next exercise", () => {
    let s = reducer(start(), { type: "COMPLETE_SET", now: T0 });
    expect(s).toMatchObject({ phase: "resting", exerciseIdx: 0, setIdx: 1, restSecondsLeft: 60 });
    s = reducer(s, { type: "SKIP_REST", now: T0 });
    s = doSet(s);
    s = reducer(s, { type: "COMPLETE_SET", now: T0 });
    expect(s).toMatchObject({ phase: "resting", exerciseIdx: 1, setIdx: 0, setsDone: [3, 0, 0] });
  });

  it("records every set of the final exercise (regression: last exercise logged n-1 sets)", () => {
    let s = start();
    for (let i = 0; i < 3 + 3 + 2; i++) s = doSet(s);
    expect(s.phase).toBe("done");
    expect(s.setsDone).toEqual([3, 3, 2]);
  });

  it("honours per-exercise set counts", () => {
    let s = start({ setsDone: [3, 3, 0] });
    expect(s.exerciseIdx).toBe(2);
    s = doSet(s);
    expect(s.phase).toBe("exercise");
    s = reducer(s, { type: "COMPLETE_SET", now: T0 });
    expect(s.phase).toBe("done");
  });

  it("resumes from sets already logged today", () => {
    const s = start({ setsDone: [3, 1, 0] });
    expect(s).toMatchObject({ phase: "exercise", exerciseIdx: 1, setIdx: 1 });
  });

  it("restarts from scratch when everything was already logged", () => {
    const s = start({ setsDone: [3, 3, 2] });
    expect(s).toMatchObject({ exerciseIdx: 0, setIdx: 0, setsDone: [0, 0, 0] });
  });

  it("ignores COMPLETE_SET while resting (double taps, stray media keys)", () => {
    const resting = reducer(start(), { type: "COMPLETE_SET", now: T0 });
    expect(reducer(resting, { type: "COMPLETE_SET", now: T0 })).toBe(resting);
  });

  it("counts rest down from timestamps, not ticks", () => {
    let s = reducer(start(), { type: "COMPLETE_SET", now: T0 });
    s = reducer(s, { type: "TICK", now: T0 + 1_000 });
    expect(s.restSecondsLeft).toBe(59);
    // Phone was locked for 45 seconds — one tick catches up
    s = reducer(s, { type: "TICK", now: T0 + 46_000 });
    expect(s.restSecondsLeft).toBe(14);
    s = reducer(s, { type: "TICK", now: T0 + 61_000 });
    expect(s).toMatchObject({ phase: "exercise", exerciseIdx: 0, setIdx: 1 });
  });

  it("does not re-render when the displayed second hasn't changed", () => {
    const resting = reducer(start(), { type: "COMPLETE_SET", now: T0 });
    expect(reducer(resting, { type: "TICK", now: T0 + 200 })).toBe(resting);
  });

  it("runs a countdown for timed holds", () => {
    let s = start({ setsDone: [3, 0, 0] });
    expect(s).toMatchObject({ exerciseIdx: 1, exerciseSecondsLeft: 30 });
    s = reducer(s, { type: "TICK", now: T0 + 12_000 });
    expect(s.exerciseSecondsLeft).toBe(18);
    s = reducer(s, { type: "TICK", now: T0 + 40_000 });
    expect(s.exerciseSecondsLeft).toBe(0);
    expect(s.phase).toBe("exercise"); // the hook completes the set
  });

  it("skips an exercise and remembers it", () => {
    const s = reducer(start(), { type: "SKIP_EXERCISE", now: T0 });
    expect(s).toMatchObject({ phase: "exercise", exerciseIdx: 1, skipped: ["A"] });
  });

  it("records a skip of the final exercise", () => {
    const s = reducer(start({ setsDone: [3, 3, 0] }), { type: "SKIP_EXERCISE", now: T0 });
    expect(s).toMatchObject({ phase: "done", skipped: ["C"], setsDone: [3, 3, 0] });
  });

  it("ends back at idle", () => {
    expect(reducer(start(), { type: "END_WORKOUT" })).toEqual(initialState);
  });
});

describe("restoreSession", () => {
  const today = "2026-11-12";

  it("restores an in-progress session from today", () => {
    const saved = JSON.parse(JSON.stringify(reducer(start(), { type: "COMPLETE_SET", now: T0 })));
    const s = restoreSession(saved, { today, now: T0 + 5_000 });
    expect(s).toMatchObject({ phase: "resting", exerciseIdx: 0, setIdx: 1 });
    // and its rest timer has kept running
    expect(reducer(s, { type: "TICK", now: T0 + 5_000 }).restSecondsLeft).toBe(55);
  });

  it("restarts a timed hold instead of auto-completing it", () => {
    const saved = JSON.parse(JSON.stringify(start({ setsDone: [3, 0, 0] })));
    const s = restoreSession(saved, { today, now: T0 + 3_600_000 });
    expect(s.exerciseSecondsLeft).toBe(30);
    expect(reducer(s, { type: "TICK", now: T0 + 3_600_000 }).exerciseSecondsLeft).toBe(30);
  });

  it("discards stale, finished, or malformed sessions", () => {
    const saved = JSON.parse(JSON.stringify(start()));
    expect(restoreSession(saved, { today: "2026-11-13" })).toBeNull();
    expect(restoreSession({ ...saved, phase: "done" }, { today })).toBeNull();
    expect(restoreSession({ ...saved, exercises: [] }, { today })).toBeNull();
    expect(restoreSession(null, { today })).toBeNull();
    expect(restoreSession("garbage", { today })).toBeNull();
  });
});

describe("silent keep-alive audio", () => {
  it("has real duration (a zero-length looping clip freezes Chrome)", async () => {
    const { buildSilentWav } = await import("../workout/useWorkoutSession");
    const buf = buildSilentWav();
    const v = new DataView(buf);
    const dataBytes = v.getUint32(40, true);
    const sampleRate = v.getUint32(24, true);
    expect(dataBytes).toBeGreaterThan(0);
    expect(dataBytes / sampleRate).toBeGreaterThanOrEqual(0.5);
    expect(buf.byteLength).toBe(44 + dataBytes);
    expect(String.fromCharCode(...new Uint8Array(buf, 0, 4))).toBe("RIFF");
  });
});
