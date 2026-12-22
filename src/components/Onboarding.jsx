import { useState } from "react";
import { AILMENTS } from "../data/exercises";
import { AGE_RANGES } from "../data/schedule";

export default function Onboarding({ prefs, setPrefs, toggleAilment, onComplete }) {
  const [onboardStep, setOnboardStep] = useState(0);

  const stepDots = (
    <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 32 }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: i === onboardStep ? 20 : 6, height: 6, borderRadius: 3,
          background: i === onboardStep ? "var(--accent)" : "var(--border2)",
          transition: "width 0.3s ease",
        }} />
      ))}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--body)", maxWidth: "var(--shell)", margin: "0 auto", display: "flex", flexDirection: "column", padding: "48px 24px 40px" }}>

      {/* Step 0 — Welcome */}
      {onboardStep === 0 && (
        <>
          <div style={{ flex: 1 }}>
            <div style={{ textAlign: "center", marginBottom: 36 }}>
              <div style={{ fontFamily: "var(--display)", fontSize: 26, fontWeight: "bold", lineHeight: 1.2, marginBottom: 12 }}>Operation Fit</div>
              <div style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.6 }}>
                Low-impact military calisthenics, built for the long game.<br />
                Starts at 3 sets of 10. No gym required.
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}>Your name (optional)</div>
              <input
                value={prefs.name}
                onChange={e => setPrefs(p => ({ ...p, name: e.target.value }))}
                placeholder="Enter name"
                aria-label="Your name (optional)"
                style={{ width: "100%", boxSizing: "border-box", background: "var(--surface0)", border: "1px solid var(--border2)", borderRadius: 10, padding: "12px 14px", color: "var(--text)", fontSize: 17, fontFamily: "inherit" }}
              />
            </div>

            <div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10 }}>Age range</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {AGE_RANGES.map(range => {
                  const active = prefs.ageRange === range;
                  return (
                    <button key={range} aria-pressed={active} onClick={() => setPrefs(p => ({ ...p, ageRange: active ? "" : range }))} style={{
                      padding: "9px 14px", borderRadius: 20, border: "1px solid",
                      borderColor: active ? "var(--accent)" : "var(--border2)",
                      background: active ? "color-mix(in srgb, var(--accent) 13%, transparent)" : "transparent",
                      color: active ? "var(--accent-text)" : "var(--muted)",
                      fontSize: 16, fontFamily: "inherit", cursor: "pointer",
                    }}>{range}</button>
                  );
                })}
              </div>
            </div>
          </div>

          {stepDots}
          <button onClick={() => setOnboardStep(1)} style={{
            width: "100%", padding: "15px", borderRadius: 12,
            border: "none", background: "var(--accent)",
            color: "var(--on-accent)", fontSize: 17, fontWeight: "bold",
            fontFamily: "inherit", cursor: "pointer",          }}>Continue</button>
        </>
      )}

      {/* Step 1 — Physical Limitations */}
      {onboardStep === 1 && (
        <>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 13, color: "var(--accent-text)", marginBottom: 10 }}>Step 2 of 3</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 22, fontWeight: "bold", marginBottom: 8 }}>Any Physical Limitations?</div>
              <div style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.6 }}>
                Exercises that could strain these areas are swapped for safer ones. You can change this in Settings.
              </div>
            </div>

            {AILMENTS.map(a => {
              const active = prefs.ailments.includes(a.key);
              return (
                <div key={a.key} role="checkbox" aria-checked={active} tabIndex={0}
                onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleAilment(a.key); } }}
                onClick={() => toggleAilment(a.key)} style={{
                  background: active ? "var(--warn-surface)" : "var(--surface)",
                  border: `1px solid ${active ? "color-mix(in srgb, var(--warn) 40%, transparent)" : "var(--border)"}`,
                  borderRadius: 11, padding: "13px 15px", marginBottom: 8,
                  display: "flex", alignItems: "center", gap: 13, cursor: "pointer",
                }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                    border: `2px solid ${active ? "var(--warn)" : "var(--border3)"}`,
                    background: active ? "var(--warn)" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {active && <span style={{ fontSize: 13, color: "var(--bg)", fontWeight: "bold" }}>✓</span>}
                  </div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: "bold", color: active ? "var(--warn)" : "var(--text)", marginBottom: 2 }}>{a.label}</div>
                    <div style={{ fontSize: 13, color: "var(--muted)" }}>{a.note}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {stepDots}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setOnboardStep(2)} style={{
              flex: 1, padding: "15px", borderRadius: 12, border: "1px solid var(--border2)",
              background: "transparent", color: "var(--muted)", fontSize: 16,
              fontFamily: "inherit", cursor: "pointer",
            }}>Skip</button>
            <button onClick={() => setOnboardStep(2)} style={{
              flex: 2, padding: "15px", borderRadius: 12,
              border: "none", background: "var(--accent)",
              color: "var(--on-accent)", fontSize: 17, fontWeight: "bold",
              fontFamily: "inherit", cursor: "pointer",            }}>Continue</button>
          </div>
        </>
      )}

      {/* Step 2 — Mission Brief */}
      {onboardStep === 2 && (
        <>
          <div style={{ flex: 1 }}>
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ fontSize: 13, color: "var(--accent-text)", marginBottom: 10 }}>Step 3 of 3</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>Your 30-Day Mission</div>
              <div style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.7 }}>
                Complete <strong style={{ color: "var(--text)" }}>20 workouts</strong> in 30 days.<br />
                Starts at 3 sets of 10 and builds each week.
              </div>
            </div>

            {[
              { week: "Week 1–2", goal: "Build the habit. Muscles begin to adapt." },
              { week: "Week 3", goal: "Noticeable strength in push-ups and squats." },
              { week: "Week 4", goal: "Core stronger. Posture visibly improved." },
            ].map((m, i) => (
              <div key={i} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 11, padding: "14px 16px", marginBottom: 8,
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <div>
                  <div style={{ fontSize: 13, color: "var(--accent-text)", marginBottom: 3 }}>{m.week}</div>
                  <div style={{ fontSize: 15, color: "var(--text)" }}>{m.goal}</div>
                </div>
              </div>
            ))}

            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 11, padding: "14px 16px", marginTop: 8 }}>
              <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>
                Your schedule focuses on <strong style={{ color: "var(--text)" }}>Upper, Core/Lower, and Full Body</strong> days with built-in rest. Warm-ups are included.
              </div>
            </div>
          </div>

          {stepDots}
          <button onClick={onComplete} style={{
            width: "100%", padding: "16px", borderRadius: 12,
            border: "none", background: "var(--accent)",
            color: "var(--on-accent)", fontSize: 17, fontWeight: "bold",
            fontFamily: "inherit", cursor: "pointer",          }}>Begin Mission</button>
        </>
      )}
    </div>
  );
}
