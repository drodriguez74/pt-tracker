import { useRef, useState } from "react";
import { GiMeditation } from "react-icons/gi";
import { ALL_EXERCISES, WARMUP_PRESETS, findExercise } from "../data/exercises";
import { weekSchedule, DAY_ABBRS } from "../data/schedule";
import { hasApiKey } from "../utils/aiCoach";
import { getWeekDates } from "../utils/dates";
import { getExercisesForDate, getSetCount, isExerciseDone, setKey, setsDoneCount } from "../utils/exercise";
import LogActivitySheet from "../components/schedule/LogActivitySheet";
import RecoveryWarning from "../components/schedule/RecoveryWarning";
import PreWorkoutBrief from "../components/schedule/PreWorkoutBrief";
import RestDayView from "../components/schedule/RestDayView";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function ScheduleTab({
  selectedDay, setSelectedDay,
  dayData, dayExercises, dayDone,
  todayStr, completed,
  missionStartDate, weekProg,
  hasCaution, toggleSet, completeAllSets, startWorkout, setDemoEx,
  getSwapFor, swapExercise, undoSwap, startGentleSession,
  prefs, completedWorkoutDates, getDayExercises, missionDay,
  activities, addActivity, deleteActivity,
}) {
  const todayAbbr = DAY_ABBRS[new Date().getDay()];
  const isToday = selectedDay === todayAbbr;
  const thisWeekDates = getWeekDates(0);
  const lpTimer = useRef(null);
  const lpFired = useRef(false);
  const [justCompleted, setJustCompleted] = useState(null);
  const [logSheetOpen, setLogSheetOpen] = useState(false);

  // Date string for the currently selected day (within this week)
  const selectedDayIdx = weekSchedule.findIndex(d => d.day === selectedDay);
  const selectedDayStr = thisWeekDates[selectedDayIdx] ?? todayStr;
  const dayActivities = (activities ?? []).filter(a => a.date === selectedDayStr);
  const isFuture = selectedDayStr > todayStr;
  // A past day's log can include moves that aren't in the plan shown (swaps,
  // make-up sessions, changed settings) — list them so nothing looks lost.
  const unplanned = selectedDayStr < todayStr
    ? getExercisesForDate(completed, selectedDayStr).filter(name => !dayExercises.some(ex => ex.name === name))
    : [];

  const anySetLogged = dayExercises.some(ex => setsDoneCount(completed, todayStr, ex) > 0);

  function handleSetTap(ex, i) {
    const exName = ex.name;
    const count = getSetCount(ex);
    const othersDone = Array.from({ length: count }, (_, j) => j)
      .filter(j => j !== i && !!completed[setKey(todayStr, exName, j)]).length;
    if (othersDone === count - 1 && !completed[setKey(todayStr, exName, i)]) {
      setJustCompleted(exName);
      navigator.vibrate?.([15, 40, 60]);
      setTimeout(() => setJustCompleted(null), 700);
    }
    toggleSet(exName, i);
  }

  function startLongPress(ex) {
    lpFired.current = false;
    lpTimer.current = setTimeout(() => {
      lpFired.current = true;
      completeAllSets(ex);
    }, 600);
  }
  function cancelLongPress() {
    clearTimeout(lpTimer.current);
  }

  return (
    <>
      {/* ── Day selector ── */}
      <div style={{ display: "flex", gap: 5, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
        {weekSchedule.map((d, idx) => {
          const isSelected = selectedDay === d.day;
          const isCurrent = d.day === todayAbbr;
          const dateStr = thisWeekDates[idx];
          const isDone = (completedWorkoutDates ?? []).includes(dateStr);
          const isRest = d.cats.length === 0;
          const restDayWorked = isRest && (
            isDone || (activities ?? []).some(a => a.date === dateStr)
          );

          return (
            <button
              key={d.day}
              aria-pressed={isSelected}
              aria-label={`${d.day}, ${d.focus}${isCurrent ? ", today" : ""}${isDone || restDayWorked ? ", completed" : ""}`}
              onClick={() => setSelectedDay(d.day)}
              style={{
                minWidth: 46, padding: "10px 4px 8px", borderRadius: 10,
                border: `1px solid ${isSelected ? d.color : "var(--border)"}`,
                background: isSelected ? d.color + "18" : "var(--surface)",
                color: isSelected ? d.color : "var(--muted)",
                fontSize: 11, fontFamily: "inherit", cursor: "pointer",
                textTransform: "uppercase", letterSpacing: 1,
                position: "relative",
              }}
            >
              {/* Today tick */}
              {isCurrent && (
                <div style={{
                  position: "absolute", top: 4, left: "50%", transform: "translateX(-50%)",
                  width: 4, height: 4, borderRadius: "50%",
                  background: isSelected ? d.color : "var(--accent)",
                }} />
              )}
              <div style={{ fontWeight: "bold" }}>{d.day}</div>
              <div style={{ fontSize: 10, marginTop: 2, opacity: 0.75 }}>
                {d.focus.split(" ")[0]}
              </div>
              {/* Completion indicator */}
              <div style={{ marginTop: 6, display: "flex", justifyContent: "center" }}>
                {isRest && !restDayWorked ? (
                  <div style={{ width: 14, height: 2, borderRadius: 1, background: "var(--border2)" }} />
                ) : isDone || restDayWorked ? (
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: restDayWorked ? "#10b981" : d.color }} />
                ) : (
                  <div style={{
                    width: 6, height: 6, borderRadius: "50%",
                    border: `1.5px solid ${isSelected ? d.color : "var(--border3)"}`,
                  }} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Greeting (today only) ── */}
      {isToday && dayExercises.length > 0 && (
        <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12, letterSpacing: 0.3 }}>
          {getGreeting()}{prefs?.name ? `, ${prefs.name}` : ""}. Today is{" "}
          <span style={{ color: dayData?.color, fontWeight: "bold" }}>{dayData?.focus}</span>
          {missionStartDate && weekProg && (
            <span> · <span style={{ color: "var(--muted2)" }}>{weekProg.label}</span></span>
          )}.
        </div>
      )}

      {/* ── Day header ── */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderTop: `3px solid ${dayData?.color || "var(--border)"}`,
        borderRadius: 13, padding: "16px 18px", marginBottom: 12,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 5 }}>
              {selectedDay}
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: dayData?.color, lineHeight: 1, marginBottom: 5 }}>
              {dayData?.focus}
            </div>
            {dayExercises.length > 0 && (
              <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 0.3 }}>
                {dayData?.cats.map(ck => ALL_EXERCISES[ck]?.label).filter(Boolean).join(" · ")}
              </div>
            )}
          </div>
          {dayExercises.length > 0 && (
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{
                fontSize: 34, fontWeight: 900, lineHeight: 1,
                color: dayDone === dayExercises.length ? "#4ade80" : dayData?.color,
              }}>
                {dayDone}
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>/ {dayExercises.length}</div>
            </div>
          )}
        </div>

        {/* Progress bar */}
        {dayExercises.length > 0 && (
          <div style={{ marginTop: 14, height: 3, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${(dayDone / dayExercises.length) * 100}%`,
              background: dayDone === dayExercises.length ? "#4ade80" : dayData?.color,
              borderRadius: 2,
              transition: "width 0.4s ease",
            }} />
          </div>
        )}
      </div>

      {/* ── Start Workout button (today, training days only) ── */}
      {dayExercises.length > 0 && isToday && (
        <button
          onClick={() => startWorkout(dayExercises)}
          style={{
            width: "100%", padding: "16px", borderRadius: 13, border: "none",
            background: dayDone === dayExercises.length ? "var(--surface2)" : "var(--accent)",
            color: dayDone === dayExercises.length ? "var(--muted)" : "#fff",
            fontSize: 15, fontWeight: "bold", letterSpacing: 1,
            fontFamily: "inherit", cursor: "pointer", marginBottom: 8,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          {dayDone === dayExercises.length
            ? "✓ Workout Complete"
            : anySetLogged ? "▶ Continue Workout" : "▶ Start Workout"}
        </button>
      )}

      {/* ── Recovery warning (today, training days) ── */}
      {dayExercises.length > 0 && isToday && (
        <RecoveryWarning completed={completed} dayExercises={dayExercises} todayStr={todayStr} />
      )}

      {/* ── Pre-workout AI brief (today, training days, not yet complete) ── */}
      {dayExercises.length > 0 && isToday && dayDone < dayExercises.length && hasApiKey() && (
        <PreWorkoutBrief
          dayExercises={dayExercises}
          dayData={dayData}
          prefs={prefs}
          completed={completed}
          todayStr={todayStr}
        />
      )}

      {/* ── Progression banner ── */}
      {missionStartDate && dayExercises.length > 0 && (
        <div style={{
          background: "var(--mission-surface)", border: "1px solid #e85d2633",
          borderRadius: 10, padding: "10px 14px", marginBottom: 10,
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--accent)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>
              {weekProg.label} · {weekProg.sub}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{weekProg.note}</div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 12 }}>
            <div style={{ fontSize: 20, fontWeight: "bold", color: "var(--accent)", lineHeight: 1 }}>
              {weekProg.sets}×{weekProg.reps}
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 0.5 }}>target</div>
          </div>
        </div>
      )}

      {/* ── Warm-up callout ── */}
      {dayData?.warmup && WARMUP_PRESETS[dayData.warmup] && (
        <div style={{
          background: "var(--info-surface)", border: "1px solid #10b98133",
          borderRadius: 10, padding: "12px 14px", marginBottom: 12,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <GiMeditation size={18} color="#10b981" />
            <div style={{ fontSize: 11, color: "#10b981", letterSpacing: 2, textTransform: "uppercase" }}>
              Warm-up first — 10–15 min total
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {/* Cardio warm-up */}
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.3 }}>🚶</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: "bold", color: "var(--text)", marginBottom: 2 }}>10–15 min light cardio</div>
                <div style={{ fontSize: 11, color: "var(--muted3)", lineHeight: 1.4 }}>
                  Treadmill walk, stationary bike, or elliptical · fat-burning pace (Zone 2) · can talk but slightly breathless
                </div>
              </div>
            </div>
            <div style={{ height: 1, background: "var(--border)" }} />
            {/* Movement prep */}
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.3 }}>🤸</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: "bold", color: "var(--text)", marginBottom: 2 }}>Movement prep — 2 min</div>
                <div style={{ fontSize: 11, color: "var(--muted3)" }}>{WARMUP_PRESETS[dayData.warmup]}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Long-press hint (today only, incomplete) ── */}
      {isToday && dayExercises.length > 0 && dayDone < dayExercises.length && (
        <div style={{ fontSize: 11, color: "var(--muted3)", textAlign: "center", marginBottom: 10, letterSpacing: 0.5 }}>
          Tap dots to log sets · hold card to complete all
        </div>
      )}

      {/* ── Exercise list or rest day ── */}
      {dayExercises.length === 0 ? (
        <RestDayView
          isToday={isToday} todayStr={todayStr} todayAbbr={todayAbbr}
          completed={completed} completedWorkoutDates={completedWorkoutDates ?? []}
          getDayExercises={getDayExercises} missionDay={missionDay} prefs={prefs}
          startWorkout={startWorkout} setDemoEx={setDemoEx}
          startGentleSession={startGentleSession}
        />
      ) : (
        dayExercises.map((ex, idx) => {
          const allDone = isExerciseDone(completed, selectedDayStr, ex);
          const setsLogged = Array.from({ length: getSetCount(ex) }, (_, i) => i)
            .filter(i => completed[setKey(selectedDayStr, ex.name, i)]).length;
          const warn = hasCaution(ex);

          return (
            <div
              key={idx}
              role="button" tabIndex={0}
              aria-label={`${ex.name}, ${ex.sets}${allDone ? ", done" : ""} — open details`}
              onKeyDown={e => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setDemoEx(ex); } }}
              onTouchStart={() => {
                // Always clear the flag: it used to stay set after a long-press, which
                // swallowed every later tap on done cards and on other days.
                lpFired.current = false;
                if (isToday && !allDone) startLongPress(ex);
              }}
              onTouchEnd={cancelLongPress}
              onTouchMove={cancelLongPress}
              onClick={() => {
                if (lpFired.current) { lpFired.current = false; return; } // the click that ends a long-press
                setDemoEx(ex);
              }}
              style={{
                background: allDone ? "var(--success-surface)" : warn ? "var(--warn-surface)" : "var(--surface)",
                border: `1px solid ${allDone ? "var(--done-border)" : warn ? "#f59e0b44" : "var(--border)"}`,
                borderLeft: `3px solid ${allDone ? "#4ade80" : warn ? "#f59e0b" : dayData?.color || "var(--border)"}`,
                borderRadius: 11, marginBottom: 8, padding: "13px 14px",
                cursor: "pointer", userSelect: "none",
                animation: justCompleted === ex.name ? "completePop 0.5s ease" : "none",
              }}
            >
              {/* Name row */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{
                    fontSize: 14, fontWeight: "bold",
                    color: allDone ? "#4ade80" : "var(--text)",
                    textDecoration: allDone ? "line-through" : "none",
                    opacity: allDone ? 0.6 : 1,
                  }}>
                    {ex.name}
                  </span>
                  {warn && !allDone && (
                    <span style={{
                      marginLeft: 7, fontSize: 11, letterSpacing: 1, textTransform: "uppercase",
                      background: "#f59e0b22", border: "1px solid #f59e0b55",
                      borderRadius: 4, padding: "1px 5px", color: "#f59e0b",
                    }}>
                      Modify
                    </span>
                  )}
                </div>

                {/* Set dots — today only */}
                {isToday ? (
                  <div
                    style={{ display: "flex", gap: 5, alignItems: "center", flexShrink: 0 }}
                    onTouchStart={e => e.stopPropagation()}
                    onClick={e => e.stopPropagation()}
                  >
                    {Array.from({ length: getSetCount(ex) }, (_, i) => i).map(i => {
                      const val = completed[setKey(todayStr, ex.name, i)];
                      const done = !!val;
                      const reps = typeof val === "number" ? val : null;
                      return (
                        <button
                          key={i}
                          type="button"
                          aria-pressed={done}
                          aria-label={`${ex.name} set ${i + 1}${done ? (reps !== null ? `, ${reps} reps logged` : ", done") : ""}`}
                          onClick={() => handleSetTap(ex, i)}
                          style={{
                            padding: 0, fontFamily: "inherit",
                            width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            background: done ? "#4ade8022" : "transparent",
                            border: `2px solid ${done ? "#4ade80" : "var(--border3)"}`,
                            cursor: "pointer",
                            transition: "background 0.15s, border-color 0.15s",
                          }}
                        >
                          {done && (
                            <span style={{ fontSize: 11, color: "#4ade80", lineHeight: 1, fontWeight: "bold" }}>
                              {reps !== null ? reps : "✓"}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : allDone ? (
                  <span style={{ fontSize: 15, color: "#4ade80", flexShrink: 0 }}>✓</span>
                ) : setsLogged > 0 ? (
                  <span style={{ fontSize: 12, color: "var(--muted)", flexShrink: 0 }}>{setsLogged}/{getSetCount(ex)} sets</span>
                ) : null}
              </div>

              {/* Sets badge + notes */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 7 }}>
                <span style={{
                  background: "var(--surface3)", border: "1px solid var(--border3)",
                  borderRadius: 5, padding: "2px 8px",
                  fontSize: 11, fontWeight: "bold", flexShrink: 0,
                  color: warn ? "#f59e0b" : allDone ? "#4ade80" : dayData?.color || "var(--muted)",
                }}>
                  {ex.sets}
                </span>
                <span style={{
                  fontSize: 11, color: "var(--muted)",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>
                  {ex.notes}
                </span>
              </div>

              {/* Safer option: look at it, or swap it into today's workout */}
              {isToday && warn && !allDone && (() => {
                const subName = getSwapFor?.(ex);
                if (!subName) return null;
                const linkStyle = {
                  background: "none", border: "none", padding: "6px 0", color: "#f59e0b",
                  fontSize: 12, cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                };
                return (
                  <div
                    style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}
                    onClick={e => e.stopPropagation()}
                    onTouchStart={e => e.stopPropagation()}
                  >
                    <button onClick={() => { const sub = findExercise(subName); if (sub) setDemoEx(sub); }} style={linkStyle}>
                      ↪ Safer option: {subName}
                    </button>
                    <button
                      onClick={() => swapExercise(ex)}
                      aria-label={`Swap ${ex.name} for ${subName} today`}
                      style={{
                        padding: "5px 12px", borderRadius: 14, border: "1px solid #f59e0b88",
                        background: "#f59e0b22", color: "#f59e0b", fontSize: 12, fontWeight: "bold",
                        cursor: "pointer", fontFamily: "inherit",
                      }}
                    >Swap in</button>
                  </div>
                );
              })()}

              {/* This exercise replaced a flagged one */}
              {ex.swappedFrom && (
                <div
                  style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 12, color: "var(--muted)" }}
                  onClick={e => e.stopPropagation()}
                  onTouchStart={e => e.stopPropagation()}
                >
                  <span>↔ {ex.autoSwapped ? "Swapped for your limitations" : "Swapped in"} · was {ex.swappedFrom}</span>
                  {isToday && !allDone && (
                    <button
                      onClick={() => undoSwap(ex)}
                      aria-label={`Undo swap, bring back ${ex.swappedFrom}`}
                      style={{ background: "none", border: "none", padding: "6px 0", color: "var(--accent)", fontSize: 12, cursor: "pointer", fontFamily: "inherit", textDecoration: "underline" }}
                    >Undo</button>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}

      {unplanned.length > 0 && (
        <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 8, lineHeight: 1.5 }}>
          Also logged: {unplanned.join(", ")}
        </div>
      )}

      {/* ── Extra Activities ── */}
      <div style={{ marginTop: 20, marginBottom: 4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: "var(--muted3)", letterSpacing: 3, textTransform: "uppercase" }}>
            Extra Activities
          </div>
          {!isFuture && (
            <button
              onClick={() => setLogSheetOpen(true)}
              style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "5px 12px", borderRadius: 20,
                border: "1px solid #10b98144", background: "transparent",
                color: "#10b981", fontSize: 11, fontFamily: "inherit",
                cursor: "pointer", letterSpacing: 0.5,
              }}
            >
              + Log Activity
            </button>
          )}
        </div>

        {dayActivities.length === 0 ? (
          <div style={{ fontSize: 11, color: "var(--muted3)", padding: "2px 0 6px" }}>
            {isFuture
              ? "You can log activities once the day arrives."
              : "Log a walk, run, stretch, or anything extra you did."}
          </div>
        ) : (
          dayActivities.map(a => (
            <div key={a.id} style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              borderLeft: "3px solid #10b981",
              borderRadius: 11, padding: "11px 14px", marginBottom: 8,
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{a.emoji}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: "bold", color: "var(--text)" }}>
                  {a.label}
                  {a.value && (
                    <span style={{ fontWeight: "normal", color: "#10b981" }}> · {a.value} {a.unit}</span>
                  )}
                </div>
                {a.note && (
                  <div style={{ fontSize: 11, color: "var(--muted3)", marginTop: 2 }}>{a.note}</div>
                )}
              </div>
              {deleteActivity && (
                <button
                  aria-label={`Delete ${a.label} activity`}
                  onClick={() => deleteActivity(a.id)}
                  style={{
                    background: "none", border: "none", color: "var(--muted3)",
                    fontSize: 18, cursor: "pointer", padding: "2px 4px",
                    lineHeight: 1, flexShrink: 0,
                  }}
                >×</button>
              )}
            </div>
          ))
        )}
      </div>

      {/* ── Log Activity Sheet ── */}
      {logSheetOpen && (
        <LogActivitySheet
          date={selectedDayStr}
          onSave={addActivity}
          onClose={() => setLogSheetOpen(false)}
        />
      )}
    </>
  );
}
