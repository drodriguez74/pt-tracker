import { useState, useEffect } from "react";
import { CatIcon } from "./CatIcon";
import CoachError from "./CoachError";
import { ALL_EXERCISES, exerciseCategoryMap, findExercise, getProgressionPath } from "../data/exercises";
import { EXERCISE_DEMOS } from "../data/exerciseDemos";
import { askCoach, hasApiKey, promptKey } from "../utils/aiCoach";
import { loadStorage, saveStorage } from "../utils/storage";
import { tint } from "../utils/tint";

function AiFormTips({ demoEx, prefs, AILMENTS }) {
  const [tip, setTip] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!prefs?.ailments?.length || !hasApiKey()) return;

    const ailmentDescs = AILMENTS
      .filter(a => prefs.ailments.includes(a.key))
      .map(a => `${a.label} (${a.note})`)
      .join("; ");

    const system = `You are a physical therapist and certified strength coach.
Give 2-3 targeted form cues for the exercise based on the user's physical limitations.
Format each cue with a • prefix. Be specific and actionable — no generic advice.
Keep total response under 80 words.`;
    const message = `Exercise: ${demoEx.name} — ${demoEx.sets}, ${demoEx.notes}
User: ${prefs.ageRange || "adult"}, Limitations: ${ailmentDescs}`;

    // One entry per exercise, replaced whenever anything in the prompt changes.
    const cacheKey = `pt-form-tips:${demoEx.name}`;
    const fingerprint = promptKey(system, message);
    const cached = loadStorage(cacheKey, null);
    if (cached?.fingerprint === fingerprint) { setTip(cached.text); return; }

    setLoading(true);
    askCoach(system, message, 200)
      .then(text => {
        if (!text) return;
        saveStorage(cacheKey, { fingerprint, text });
        setTip(text);
        setError(null);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [demoEx.name]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!prefs?.ailments?.length || !hasApiKey()) return null;

  return (
    <div style={{
      background: "var(--info-surface)", border: "1px solid color-mix(in srgb, var(--accent) 20%, transparent)",
      borderRadius: 10, padding: "12px 14px", marginBottom: 16,
    }}>
      <div style={{ fontSize: 13, color: "var(--accent-text)", marginBottom: 8 }}>
        Personalized for You
      </div>
      {loading ? (
        <div style={{ fontSize: 13, color: "var(--muted3)", display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--muted3)", animation: "breathe 1.2s ease-in-out infinite" }} />
          Generating tips for your profile...
        </div>
      ) : error ? (
        <CoachError message={error} />
      ) : tip ? (
        tip.split("\n").filter(l => l.trim()).map((line, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: i < tip.split("\n").filter(l => l.trim()).length - 1 ? 7 : 0 }}>
            <span style={{ color: "var(--accent-text)", fontSize: 13, marginTop: 2, flexShrink: 0 }}>▸</span>
            <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.45 }}>{line.replace(/^[•-]\s*/, "")}</span>
          </div>
        ))
      ) : null}
    </div>
  );
}

export default function ExerciseDemoModal({ demoEx, setDemoEx, prefs, AILMENTS }) {
  if (!demoEx) return null;

  const demo = EXERCISE_DEMOS[demoEx.name];
  const catKey = exerciseCategoryMap[demoEx.name];
  const catColor = ALL_EXERCISES[catKey]?.color || "var(--accent)";
  const path = getProgressionPath(demoEx.name);
  const pathIdx = path ? path.steps.indexOf(demoEx.name) : -1;
  const ytQuery = encodeURIComponent(`${demoEx.name} exercise how to form`);

  return (
    <div
      onClick={() => setDemoEx(null)}
      role="dialog" aria-modal="true" aria-label={`${demoEx.name} details`}
      style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 250, display: "flex", alignItems: "flex-end", justifyContent: "center" }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderTop: `3px solid ${catColor}`,
          borderRadius: "20px 20px 0 0", padding: "16px 20px 36px",
          width: "100%", maxWidth: "var(--shell)", maxHeight: "82vh", overflowY: "auto",
          animation: "slideUp 0.28s ease",
        }}
      >
        {/* Drag handle */}
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "var(--border3)", margin: "0 auto 18px" }} />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
          <div style={{ flex: 1, paddingRight: 12 }}>
            <div style={{ fontSize: 13, color: catColor, marginBottom: 5, display: "flex", alignItems: "center", gap: 5 }}>
              <CatIcon icon={ALL_EXERCISES[catKey]?.icon} size={12} color={catColor} />{ALL_EXERCISES[catKey]?.label}
            </div>
            <div style={{ fontFamily: "var(--display)", fontSize: 20, fontWeight: "bold", lineHeight: 1.2 }}>{demoEx.name}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 5 }}>{demoEx.sets} · {demoEx.notes}</div>
          </div>
          <button
            aria-label="Close"
            onClick={() => setDemoEx(null)}
            style={{ background: "var(--surface3)", border: "1px solid var(--border2)", borderRadius: 8, width: 32, height: 32, color: "var(--muted3)", fontSize: 17, cursor: "pointer", fontFamily: "inherit", flexShrink: 0 }}
          >✕</button>
        </div>

        {/* Caution callout */}
        {demoEx.caution?.length > 0 && (
          <div style={{ background: "var(--warn-surface)", border: "1px solid color-mix(in srgb, var(--warn) 20%, transparent)", borderRadius: 10, padding: "10px 14px", marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "var(--warn)", marginBottom: 5 }}>Caution</div>
            <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>
              May need modification if you have <span style={{ color: "var(--warn)" }}>{demoEx.caution.join(" or ")} issues</span>. See safer options below.
            </div>
          </div>
        )}

        {/* AI personalized tips */}
        {/* key: a fresh instance per exercise, so tips never carry over */}
        <AiFormTips key={demoEx.name} demoEx={demoEx} prefs={prefs} AILMENTS={AILMENTS} />

        {/* Steps */}
        {demo?.steps.map((step, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 14 }}>
            <div style={{
              width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
              background: `${tint(catColor, 13)}`, border: `1px solid ${tint(catColor, 33)}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, color: catColor, fontWeight: "bold",
            }}>{i + 1}</div>
            <div style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.55, paddingTop: 3 }}>{step}</div>
          </div>
        ))}

        {/* Form cues */}
        {demo?.cues && (
          <div style={{ background: "var(--cues-surface)", border: "1px solid var(--cues-border)", borderRadius: 10, padding: "12px 14px", marginTop: 6, marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "var(--done)", marginBottom: 10 }}>Form Cues</div>
            {demo.cues.map((cue, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: i < demo.cues.length - 1 ? 8 : 0 }}>
                <span style={{ color: "var(--done)", fontSize: 13, marginTop: 2, flexShrink: 0 }}>▸</span>
                <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.4 }}>{cue}</span>
              </div>
            ))}
          </div>
        )}

        {/* No written steps (shouldn't happen — every library move has them) */}
        {!demo && (
          <div style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.55, marginBottom: 16 }}>{demoEx.notes}</div>
        )}

        {/* Progression path: easier ← this → harder */}
        {path && (
          <div style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: catColor, marginBottom: 4 }}>{path.label}</div>
            <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 10 }}>
              Step {pathIdx + 1} of {path.steps.length} · tap any step to see it
            </div>
            <ol aria-label={path.label} style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
              {path.steps.map((name, i) => {
                const current = i === pathIdx;
                const step = findExercise(name);
                return (
                  <li key={name}>
                    <button
                      onClick={() => !current && step && setDemoEx(step)}
                      aria-current={current ? "step" : undefined}
                      disabled={current}
                      style={{
                        display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left",
                        background: current ? `${tint(catColor, 13)}` : "var(--surface)",
                        border: `1px solid ${current ? catColor : "var(--border)"}`,
                        borderRadius: 8, padding: "9px 12px", fontFamily: "inherit",
                        cursor: current ? "default" : "pointer", color: "var(--text)",
                      }}
                    >
                      <span style={{ fontSize: 13, fontWeight: "bold", color: current ? catColor : "var(--muted3)", width: 16, flexShrink: 0 }}>{i + 1}</span>
                      <span style={{ flex: 1, fontSize: 15, fontWeight: current ? "bold" : "normal" }}>{name}</span>
                      <span style={{ fontSize: 13, color: "var(--muted)" }}>
                        {current ? "You are here" : i < pathIdx ? "Easier" : "Harder"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Safer options */}
        {demoEx.substitutes?.length > 0 && (
          <div style={{ background: "var(--warn-surface)", border: "1px solid color-mix(in srgb, var(--warn) 20%, transparent)", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "var(--warn)", marginBottom: 10 }}>Safer Options</div>
            {demoEx.substitutes.map((subName, i) => {
              const subEx = findExercise(subName);
              return (
                <button
                  key={i}
                  onClick={() => subEx && setDemoEx(subEx)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    width: "100%", background: "var(--surface)", border: "1px solid var(--border)",
                    borderRadius: 8, padding: "10px 12px", marginBottom: i < demoEx.substitutes.length - 1 ? 8 : 0,
                    cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15, fontWeight: "bold", color: "var(--text)" }}>{subName}</div>
                    {subEx && <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{subEx.sets} · {subEx.notes}</div>}
                  </div>
                  <span style={{ fontSize: 17, color: "var(--warn)", flexShrink: 0, marginLeft: 8 }}>→</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Free weight alternative */}
        {demoEx.freeWeightAlt && prefs?.gymType && prefs.gymType !== "bodyweight" && (
          <div style={{ background: "color-mix(in srgb, var(--muted) 13%, transparent)", border: "1px solid color-mix(in srgb, var(--muted) 20%, transparent)", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 14 }}>🏋️</span> Free Weight Alternative
            </div>
            <div style={{
              display: "flex", alignItems: "flex-start", justifyContent: "space-between",
              background: "var(--surface)", border: "1px solid color-mix(in srgb, var(--muted) 20%, transparent)",
              borderRadius: 8, padding: "11px 13px",
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: "bold", color: "var(--text)", marginBottom: 3 }}>{demoEx.freeWeightAlt.name}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 5, display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 13 }}>⚙</span> {demoEx.freeWeightAlt.equipment} · {demoEx.freeWeightAlt.sets}
                </div>
                <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.45 }}>{demoEx.freeWeightAlt.notes}</div>
              </div>
            </div>
          </div>
        )}

        {/* YouTube button */}
        <a
          href={`https://www.youtube.com/results?search_query=${ytQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            width: "100%", padding: "13px", borderRadius: 11, boxSizing: "border-box",
            border: "1px solid color-mix(in srgb, var(--danger) 20%, transparent)", background: "var(--yt-surface)",
            color: "var(--danger)", fontSize: 15, textDecoration: "none",
            fontFamily: "inherit",          }}
        >
          ▶ Watch on YouTube
        </a>
      </div>
    </div>
  );
}
