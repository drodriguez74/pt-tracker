import { useReducer, useEffect, useRef, useCallback } from "react";
import { reducer, initialState, restoreSession } from "./sessionReducer";
import { loadStorage, saveStorage } from "../utils/storage";
import { localDateStr } from "../utils/dates";

const SESSION_KEY = "pt-session";

// ─── Feedback helpers ─────────────────────────────────────────────────────────

function vibrate(pattern = [10]) {
  navigator.vibrate?.(pattern);
}

// One shared AudioContext — browsers cap how many can exist.
let audioCtx = null;
function playChime(freq = 880, duration = 0.15) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // audio unavailable — chimes are optional
  }
}

/**
 * One second of silence as a WAV object URL. Looping it keeps a media session
 * alive so earphone buttons reach us.
 *
 * It must have real duration: a zero-length clip with loop=true makes Chrome
 * restart playback in a tight loop and freezes the whole page.
 */
let silenceUrl = null;
export function buildSilentWav(seconds = 1, sampleRate = 8000) {
  const samples = Math.floor(seconds * sampleRate);
  const buf = new ArrayBuffer(44 + samples);
  const v = new DataView(buf);
  const ascii = (off, str) => { for (let i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i)); };
  ascii(0, "RIFF"); v.setUint32(4, 36 + samples, true); ascii(8, "WAVE");
  ascii(12, "fmt "); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);            // PCM
  v.setUint16(22, 1, true);            // mono
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate, true);   // byte rate (1 byte per sample)
  v.setUint16(32, 1, true);            // block align
  v.setUint16(34, 8, true);            // bits per sample
  ascii(36, "data"); v.setUint32(40, samples, true);
  new Uint8Array(buf, 44).fill(128);   // 8-bit PCM silence is 128
  return buf;
}
/**
 * The sound of a whole rest: silence, a warning beep 3 s before the end, then the
 * "go" beep. A locked phone suspends our timers, but keeps playing audio.
 */
export function buildRestWav(seconds, sampleRate = 8000) {
  const buf = buildSilentWav(seconds + 1, sampleRate);
  const data = new Uint8Array(buf, 44);
  const beep = (at, freq, length) => {
    const start = Math.floor(at * sampleRate);
    const count = Math.floor(length * sampleRate);
    for (let i = 0; i < count && start + i < data.length; i++) {
      const fade = 1 - i / count;
      data[start + i] = 128 + Math.round(100 * fade * Math.sin((2 * Math.PI * freq * i) / sampleRate));
    }
  };
  if (seconds > 3) beep(seconds - 3, 660, 0.15);
  beep(seconds, 880, 0.4);
  return buf;
}

function getSilenceUrl() {
  if (!silenceUrl) silenceUrl = URL.createObjectURL(new Blob([buildSilentWav()], { type: "audio/wav" }));
  return silenceUrl;
}

const isActive = (phase) => phase === "exercise" || phase === "resting";

function loadSavedSession() {
  return restoreSession(loadStorage(SESSION_KEY, null), { today: localDateStr() }) ?? initialState;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * @param onSetLogged (exercise, setIdx, reps, date) — called the moment a set is completed,
 *                    with the day the session started, so progress survives ending early, reloads, and app kills.
 * @param onComplete  (session) — called once when the workout reaches "done".
 */
export function useWorkoutSession({ onSetLogged, onComplete, restSeconds = 60 }) {
  const [session, dispatch] = useReducer(reducer, undefined, loadSavedSession);

  // Latest values for callbacks that must stay stable (media keys, timers).
  const sessionRef = useRef(session);
  const callbacksRef = useRef({ onSetLogged, onComplete });
  const restSecondsRef = useRef(restSeconds);
  useEffect(() => {
    sessionRef.current = session;
    callbacksRef.current = { onSetLogged, onComplete };
    restSecondsRef.current = restSeconds;
  });

  const wakeLockRef = useRef(null);
  const silentAudioRef = useRef(null);
  const restTrackRef = useRef(null); // { url, endsAt } while a rest's own audio is loaded

  /** True when the loaded rest track is sounding (or has sounded) the beeps itself. */
  const trackHasBeeps = () => {
    const audio = silentAudioRef.current;
    return !!restTrackRef.current && !!audio && (!audio.paused || audio.ended);
  };

  // ── Public API ──────────────────────────────────────────────────────────────
  const startWorkout = useCallback((exercises, setsDone, label) => {
    dispatch({
      type: "START_WORKOUT",
      exercises: [...exercises],
      setsDone,
      label,
      restSeconds: restSecondsRef.current,
      date: localDateStr(),
      now: Date.now(),
    });
  }, []);

  const completeSet = useCallback((reps) => {
    const s = sessionRef.current;
    if (s.phase !== "exercise") return;
    callbacksRef.current.onSetLogged?.(s.exercises[s.exerciseIdx], s.setIdx, reps, s.date);
    dispatch({ type: "COMPLETE_SET", restSeconds: restSecondsRef.current, now: Date.now() });
  }, []);

  const skipExercise = useCallback(() => {
    vibrate([10, 40, 10]);
    dispatch({ type: "SKIP_EXERCISE", now: Date.now() });
  }, []);
  const skipRest   = useCallback(() => dispatch({ type: "SKIP_REST", now: Date.now() }), []);
  const endWorkout = useCallback(() => dispatch({ type: "END_WORKOUT" }), []);

  // ── Persistence (resume after reload / app kill) ────────────────────────────
  useEffect(() => {
    if (isActive(session.phase)) saveStorage(SESSION_KEY, session);
    else localStorage.removeItem(SESSION_KEY);
    // Per-second countdown fields are derived from the *EndsAt timestamps, so
    // only structural changes need to be written.
  }, [session.phase, session.exerciseIdx, session.setIdx, session.restEndsAt, session.exerciseEndsAt, session.skipped]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Clock: one ticker for rest + timed holds ────────────────────────────────
  const ticking = session.phase === "resting" || (session.phase === "exercise" && session.exerciseEndsAt !== null);
  useEffect(() => {
    if (!ticking) return;
    const tick = () => dispatch({ type: "TICK", now: Date.now() });
    const id = setInterval(tick, 250);
    // Catch up immediately when the app returns to the foreground.
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [ticking]);

  // Rest warning chime
  useEffect(() => {
    if (session.phase === "resting" && session.restSecondsLeft === 3 && !trackHasBeeps()) playChime(660, 0.12);
  }, [session.restSecondsLeft, session.phase]);

  // Chime + haptic on phase changes
  const prevPhase = useRef(session.phase);
  useEffect(() => {
    if (prevPhase.current === "resting" && session.phase === "exercise") {
      // A skipped rest ends early, before the track reaches its beep.
      const skipped = Date.now() < (restTrackRef.current?.endsAt ?? 0) - 500;
      if (skipped || !trackHasBeeps()) playChime(880, 0.15);
      vibrate([30, 50, 30]);
    } else if (prevPhase.current === "exercise" && session.phase === "resting") {
      vibrate([15]);
    }
    prevPhase.current = session.phase;
  }, [session.phase]);

  // Auto-complete when a timed hold reaches zero
  useEffect(() => {
    if (session.phase !== "exercise" || session.exerciseSecondsLeft !== 0) return;
    playChime(880, 0.25);
    vibrate([40, 30, 40]);
    completeSet();
  }, [session.exerciseSecondsLeft, session.phase, completeSet]);

  // ── Screen Wake Lock ────────────────────────────────────────────────────────
  const active = isActive(session.phase);
  useEffect(() => {
    if (!active || !("wakeLock" in navigator)) return;
    let cancelled = false;
    const acquire = async () => {
      try {
        const lock = await navigator.wakeLock.request("screen");
        if (cancelled) lock.release().catch(() => {});
        else wakeLockRef.current = lock;
      } catch {
        // denied or unsupported — the workout still works
      }
    };
    const onVisible = () => { if (document.visibilityState === "visible") acquire(); };
    acquire();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      wakeLockRef.current?.release().catch(() => {});
      wakeLockRef.current = null;
    };
  }, [active]);

  // ── Media Session (earphone buttons) ───────────────────────────────────────
  useEffect(() => {
    if (!active || !("mediaSession" in navigator)) return;
    let audio = null;
    try {
      audio = new Audio(getSilenceUrl());
      audio.loop = true;
      audio.volume = 0.001;
      audio.play()?.catch(() => {});
      silentAudioRef.current = audio;
    } catch {
      // No audio — earphone buttons won't work, everything else does
    }
    navigator.mediaSession.setActionHandler("nexttrack", () => {
      if (sessionRef.current.phase === "resting") skipRest();
      else completeSet();
    });
    navigator.mediaSession.setActionHandler("previoustrack", skipExercise);
    return () => {
      navigator.mediaSession.setActionHandler("nexttrack", null);
      navigator.mediaSession.setActionHandler("previoustrack", null);
      audio?.pause();
      if (restTrackRef.current) URL.revokeObjectURL(restTrackRef.current.url);
      restTrackRef.current = null;
      silentAudioRef.current = null;
    };
  }, [active, completeSet, skipExercise, skipRest]);

  // ── Rest audio: beeps that still sound with the screen locked ──────────────
  useEffect(() => {
    const audio = silentAudioRef.current;
    if (!audio) return;
    const backToSilence = () => {
      if (!restTrackRef.current) return;
      URL.revokeObjectURL(restTrackRef.current.url);
      restTrackRef.current = null;
      audio.onended = null;
      audio.src = getSilenceUrl();
      audio.loop = true;
      audio.volume = 0.001;
      audio.play()?.catch(() => {});
    };

    if (session.phase !== "resting" || !session.restEndsAt) {
      // Skipped: drop the track so its beep never fires. A finished rest is
      // left alone to play its beep out.
      if (Date.now() < (restTrackRef.current?.endsAt ?? 0) - 500) backToSilence();
      return;
    }
    const seconds = (session.restEndsAt - Date.now()) / 1000;
    if (seconds <= 0) return;
    try {
      if (restTrackRef.current) URL.revokeObjectURL(restTrackRef.current.url);
      const url = URL.createObjectURL(new Blob([buildRestWav(seconds)], { type: "audio/wav" }));
      restTrackRef.current = { url, endsAt: session.restEndsAt };
      audio.src = url;
      audio.loop = false;
      audio.volume = 1;
      audio.onended = backToSilence;
      audio.play()?.catch(() => {}); // blocked: audio stays paused and playChime covers it
    } catch {
      restTrackRef.current = null;
    }
  }, [session.phase, session.restEndsAt]);

  // ── Completion callback ─────────────────────────────────────────────────────
  useEffect(() => {
    if (session.phase === "done") callbacksRef.current.onComplete?.(session);
  }, [session.phase]); // eslint-disable-line react-hooks/exhaustive-deps

  return { session, startWorkout, completeSet, skipExercise, skipRest, endWorkout };
}
