import { useRef, useState } from "react";
import ActivityIcon from "../components/ActivityIcon";
import { WARMUP_PRESETS, findExercise } from "../data/exercises";
import { weekSchedule, DAY_ABBRS } from "../data/schedule";
import { hasApiKey } from "../utils/aiCoach";
import { getWeekDates } from "../utils/dates";
import { getExercisesForDate, getSetCount, isExerciseDone, setKey, setsDoneCount } from "../utils/exercise";
import LogActivitySheet from "../components/schedule/LogActivitySheet";
import RecoveryWarning from "../components/schedule/RecoveryWarning";
import PreWorkoutBrief from "../components/schedule/PreWorkoutBrief";
import RestDayView from "../components/schedule/RestDayView";
import { tint } from "../utils/tint";

export default function ScheduleTab({
  selectedDay, setSelectedDay,
  dayData, dayExercises, dayDone,
  todayStr, completed,
  missionStartDate, weekProg,
  hasCaution, toggleSet, completeAllSets, startWorkout, setDemoEx,
  getSwapFor, swapExercise, undoSwap, startGentleSession,
  getLevelFor, changeLevel,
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
                background: isSelected ? tint(d.color, 9) : "var(--surface)",
                color: isSelected ? d.color : "var(--muted)",
                fontSize: 13, fontFamily: "inherit", cursor: "pointer",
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
              <div style={{ fontSize: 12, marginTop: 2, opacity: 0.75 }}>
                {d.focus.split(" ")[0]}
              </div>
              {/* Completion indicator */}
              <div style={{ marginTop: 6, display: "flex", justifyContent: "center" }}>
                {isRest && !restDayWorked ? (
                  <div style={{ width: 14, height: 2, borderRadius: 1, background: "var(--border2)" }} />
                ) : isDone || restDayWorked ? (
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: restDayWorked ? "var(--teal)" : d.color }} />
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

      {/* ── What's on ── */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
          <h1 style={{ fontFamily: "var(--display)", fontSize: 32, fontWeight: 700, lineHeight: 1.05, color: dayData?.color }}>
            {dayData?.focus}
          </h1>
          {dayExercises.length > 0 && (
            <div style={{ fontSize: 15, flexShrink: 0, color: dayDone === dayExercises.length ? "var(--done)" : "var(--muted)" }}>
              {dayDone} of {dayExercises.length} done
            </div>
          )}
        </div>
        {missionStartDate && weekProg && dayExercises.length > 0 && (
          <div style={{ fontSize: 15, color: "var(--muted)", marginTop: 4, display: "flex", justifyContent: "space-between", gap: 12 }}>
            <span>{weekProg.label} · {weekProg.sub}</span>
            <span style={{ fontWeight: 600, color: "var(--text)", flexShrink: 0 }}>{weekProg.sets}×{weekProg.reps}</span>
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
            color: dayDone === dayExercises.length ? "var(--muted)" : "var(--on-accent)",
            fontSize: 17, fontWeight: "bold",            fontFamily: "inherit", cursor: "pointer", marginBottom: 8,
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

      {/* ── Warm-up: there when wanted, out of the way otherwise ── */}
      {dayData?.warmup && WARMUP_PRESETS[dayData.warmup] && (
        <details style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "0 14px", marginBottom: 12 }}>
          <summary style={{ fontSize: 15, color: "var(--text)" }}>Warm up first, 10–15 min</summary>
          <div style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.5, paddingBottom: 14 }}>
            <p style={{ marginBottom: 8 }}>
              10–15 min light cardio: treadmill walk, stationary bike or elliptical. You can talk but are slightly breathless.
            </p>
            <p>Then 2 min of movement prep: {WARMUP_PRESETS[dayData.warmup].replaceAll(" · ", ", ")}.</p>
          </div>
        </details>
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
                border: `1px solid ${allDone ? "var(--done-border)" : warn ? "color-mix(in srgb, var(--warn) 27%, transparent)" : "var(--border)"}`,
                                borderLeft: `3px solid ${allDone ? "var(--done)" : warn ? "var(--warn)" : dayData?.color || "var(--border)"}`,
                borderRadius: 11, marginBottom: 8, padding: "13px 14px",
                cursor: "pointer", userSelect: "none",
                animation: justCompleted === ex.name ? "completePop 0.5s ease" : "none",
              }}
            >
              {/* Name row */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{
                    fontFamily: "var(--display)", fontSize: 22, fontWeight: 700,
                    color: allDone ? "var(--done)" : "var(--text)",
                    textDecoration: allDone ? "line-through" : "none",
                    opacity: allDone ? 0.6 : 1,
                  }}>
                    {ex.name}
                  </span>
                  {warn && !allDone && (
                    <span style={{
                      marginLeft: 7, fontSize: 13,                      background: "color-mix(in srgb, var(--warn) 13%, transparent)", border: "1px solid color-mix(in srgb, var(--warn) 33%, transparent)",
                      borderRadius: 4, padding: "1px 5px", color: "var(--warn)",
                    }}>
                      Modify
                    </span>
                  )}
                </div>

                <span style={{
                  fontFamily: "var(--display)", fontSize: 22, fontWeight: 700, flexShrink: 0,
                  color: warn ? "var(--warn)" : allDone ? "var(--done)" : dayData?.color || "var(--muted)",
                }}>
                  {allDone && !isToday ? "✓ " : ""}{ex.sets}
                </span>
              </div>

              {/* Tally boxes — today only */}
              {isToday && (
                <div
                  style={{ display: "flex", gap: 8, marginTop: 10 }}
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
                          flex: 1, height: 48, padding: 0, borderRadius: 6,
                          fontFamily: "var(--display)", fontSize: 22, fontWeight: 700,
                          background: done ? "var(--done)" : "transparent",
                          color: done ? "var(--on-done)" : "var(--muted)",
                          border: `2px solid ${done ? "var(--done)" : "var(--border3)"}`,
                          cursor: "pointer",
                          transition: "background 0.15s, border-color 0.15s",
                        }}
                      >
                        {done ? (reps !== null ? reps : "✓") : i + 1}
                      </button>
                    );
                  })}
                </div>
              )}
              {!isToday && !allDone && setsLogged > 0 && (
                <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 6 }}>{setsLogged}/{getSetCount(ex)} sets</div>
              )}

              <div style={{ fontSize: 15, color: "var(--muted)", marginTop: 8, lineHeight: 1.4 }}>
                {ex.notes}
              </div>

              {/* Safer option: look at it, or swap it into today's workout */}
              {isToday && warn && !allDone && (() => {
                const subName = getSwapFor?.(ex);
                if (!subName) return null;
                const linkStyle = {
                  background: "none", border: "none", padding: "6px 0", color: "var(--warn)",
                  fontSize: 14, cursor: "pointer", fontFamily: "inherit", textAlign: "left",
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
                        padding: "5px 12px", borderRadius: 14, border: "1px solid color-mix(in srgb, var(--warn) 53%, transparent)",
                        background: "color-mix(in srgb, var(--warn) 13%, transparent)", color: "var(--warn)", fontSize: 14, fontWeight: "bold",
                        cursor: "pointer", fontFamily: "inherit",
                      }}
                    >Swap in</button>
                  </div>
                );
              })()}

              {/* Harder or easier step, from the reps logged last time. Not once today's sets have started. */}
              {isToday && !warn && setsLogged === 0 && (() => {
                const level = getLevelFor?.(ex);
                if (!level) return null;
                const harder = level.direction === "harder";
                return (
                  <div
                    style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}
                    onClick={e => e.stopPropagation()}
                    onTouchStart={e => e.stopPropagation()}
                  >
                    <button
                      onClick={() => { const step = findExercise(level.name); if (step) setDemoEx(step); }}
                      style={{ flex: 1, minWidth: 180, minHeight: 44, padding: 0, background: "none", border: "none", color: "var(--text)", fontSize: 14, lineHeight: 1.4, cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
                    >
                      {harder ? "You beat the target last time. Try" : "Last time was tough. Try"}{" "}
                      <span style={{ textDecoration: "underline" }}>{level.name}</span>
                    </button>
                    <button
                      onClick={() => changeLevel(ex, level.name)}
                      aria-label={`Do ${level.name} instead of ${ex.name} today`}
                      style={{ minHeight: 44, padding: "0 16px", borderRadius: 22, border: "1px solid var(--border3)", background: "var(--surface2)", color: "var(--text)", fontSize: 14, fontWeight: "bold", cursor: "pointer", fontFamily: "inherit" }}
                    >Swap in</button>
                  </div>
                );
              })()}

              {/* This exercise replaced another */}
              {ex.swappedFrom && (
                <div
                  style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 14, color: "var(--muted)" }}
                  onClick={e => e.stopPropagation()}
                  onTouchStart={e => e.stopPropagation()}
                >
                  <span>↔ {ex.autoSwapped ? "Swapped for your limitations" : "Swapped in"} · was {ex.swappedFrom}</span>
                  {isToday && !allDone && (
                    <button
                      onClick={() => undoSwap(ex)}
                      aria-label={`Undo swap, bring back ${ex.swappedFrom}`}
                      style={{ background: "none", border: "none", padding: "6px 0", color: "var(--accent-text)", fontSize: 14, cursor: "pointer", fontFamily: "inherit", textDecoration: "underline" }}
                    >Undo</button>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}

      {isToday && dayExercises.length > 0 && dayDone < dayExercises.length && (
        <div style={{ fontSize: 14, color: "var(--muted)", textAlign: "center", marginTop: 4 }}>
          Tap a box to log a set. Hold a card to log them all.
        </div>
      )}

      {unplanned.length > 0 && (
        <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 8, lineHeight: 1.5 }}>
          Also logged: {unplanned.join(", ")}
        </div>
      )}

      {/* ── Extra Activities ── */}
      <div style={{ marginTop: 20, marginBottom: 4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 13, color: "var(--muted3)", }}>
            Extra activities
          </div>
          {!isFuture && (
            <button
              onClick={() => setLogSheetOpen(true)}
              style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "5px 12px", borderRadius: 20,
                border: "1px solid color-mix(in srgb, var(--teal) 27%, transparent)", background: "transparent",
                color: "var(--teal)", fontSize: 13, fontFamily: "inherit",
                cursor: "pointer",              }}
            >
              + Log Activity
            </button>
          )}
        </div>

        {dayActivities.length === 0 ? (
          <div style={{ fontSize: 13, color: "var(--muted3)", padding: "2px 0 6px" }}>
            {isFuture
              ? "You can log activities once the day arrives."
              : "Log a walk, run, stretch, or anything extra you did."}
          </div>
        ) : (
          dayActivities.map(a => (
            <div key={a.id} style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              borderLeft: "3px solid var(--teal)",
              borderRadius: 11, padding: "11px 14px", marginBottom: 8,
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <ActivityIcon type={a.type} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: "var(--text)" }}>
                  {a.label}
                  {a.value && (
                    <span style={{ fontWeight: "normal", color: "var(--teal)" }}> · {a.value} {a.unit}</span>
                  )}
                </div>
                {a.note && (
                  <div style={{ fontSize: 13, color: "var(--muted3)", marginTop: 2 }}>{a.note}</div>
                )}
              </div>
              {deleteActivity && (
                <button
                  aria-label={`Delete ${a.label} activity`}
                  onClick={() => deleteActivity(a.id)}
                  style={{
                    background: "none", border: "none", color: "var(--muted3)",
                    fontFamily: "var(--display)", fontSize: 18, cursor: "pointer", padding: "2px 4px",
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
