import { useState } from "react";
import { AILMENTS } from "../../data/exercises";
import { askCoach, promptKey } from "../../utils/aiCoach";
import { addDays } from "../../utils/dates";
import { getExercisesForDate } from "../../utils/exercise";
import { writeStorage } from "../../utils/storage";
import CoachError from "../CoachError";

export default function PreWorkoutBrief({ dayExercises, dayData, prefs, completed, todayStr }) {
  const [reply, setReply] = useState(null); // { key, text } or { key, error }
  const [pendingKey, setPendingKey] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  const yesterdayExs = getExercisesForDate(completed, addDays(todayStr, -1));
  const ailmentDescs = AILMENTS
    .filter(a => prefs?.ailments?.includes(a.key))
    .map(a => a.label)
    .join(", ");
  const exerciseList = dayExercises.map(ex => `${ex.name} (${ex.sets})`).join(", ");

  const system = `You are a practical fitness coach. Give 2-3 specific modifications or tips for today's workout.
Format each point with a • prefix. Reference exercises by their exact name.
Be direct — no preamble, no generic encouragement.`;
  const message = `Today: ${dayData?.focus} — ${exerciseList}
Yesterday: ${yesterdayExs.length ? yesterdayExs.join(", ") : "rest day"}
User: ${prefs?.ageRange || "adult"}${ailmentDescs ? `, limitations: ${ailmentDescs}` : ""}`;

  // Keyed on the whole prompt: advice for other limitations or moves is never shown.
  const cacheKey = `pt-brief:${todayStr}:${promptKey(system, message)}`;
  const brief = reply?.key === cacheKey ? reply.text : null;
  const error = reply?.key === cacheKey ? reply.error : null;
  const loading = pendingKey === cacheKey;

  function fetchBrief() {
    const cached = localStorage.getItem(cacheKey);
    if (cached) { setReply({ key: cacheKey, text: cached }); return; }

    setPendingKey(cacheKey);
    setReply(null);
    askCoach(system, message, 250)
      .then(text => {
        if (!text) return;
        writeStorage(cacheKey, text);
        setReply({ key: cacheKey, text });
      })
      .catch(err => setReply({ key: cacheKey, error: err.message }))
      .finally(() => setPendingKey(current => (current === cacheKey ? null : current)));
  }

  if (dismissed) return null;

  if (!brief && !loading && !error) {
    return (
      <button
        onClick={fetchBrief}
        style={{
          width: "100%", padding: "10px", borderRadius: 10, marginBottom: 8,
          border: "1px solid color-mix(in srgb, var(--accent) 27%, transparent)", background: "var(--mission-surface)",
          color: "var(--accent-text)", fontSize: 14, fontFamily: "inherit",
          cursor: "pointer",          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}
      >
        ✦ Get coaching tips for today
      </button>
    );
  }

  return (
    <div style={{
      background: "var(--mission-surface)", border: "1px solid color-mix(in srgb, var(--accent) 20%, transparent)",
      borderRadius: 10, padding: "12px 14px", marginBottom: 8,
      position: "relative",
    }}>
      <button
        aria-label="Dismiss coaching tips"
        onClick={() => setDismissed(true)}
        style={{ position: "absolute", top: 8, right: 10, background: "none", border: "none", color: "var(--muted3)", cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 0 }}
      >✕</button>
      <div style={{ fontSize: 13, color: "var(--accent-text)", marginBottom: 8 }}>
        Coach's Tips
      </div>
      {loading ? (
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: 5, height: 5, borderRadius: "50%", background: "color-mix(in srgb, var(--accent) 40%, transparent)",
              animation: "breathe 1.2s ease-in-out infinite",
              animationDelay: `${i * 0.18}s`,
            }} />
          ))}
        </div>
      ) : error ? (
        <CoachError message={error} onRetry={fetchBrief} />
      ) : (
        brief?.split("\n").filter(l => l.trim()).map((line, i, arr) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: i < arr.length - 1 ? 6 : 0 }}>
            <span style={{ color: "var(--accent-text)", fontSize: 13, marginTop: 2, flexShrink: 0 }}>▸</span>
            <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.45 }}>{line.replace(/^[•-]\s*/, "")}</span>
          </div>
        ))
      )}
    </div>
  );
}
