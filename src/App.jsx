import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { FiSun, FiMoon, FiBook, FiCalendar, FiTrendingUp, FiSettings, FiMessageSquare } from "react-icons/fi";
import { useWorkoutSession } from "./workout/useWorkoutSession";
import ActiveWorkoutView from "./workout/ActiveWorkoutView";
import ExerciseDemoModal from "./components/ExerciseDemoModal";
import Onboarding from "./components/Onboarding";
import Toast from "./components/Toast";
import CoachChat from "./components/CoachChat";
import LibraryTab from "./tabs/LibraryTab";
import ScheduleTab from "./tabs/ScheduleTab";
import ProgressTab from "./tabs/ProgressTab";
import SettingsTab from "./tabs/SettingsTab";
import { ALL_EXERCISES, AILMENTS } from "./data/exercises";
import { weekSchedule, DAY_ABBRS, TARGET_WORKOUTS, DEFAULT_PREFS, calcStreak } from "./data/schedule";
import { suggestLevel } from "./utils/levelUp";
import { localDateStr, addDays, daysBetween, getWeekDates } from "./utils/dates";
import { getSetCount, isExerciseDone, setKey, setsDoneCount } from "./utils/exercise";
import { applySwaps, buildDayExercises, buildGentleSession, progressionForWeek, safeSubstitute } from "./utils/rotation";
import { loadStorage, usePersistentState, pruneDatedKeys, requestPersistentStorage, saveStorage, writeStorage } from "./utils/storage";
import { BackupReminder, SaveFailureBanner } from "./components/StorageNotices";

// Pre-v1 data stored sets without a date prefix — stamp those with today.
function migrateCompleted(raw) {
  const today = localDateStr();
  const migrated = {};
  for (const [key, val] of Object.entries(raw)) {
    migrated[/^\d{4}-\d{2}-\d{2}:/.test(key) ? key : `${today}:${key}`] = val;
  }
  return migrated;
}

const STREAK_MILESTONES = [3, 7, 14, 30];

// ─── App ──────────────────────────────────────────────────────────────────────

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const t = loadStorage("pt-theme", "dark");
    document.documentElement.setAttribute("data-theme", t);
    return t;
  });
  const [onboarded, setOnboarded] = useState(() =>
    localStorage.getItem("pt-onboarded") === "true" ||
    localStorage.getItem("pt-mission-start") !== null
  );
  const [activeTab, setActiveTab] = useState("schedule");
  const [selectedCat, setSelectedCat] = useState("pushVariations");
  const [selectedDay, setSelectedDay] = useState(() => DAY_ABBRS[new Date().getDay()]);
  const [demoEx, setDemoEx] = useState(null);
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [toast, setToast] = useState(null);
  const [coachOpen, setCoachOpen] = useState(false);
  const prevStreakRef = useRef(null);

  // ── Persisted state ────────────────────────────────────────────────────────
  const [completed, setCompleted] = usePersistentState("pt-completed", {}, migrateCompleted);
  const [prefs, setPrefs] = usePersistentState("pt-prefs", DEFAULT_PREFS, p => ({ ...DEFAULT_PREFS, ...p }));
  const [completedWorkoutDates, setCompletedWorkoutDates] = usePersistentState("pt-completed-dates", []);
  const [activities, setActivities] = usePersistentState("pt-activities", []);
  const [missionStartDate, setMissionStartDate] = useState(() => localStorage.getItem("pt-mission-start"));
  // Today's manual exercise swaps: { date, map: { [originalName]: substituteName | false } }
  const [swapState, setSwapState] = usePersistentState("pt-swaps", { date: null, map: {} });

  useEffect(() => { pruneDatedKeys(); }, []);
  useEffect(() => { if (onboarded) requestPersistentStorage(); }, [onboarded]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveStorage("pt-theme", theme);
  }, [theme]);

  // ── Computed values ────────────────────────────────────────────────────────

  const todayStr = localDateStr();
  const missionDay = missionStartDate ? Math.max(1, daysBetween(missionStartDate, todayStr) + 1) : 1;
  const weekNumber = Math.floor((missionDay - 1) / 7);
  const gymType = prefs.gymType;

  const dayData = weekSchedule.find(d => d.day === selectedDay);
  const isTodaySelected = selectedDay === DAY_ABBRS[new Date().getDay()];
  const ailments = prefs.ailments;
  const autoSwap = prefs.autoSwap ?? true;
  const manualSwaps = swapState.date === todayStr ? swapState.map : null;

  // The selected tab is a day of this calendar week. Mission weeks start on any
  // weekday, so that day may belong to a different mission week than today.
  const selectedDateStr = getWeekDates(0)[weekSchedule.findIndex(d => d.day === selectedDay)];
  const selectedWeek = missionStartDate
    ? Math.floor(Math.max(0, daysBetween(missionStartDate, selectedDateStr)) / 7)
    : 0;

  const dayExercises = useMemo(
    () => applySwaps(buildDayExercises(selectedDay, { rotationWeek: selectedWeek, gymType }), {
      ailments, autoSwap, progressionWeek: selectedWeek,
      manual: (isTodaySelected && manualSwaps) || {},
    }),
    [selectedDay, selectedWeek, gymType, ailments, autoSwap, manualSwaps, isTodaySelected]
  );

  // Exercises for another day's session (make-up / train-ahead). The rotation is
  // offset so the same list won't repeat when that day arrives; sets and reps
  // still follow the current week's progression.
  const getDayExercises = useCallback(
    (dayAbbr, weekOffset = 0) => applySwaps(buildDayExercises(dayAbbr, {
      rotationWeek: weekNumber + weekOffset,
      progressionWeek: weekNumber,
      gymType,
    }), { ailments, autoSwap, progressionWeek: weekNumber }),
    [weekNumber, gymType, ailments, autoSwap]
  );

  const dayDone = dayExercises.filter(e => isExerciseDone(completed, selectedDateStr, e)).length;

  // ── Workout session ────────────────────────────────────────────────────────

  const markWorkoutDate = useCallback((dateStr) => {
    setCompletedWorkoutDates(prev => prev.includes(dateStr) ? prev : [...prev, dateStr]);
  }, [setCompletedWorkoutDates]);

  // Each set is saved the moment it's completed, so ending early, reloading,
  // or the OS killing the app never loses progress.
  // A workout belongs to the day it started, even if it runs past midnight.
  const handleSetLogged = useCallback((ex, setIdx, reps, date) => {
    setCompleted(p => ({ ...p, [setKey(date ?? localDateStr(), ex.name, setIdx)]: reps ?? true }));
  }, [setCompleted]);

  const handleWorkoutComplete = useCallback((finished) => {
    if (!finished.setsDone.some(n => n > 0)) return;
    const date = finished.date ?? localDateStr();
    if (finished.exercises.every(e => e.gentle)) {
      // A gentle session keeps the streak alive but is not a mission workout.
      const minutes = Math.max(1, Math.round((Date.now() - finished.startedAt) / 60000));
      setActivities(prev => [{
        id: Date.now().toString(), date, type: "stretch", emoji: "🧘",
        label: finished.label || "Gentle session", value: String(minutes), unit: "min", note: "",
      }, ...prev]);
    } else {
      markWorkoutDate(date);
    }
  }, [markWorkoutDate, setActivities]);

  const { session, startWorkout: startSession, completeSet, skipExercise, skipRest, endWorkout } = useWorkoutSession({
    onSetLogged: handleSetLogged,
    onComplete: handleWorkoutComplete,
    restSeconds: prefs.restDuration ?? 60,
  });

  // Starting a workout resumes from whatever is already logged today.
  const startWorkout = useCallback((exercises) => {
    startSession(exercises, exercises.map(ex => setsDoneCount(completed, todayStr, ex)));
  }, [startSession, completed, todayStr]);

  const startGentleSession = useCallback((catKey) => {
    const exercises = buildGentleSession(catKey, missionDay);
    if (exercises.length) startSession(exercises, exercises.map(() => 0), ALL_EXERCISES[catKey].label);
  }, [startSession, missionDay]);

  // Ticking every dot by hand also counts as completing today's workout.
  useEffect(() => {
    if (isTodaySelected && dayExercises.length > 0 && dayDone === dayExercises.length) {
      markWorkoutDate(todayStr);
    }
  }, [dayDone, dayExercises.length, isTodaySelected, todayStr, markWorkoutDate]);

  // ── Handlers ──────────────────────────────────────────────────────────────

  const toggleSet = (name, i) => {
    const k = setKey(todayStr, name, i);
    setCompleted(p => ({ ...p, [k]: !p[k] }));
  };

  const completeAllSets = (ex) => {
    setCompleted(p => {
      const next = { ...p };
      for (let i = 0; i < getSetCount(ex); i++) {
        const k = setKey(todayStr, ex.name, i);
        if (!next[k]) next[k] = true; // keep any reps already logged
      }
      return next;
    });
    navigator.vibrate?.([20, 50, 20]);
  };

  const addActivity = useCallback((activity) => {
    setActivities(prev => [activity, ...prev]);
  }, [setActivities]);

  const deleteActivity = useCallback((id) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  }, [setActivities]);

  const toggleAilment = (key) => {
    setPrefs(p => ({
      ...p,
      ailments: p.ailments.includes(key)
        ? p.ailments.filter(a => a !== key)
        : [...p.ailments, key],
    }));
  };

  const hasCaution = (ex) =>
    prefs.ailments.length > 0 && ex.caution?.some(c => prefs.ailments.includes(c));

  // ── Swaps (today only) ─────────────────────────────────────────────────────
  const setSwap = (originalName, value) => {
    setSwapState(prev => {
      const map = { ...(prev.date === todayStr ? prev.map : {}) };
      if (value === undefined) delete map[originalName];
      else map[originalName] = value;
      return { date: todayStr, map };
    });
  };
  /** Name of the safer exercise that could replace `ex` today, or null. */
  const getSwapFor = (ex) =>
    safeSubstitute(ex, prefs.ailments, new Set(dayExercises.map(e => e.name)))?.name ?? null;
  const swapExercise = (ex) => {
    const sub = getSwapFor(ex);
    if (sub) setSwap(ex.name, sub);
  };
  /** A harder or easier step suggested by the logged reps, or null. */
  const getLevelFor = (ex) => suggestLevel(ex, completed, {
    today: todayStr, missionStartDate, ailments: prefs.ailments, gymType,
    taken: new Set(dayExercises.map(e => e.name)),
  });
  // Like any swap, a level change lasts for today.
  const changeLevel = (ex, name) => setSwap(ex.swappedFrom ?? ex.name, name);
  // Undoing an automatic swap must pin the original, or it would just swap again.
  const undoSwap = (ex) => setSwap(ex.swappedFrom, ex.autoSwapped ? false : undefined);

  const startMission = (startDate = localDateStr()) => {
    writeStorage("pt-mission-start", startDate);
    setMissionStartDate(startDate);
  };

  const completeOnboarding = () => {
    startMission();
    writeStorage("pt-onboarded", "true");
    setOnboarded(true);
    setActiveTab("schedule");
  };

  const resetProgress = () => {
    setCompleted({});
    setCompletedWorkoutDates([]);
  };

  // A new mission keeps all history. If today's workout already counted for the
  // old one, the new mission starts tomorrow so it begins at zero.
  const restartMission = () => {
    const today = localDateStr();
    startMission(completedWorkoutDates.includes(today) ? addDays(today, 1) : today);
  };

  // ── Derived display values ─────────────────────────────────────────────────

  const filteredExercises = (() => {
    const q = search.toLowerCase();
    const base = search.length > 1
      ? Object.values(ALL_EXERCISES).flatMap(c => c.exercises).filter(e =>
          e.name.toLowerCase().includes(q) || e.notes.toLowerCase().includes(q)
        )
      : ALL_EXERCISES[selectedCat]?.exercises || [];
    return difficultyFilter === "all" ? base : base.filter(e => e.difficulty === difficultyFilter);
  })();

  // Mission progress counts only what happened since this mission began; history,
  // streaks and charts cover everything.
  const inMission = (date) => !missionStartDate || date >= missionStartDate;
  const workoutsCompleted = completedWorkoutDates.filter(inMission).length;
  const missionActiveDays = new Set(
    [...completedWorkoutDates, ...activities.map(a => a.date)].filter(d => inMission(d) && d <= todayStr)
  ).size;
  const missionComplete = workoutsCompleted >= TARGET_WORKOUTS;
  // Streak counts any active day — scheduled workout OR custom activity.
  // Scheduled rest days don't break it.
  const streak = useMemo(
    () => calcStreak([...completedWorkoutDates, ...activities.map(a => a.date)], { today: todayStr }),
    [completedWorkoutDates, activities, todayStr]
  );
  const activeAilments = AILMENTS.filter(a => prefs.ailments.includes(a.key));

  useEffect(() => {
    const prev = prevStreakRef.current;
    if (prev !== null && streak.current > prev && STREAK_MILESTONES.includes(streak.current)) {
      setToast(`${streak.current}-day streak! Keep it up.`);
    }
    prevStreakRef.current = streak.current;
  }, [streak.current]); // eslint-disable-line react-hooks/exhaustive-deps

  const inputStyle = {
    width: "100%", boxSizing: "border-box",
    background: "var(--surface0)", border: "1px solid var(--border2)",
    borderRadius: 10, padding: "10px 14px",
    color: "var(--text)", fontSize: 16, fontFamily: "inherit",
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  if (!onboarded) {
    return (
      <>
        <SaveFailureBanner />
        <Onboarding
          prefs={prefs} setPrefs={setPrefs}
          toggleAilment={toggleAilment}
          onComplete={completeOnboarding}
        />
      </>
    );
  }

  // ── Active workout full-screen takeover ────────────────────────────────────
  if (session.phase !== "idle") {
    return (
      <>
        <SaveFailureBanner />
        <ActiveWorkoutView
        session={session}
        dayData={session.label ? { focus: session.label, color: "var(--session)" } : dayData}
        onCompleteSet={completeSet}
        onSkipExercise={skipExercise}
        onSkipRest={skipRest}
        onEnd={endWorkout}
        onViewDemo={setDemoEx}
        hasCaution={hasCaution}
        />
        <ExerciseDemoModal demoEx={demoEx} setDemoEx={setDemoEx} prefs={prefs} AILMENTS={AILMENTS} />
      </>
    );
  }

  return (
    <div className="app-shell" style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--body)", maxWidth: "var(--shell)", margin: "0 auto" }}>

      <SaveFailureBanner />

      {/* ── Header ── */}
      <div style={{ background: "var(--header-bg)", borderBottom: "1px solid var(--border)", padding: "14px var(--content-px)", position: "sticky", top: 0, zIndex: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 2 }}>
              {getGreeting()}{prefs.name ? `, ${prefs.name}` : ""}
            </div>
            <div style={{ fontFamily: "var(--display)", fontSize: 22, fontWeight: 700, lineHeight: 1 }}>Operation Fit</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          <button
            aria-label="Open AI coach"
            onClick={() => setCoachOpen(true)}
            style={{
              background: "var(--surface2)", border: "1px solid var(--border2)",
              borderRadius: 10, width: 44, height: 44, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text)",
            }}
          ><FiMessageSquare size={18} /></button>
          <button
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}
            style={{
              background: "var(--surface2)", border: "1px solid var(--border2)",
              borderRadius: 10, width: 44, height: 44, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--muted)", flexShrink: 0,
            }}
          >{theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}</button>
          </div>
        </div>
      </div>

      <div style={{ padding: "14px var(--content-px) 88px" }}>
        {activeTab === "library" && (
          <LibraryTab
            search={search} setSearch={setSearch}
            difficultyFilter={difficultyFilter} setDifficultyFilter={setDifficultyFilter}
            selectedCat={selectedCat} setSelectedCat={setSelectedCat}
            setDemoEx={setDemoEx}
            hasCaution={hasCaution}
            filteredExercises={filteredExercises}
            inputStyle={inputStyle}
          />
        )}
        {activeTab === "schedule" && (
          <BackupReminder todayStr={todayStr} recordCount={completedWorkoutDates.length + activities.length} />
        )}
        {activeTab === "schedule" && (
          <ScheduleTab
            selectedDay={selectedDay} setSelectedDay={setSelectedDay}
            dayData={dayData} dayExercises={dayExercises} dayDone={dayDone}
            todayStr={todayStr} completed={completed}
            missionStartDate={missionStartDate} weekProg={progressionForWeek(selectedWeek)}
            hasCaution={hasCaution} toggleSet={toggleSet}
            getSwapFor={getSwapFor} swapExercise={swapExercise} undoSwap={undoSwap}
            getLevelFor={getLevelFor} changeLevel={changeLevel}
            startGentleSession={startGentleSession}
            completeAllSets={completeAllSets}
            startWorkout={startWorkout} setDemoEx={setDemoEx}
            prefs={prefs}
            completedWorkoutDates={completedWorkoutDates}
            getDayExercises={getDayExercises}
            missionDay={missionDay}
            activities={activities}
            addActivity={addActivity}
            deleteActivity={deleteActivity}
          />
        )}
        {activeTab === "progress" && (
          <ProgressTab
            streak={streak}
            missionComplete={missionComplete}
            workoutsCompleted={workoutsCompleted}
            missionActiveDays={missionActiveDays}
            missionDay={missionDay}
            weekNumber={weekNumber}
            completedWorkoutDates={completedWorkoutDates}
            completed={completed}
            activeAilments={activeAilments}
            prefs={prefs}
            restartMission={restartMission}
            setActiveTab={setActiveTab}
            activities={activities}
          />
        )}
        {activeTab === "settings" && (
          <SettingsTab
            prefs={prefs} setPrefs={setPrefs}
            toggleAilment={toggleAilment}
            restartMission={restartMission}
            resetProgress={resetProgress}
            inputStyle={inputStyle}
          />
        )}
      </div>

      {/* ── Bottom Nav ── */}
      <nav aria-label="Main" style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: "var(--shell)",
        background: "var(--header-bg)", borderTop: "1px solid var(--border)",
        display: "flex", zIndex: 50,
        paddingBottom: "max(8px, env(safe-area-inset-bottom))",
      }}>
        {[
          { key: "library",  label: "Library",  Icon: FiBook },
          { key: "schedule", label: "Today",    Icon: FiCalendar },
          { key: "progress", label: "Progress", Icon: FiTrendingUp },
          { key: "settings", label: "Settings", Icon: FiSettings },
        ].map(({ key, label, Icon }) => {
          const active = activeTab === key;
          return (
            <button key={key} onClick={() => setActiveTab(key)} aria-current={active ? "page" : undefined} style={{
              flex: 1, display: "flex", flexDirection: "column",
              alignItems: "center", gap: 3, background: "none", border: "none",
              cursor: "pointer", padding: "10px 0 6px", fontFamily: "inherit",
              position: "relative",
            }}>
              <div style={{
                position: "absolute", top: 0, left: "25%", right: "25%",
                height: 2, borderRadius: "0 0 2px 2px",
                background: active ? "var(--accent)" : "transparent",
                transition: "background 0.2s",
              }} />
              <Icon size={20} color={active ? "var(--accent)" : "var(--muted)"} />
              <span style={{
                fontSize: 13,                color: active ? "var(--accent-text)" : "var(--muted)",
                fontFamily: "inherit",
              }}>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Exercise demo modal */}
      <ExerciseDemoModal demoEx={demoEx} setDemoEx={setDemoEx} prefs={prefs} AILMENTS={AILMENTS} />

      {/* Toast */}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}


      {/* ── AI Coach Chat ── */}
      <CoachChat
        isOpen={coachOpen}
        onClose={() => setCoachOpen(false)}
        prefs={prefs}
        missionDay={missionDay}
        weekNumber={weekNumber}
        streak={streak}
        dayData={dayData}
        dayExercises={dayExercises}
        completed={completed}
        completedWorkoutDates={completedWorkoutDates}
        activities={activities}
        AILMENTS={AILMENTS}
      />
    </div>
  );
}
