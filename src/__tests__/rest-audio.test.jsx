// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildRestWav, useWorkoutSession } from "../workout/useWorkoutSession";

const samples = (buf, from, to) => [...new Uint8Array(buf, 44).slice(from * 8000, to * 8000)];
const silent = (buf, from, to) => samples(buf, from, to).every(v => v === 128);

describe("buildRestWav", () => {
  const wav = buildRestWav(60);

  it("is quiet until the warning, then beeps again when the rest ends", () => {
    expect(silent(wav, 0, 57)).toBe(true);
    expect(silent(wav, 57, 58)).toBe(false);
    expect(silent(wav, 58, 60)).toBe(true);
    expect(silent(wav, 60, 61)).toBe(false);
  });
});

describe("rest audio", () => {
  let audios, chimes, urls = 0;
  // Step the clock so React renders each second, as it does on a phone.
  const wait = (seconds) => { for (let i = 0; i < seconds; i++) act(() => { vi.advanceTimersByTime(1000); }); };

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 1, 9, 0, 0));
    localStorage.clear();
    audios = [];
    chimes = 0;
    vi.stubGlobal("Audio", class {
      paused = true; ended = false; history = [];
      constructor(src) { this.src = src; audios.push(this); }
      play() { this.paused = false; this.history.push(this.src); return Promise.resolve(); }
      pause() { this.paused = true; }
    });
    vi.stubGlobal("AudioContext", class {
      currentTime = 0; destination = {}; state = "running";
      createOscillator() { return { frequency: {}, connect() {}, start: () => chimes++, stop() {} }; }
      createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
    });
    URL.createObjectURL = vi.fn(() => `blob:${++urls}`);
    URL.revokeObjectURL = vi.fn();
    Object.defineProperty(navigator, "mediaSession", { configurable: true, value: { setActionHandler() {} } });
  });

  afterEach(() => {
    delete navigator.mediaSession;
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  function startResting() {
    const hook = renderHook(() => useWorkoutSession({ restSeconds: 30 }));
    act(() => hook.result.current.startWorkout([{ name: "Dead Bug", sets: "3x10" }], [0]));
    act(() => hook.result.current.completeSet(10));
    return hook;
  }

  it("loads a track with its own beeps and does not chime a second time", () => {
    const { result } = startResting();
    const [audio] = audios;
    expect(audio.loop).toBe(false);
    wait(31);
    expect(result.current.session.phase).toBe("exercise");
    expect(chimes).toBe(0);
  });

  it("falls back to the chime when the track could not play", () => {
    const { result } = startResting();
    audios[0].paused = true;
    wait(31);
    expect(result.current.session.phase).toBe("exercise");
    expect(chimes).toBe(2);
  });

  it("drops the pending beep when the rest is skipped", () => {
    const { result } = startResting();
    const [audio] = audios;
    const restTrack = audio.src;
    act(() => result.current.skipRest());
    expect(audio.src).not.toBe(restTrack);
    expect(audio.loop).toBe(true);
    expect(chimes).toBe(1);
  });
});
