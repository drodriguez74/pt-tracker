import { useState } from "react";
import { exerciseCategoryMap } from "../../data/exercises";
import { weekSchedule, DAY_ABBRS } from "../../data/schedule";
import { addDays, formatDayLabel, parseDateStr } from "../../utils/dates";
import { estimateMinutes, getExercisesForDate } from "../../utils/exercise";
import { GENTLE_CATEGORIES, buildGentleSession } from "../../utils/rotation";

const CAT_GROUP_LABEL = {
  pushVariations: "Push", dipsTriCeps: "Push",
  pullVariations: "Pull", back: "Pull",
  lowerBody: "Lower body", core: "Core",
  cardioConditioning: "Cardio", mobilityWarmup: "Mobility",
};

function groupExsByCategory(exs) {
  const order = [];
  const map   = {};
  for (const ex of exs) {
    const label = CAT_GROUP_LABEL[exerciseCategoryMap[ex.name]] || "Other";
    if (!map[label]) { map[label] = []; order.push(label); }
    map[label].push(ex);
  }
  return order.map(label => ({ label, exercises: map[label] }));
}

const REST_DAY_MOBILITY = [
  { name: "Cat-Cow",                       sets: "2×10",       notes: "Spinal decompression — essential" },
  { name: "Child's Pose",                  sets: "2×20s",      notes: "Lower back release" },
  { name: "Hip Circle (standing)",         sets: "2×10/dir",   notes: "Hip joint mobility" },
  { name: "Arm Circles (forward & back)",  sets: "2×10/dir",   notes: "Shoulder warm-down" },
  { name: "Thread the Needle",             sets: "2×20s/side", notes: "Thoracic rotation" },
];

/** Rest-day screen: mobility suggestions plus optional make-up / train-ahead sessions. */
export default function RestDayView({
  isToday, todayStr, todayAbbr,
  completed, completedWorkoutDates,
  getDayExercises, missionDay, prefs,
  startWorkout, setDemoEx, startGentleSession,
}) {
  const [restDayPreview, setRestDayPreview] = useState(null); // { dayDef, exs }
  const [previewSelections, setPreviewSelections] = useState({}); // { [day]: Set<name> }

  return (
        <div>
          {/* Completed rest-day workout banner */}
          {isToday && (completedWorkoutDates ?? []).includes(todayStr) && (() => {
            const doneNames = getExercisesForDate(completed, todayStr);
            if (!doneNames.length) return null;
            return (
              <div style={{
                background: "#10b98118", border: "1px solid #10b98144",
                borderRadius: 13, padding: "16px 18px", marginBottom: 12,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ fontSize: 28 }}>✅</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: "bold", color: "#4ade80", marginBottom: 2 }}>
                      Rest day workout done
                    </div>
                    <div style={{ fontSize: 11, color: "var(--muted)" }}>
                      {doneNames.length} exercise{doneNames.length !== 1 ? "s" : ""} completed today
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  {doneNames.map(name => (
                    <div key={name} style={{
                      fontSize: 12, color: "var(--text)",
                      padding: "6px 10px", borderRadius: 8,
                      background: "var(--surface)", border: "1px solid var(--border)",
                    }}>
                      {name}
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          <div style={{
            background: "var(--info-surface)", border: "1px solid #10b98133",
            borderRadius: 13, padding: "16px 18px", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{ fontSize: 32 }}>😴</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: "bold", marginBottom: 3 }}>Rest Day</div>
              <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.5 }}>
                Active recovery only. Light movement helps adaptation.
              </div>
            </div>
          </div>

          <div style={{ fontSize: 11, color: "#10b981", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>
            Recommended Mobility — 5–10 min
          </div>

          {REST_DAY_MOBILITY.map((item, idx) => (
            <div key={idx} style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              borderLeft: "3px solid #10b981",
              borderRadius: 11, padding: "12px 14px", marginBottom: 8,
            }}>
              <div style={{ fontSize: 13, fontWeight: "bold", color: "var(--text)", marginBottom: 5 }}>{item.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  background: "var(--surface3)", border: "1px solid var(--border3)",
                  borderRadius: 5, padding: "2px 8px",
                  fontSize: 11, fontWeight: "bold", color: "#10b981", flexShrink: 0,
                }}>{item.sets}</span>
                <span style={{ fontSize: 11, color: "var(--muted)" }}>{item.notes}</span>
              </div>
            </div>
          ))}

          <div style={{ textAlign: "center", padding: "12px 0 4px", fontSize: 11, color: "var(--muted3)" }}>
            Or a 10-min walk counts. See you tomorrow.
          </div>

          {/* ── Gentle guided sessions ── */}
          {isToday && startGentleSession && !restDayPreview && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, color: "var(--muted3)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>
                Gentle guided session
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10, lineHeight: 1.45 }}>
                Keeps your streak going without counting as a mission workout.
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {GENTLE_CATEGORIES.map(cat => {
                  const exs = buildGentleSession(cat.key, missionDay ?? 1);
                  return (
                    <button
                      key={cat.key}
                      onClick={() => startGentleSession(cat.key)}
                      style={{
                        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "13px 16px", borderRadius: 11, boxSizing: "border-box",
                        border: `1px solid ${cat.color}55`, background: `${cat.color}12`,
                        cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 15, fontWeight: "bold", color: "var(--text)", marginBottom: 2 }}>{cat.label}</div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>
                          {exs.length} moves · ~{estimateMinutes(exs, prefs?.restDuration ?? 60)} min
                        </div>
                      </div>
                      <span style={{ fontSize: 16, color: cat.color, flexShrink: 0, marginLeft: 12 }}>▶</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── Train anyway: missed days + train ahead ── */}
          {isToday && getDayExercises && !(completedWorkoutDates ?? []).includes(todayStr) && (() => {
            // Missed training days in the past 6 days — cap at 2 to prevent volume stacking
            const allMissed = [];
            for (let i = 1; i <= 6; i++) {
              const dateStr = addDays(todayStr, -i);
              const abbr = DAY_ABBRS[parseDateStr(dateStr).getDay()];
              const def = weekSchedule.find(w => w.day === abbr);
              if (!def || !def.cats.length) continue;
              if ((completedWorkoutDates ?? []).includes(dateStr)) continue;
              allMissed.push({ dateStr, abbr, dayDef: def });
            }
            const missedDays = allMissed.slice(0, 2);

            const todayIdx = weekSchedule.findIndex(d => d.day === todayAbbr);
            const nextTrainingDay = weekSchedule.slice(todayIdx + 1).find(d => d.cats.length > 0)
              || weekSchedule.find(d => d.cats.length > 0);

            const seed = missionDay ?? 1;
            const restSecs = prefs?.restDuration ?? 60;

            // Helper: open a preview, preserving any existing selection for this day
            function openPreview(dayDef, exs) {
              setRestDayPreview({ dayDef, exs });
              setPreviewSelections(prev =>
                prev[dayDef.day]
                  ? prev  // selections already exist — preserve them
                  : { ...prev, [dayDef.day]: new Set(exs.map(e => e.name)) }
              );
            }

            // ── Preview panel ───────────────────────────────────────────────────
            if (restDayPreview) {
              const { dayDef: pd, exs: pExs } = restDayPreview;
              const selected  = previewSelections[pd.day] ?? new Set(pExs.map(e => e.name));
              const selCount  = selected.size;
              const selExs    = pExs.filter(e => selected.has(e.name));
              const estMins   = estimateMinutes(selExs, restSecs);
              const groups    = groupExsByCategory(pExs);

              function toggle(name) {
                setPreviewSelections(prev => {
                  const next = new Set(prev[pd.day]);
                  if (next.has(name)) next.delete(name); else next.add(name);
                  return { ...prev, [pd.day]: next };
                });
              }

              return (
                <div style={{ marginTop: 20 }}>
                  {/* Header row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <button
                      aria-label="Back to session options"
                      onClick={() => setRestDayPreview(null)}
                      style={{
                        background: "none", border: "none", color: "var(--muted)",
                        fontSize: 20, cursor: "pointer", padding: "2px 8px 2px 0", fontFamily: "inherit",
                      }}
                    >←</button>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: pd.color, letterSpacing: 2, textTransform: "uppercase" }}>
                        {pd.day} · {pd.focus}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 1 }}>
                        {selCount} of {pExs.length} selected · ~{estMins} min
                      </div>
                    </div>
                    {/* All / None */}
                    <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                      <button
                        onClick={() => setPreviewSelections(prev => ({ ...prev, [pd.day]: new Set(pExs.map(e => e.name)) }))}
                        style={{
                          padding: "4px 10px", borderRadius: 8, fontSize: 11,
                          border: "1px solid var(--border2)", background: "transparent",
                          color: "var(--muted)", fontFamily: "inherit", cursor: "pointer",
                        }}
                      >All</button>
                      <button
                        onClick={() => setPreviewSelections(prev => ({ ...prev, [pd.day]: new Set() }))}
                        style={{
                          padding: "4px 10px", borderRadius: 8, fontSize: 11,
                          border: "1px solid var(--border2)", background: "transparent",
                          color: "var(--muted)", fontFamily: "inherit", cursor: "pointer",
                        }}
                      >None</button>
                    </div>
                  </div>

                  {/* Category-grouped checklist */}
                  {groups.map(({ label, exercises: gExs }) => (
                    <div key={label}>
                      <div style={{
                        fontSize: 10, letterSpacing: 2, color: "var(--muted3)",
                        textTransform: "uppercase", marginBottom: 6, marginTop: 10,
                      }}>
                        {label}
                      </div>
                      {gExs.map((ex) => {
                        const checked = selected.has(ex.name);
                        return (
                          <div
                            key={ex.name}
                            role="checkbox" aria-checked={checked} tabIndex={0}
                            onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(ex.name); } }}
                            onClick={() => toggle(ex.name)}
                            style={{
                              background: checked ? "var(--surface)" : "var(--surface2)",
                              border: `1px solid ${checked ? pd.color + "44" : "var(--border)"}`,
                              borderLeft: `3px solid ${checked ? pd.color : "var(--border2)"}`,
                              borderRadius: 11, padding: "11px 8px 11px 14px", marginBottom: 7,
                              cursor: "pointer", opacity: checked ? 1 : 0.45,
                              display: "flex", alignItems: "center", gap: 12,
                              transition: "opacity 0.15s",
                            }}
                          >
                            <div style={{
                              width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                              border: `2px solid ${checked ? pd.color : "var(--border3)"}`,
                              background: checked ? pd.color : "transparent",
                              display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                              {checked && <span style={{ fontSize: 11, color: "#fff", fontWeight: "bold" }}>✓</span>}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: 14, fontWeight: "bold", color: "var(--text)" }}>{ex.name}</div>
                              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                                <span style={{
                                  background: "var(--surface3)", border: "1px solid var(--border3)",
                                  borderRadius: 5, padding: "2px 8px",
                                  fontSize: 11, fontWeight: "bold",
                                  color: checked ? pd.color : "var(--muted3)",
                                }}>{ex.sets}</span>
                                <span style={{ fontSize: 11, color: "var(--muted3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ex.notes}</span>
                              </div>
                            </div>
                            {/* Larger touch target for info button */}
                            <button
                              aria-label={`How to do ${ex.name}`}
                              onClick={e => { e.stopPropagation(); setDemoEx(ex); }}
                              style={{
                                background: "none", border: "none", color: "var(--muted3)",
                                fontSize: 15, cursor: "pointer",
                                padding: "10px 12px", flexShrink: 0, lineHeight: 1,
                              }}
                            >ⓘ</button>
                          </div>
                        );
                      })}
                    </div>
                  ))}

                  {selCount === 0 && (
                    <div style={{ fontSize: 11, color: "var(--muted3)", textAlign: "center", padding: "8px 0 4px" }}>
                      Select at least one exercise to start.
                    </div>
                  )}

                  <button
                    onClick={() => selCount > 0 && startWorkout(selExs)}
                    disabled={selCount === 0}
                    style={{
                      width: "100%", padding: "16px", borderRadius: 13, border: "none",
                      background: selCount > 0 ? pd.color : "var(--surface2)",
                      color: selCount > 0 ? "#fff" : "var(--muted3)",
                      fontSize: 15, fontWeight: "bold", letterSpacing: 1,
                      fontFamily: "inherit", cursor: selCount > 0 ? "pointer" : "default",
                      marginTop: 10,
                    }}
                  >
                    ▶ Start · {selCount} exercise{selCount !== 1 ? "s" : ""}
                  </button>
                  {selCount > 0 && (
                    <div style={{ fontSize: 11, color: "#4ade80", textAlign: "center", marginTop: 6 }}>
                      ✓ Counts toward your mission
                    </div>
                  )}
                </div>
              );
            }

            // ── Options list ───────────────────────────────────────────────────
            if (!missedDays.length && !nextTrainingDay) return null;

            return (
              <div style={{ marginTop: 20 }}>
                {/* Volume guardrail when 2+ missed sessions available */}
                {allMissed.length >= 2 && (
                  <div style={{
                    background: "var(--warn-surface)", border: "1px solid #f59e0b44",
                    borderLeft: "3px solid #f59e0b",
                    borderRadius: 10, padding: "10px 14px", marginBottom: 12,
                    fontSize: 12, color: "var(--muted)", lineHeight: 1.5,
                  }}>
                    <span style={{ color: "#f59e0b", fontWeight: "bold" }}>Pick one session. </span>
                    Your muscles need recovery between workouts — doubling up won't speed progress and raises injury risk. Tomorrow is already scheduled.
                  </div>
                )}

                {/* Missed days */}
                {missedDays.length > 0 && (
                  <>
                    <div style={{ fontSize: 11, color: "var(--muted3)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>
                      Available to make up
                    </div>
                    {missedDays.map(({ dateStr, dayDef }) => {
                      const exs  = getDayExercises(dayDef.day, seed % 7 || 1);
                      const lbl  = formatDayLabel(dateStr, todayStr);
                      const mins = estimateMinutes(exs, restSecs);
                      return (
                        <button
                          key={dateStr}
                          onClick={() => openPreview(dayDef, exs)}
                          style={{
                            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                            padding: "14px 16px", borderRadius: 11, boxSizing: "border-box", marginBottom: 8,
                            border: `1px solid ${dayDef.color}44`, background: `${dayDef.color}0d`,
                            cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 11, color: dayDef.color, letterSpacing: 2, textTransform: "uppercase", marginBottom: 3 }}>
                              {lbl}
                            </div>
                            <div style={{ fontSize: 15, fontWeight: "bold", color: "var(--text)", marginBottom: 2 }}>
                              {dayDef.focus}
                            </div>
                            <div style={{ fontSize: 11, color: "var(--muted)" }}>
                              {exs.length} exercises · ~{mins} min · tap to customize
                            </div>
                          </div>
                          <span style={{ fontSize: 20, color: dayDef.color, flexShrink: 0, marginLeft: 12 }}>›</span>
                        </button>
                      );
                    })}
                  </>
                )}

                {/* Train ahead */}
                {nextTrainingDay && (() => {
                  const exs  = getDayExercises(nextTrainingDay.day, (seed % 7) + 1);
                  const mins = estimateMinutes(exs, restSecs);
                  return (
                    <>
                      <div style={{
                        fontSize: 11, color: "var(--muted3)", letterSpacing: 3, textTransform: "uppercase",
                        marginBottom: 10, marginTop: missedDays.length ? 14 : 0,
                      }}>
                        {missedDays.length ? "Or train ahead" : "Still want to train?"}
                      </div>
                      <button
                        onClick={() => openPreview(nextTrainingDay, exs)}
                        style={{
                          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                          padding: "14px 16px", borderRadius: 11, boxSizing: "border-box",
                          border: `1px solid ${nextTrainingDay.color}44`, background: `${nextTrainingDay.color}0d`,
                          cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 11, color: nextTrainingDay.color, letterSpacing: 2, textTransform: "uppercase", marginBottom: 3 }}>
                            {nextTrainingDay.day} · Train ahead
                          </div>
                          <div style={{ fontSize: 15, fontWeight: "bold", color: "var(--text)", marginBottom: 2 }}>
                            {nextTrainingDay.focus}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--muted)" }}>
                            {exs.length} exercises · ~{mins} min · tap to customize
                          </div>
                        </div>
                        <span style={{ fontSize: 20, color: nextTrainingDay.color, flexShrink: 0, marginLeft: 12 }}>›</span>
                      </button>
                    </>
                  );
                })()}
              </div>
            );
          })()}
        </div>
  );
}
