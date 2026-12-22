import { useState } from "react";
import { exerciseCategoryMap } from "../../data/exercises";
import { addDays } from "../../utils/dates";
import { getExercisesForDate } from "../../utils/exercise";
import { writeStorage } from "../../utils/storage";

const MUSCLE_GROUPS = {
  pushVariations: "push", dipsTriCeps: "push",
  pullVariations: "pull", back: "pull",
  lowerBody: "lower", core: "core",
};
const MUSCLE_LABELS = { push: "Push", pull: "Pull", lower: "Lower body", core: "Core" };

function getMuscleGroupMap(exerciseNames) {
  const map = new Map();
  for (const name of exerciseNames) {
    const group = MUSCLE_GROUPS[exerciseCategoryMap[name]];
    if (group) {
      if (!map.has(group)) map.set(group, []);
      map.get(group).push(name);
    }
  }
  return map;
}

export function buildWarnings(completed, dayExercises, todayStr) {
  const warnings = [];
  const yesterday = addDays(todayStr, -1);
  const ydayNames = getExercisesForDate(completed, yesterday);

  if (ydayNames.length > 0) {
    const ydayGroups = getMuscleGroupMap(ydayNames);
    const todayGroups = getMuscleGroupMap(dayExercises.map(e => e.name));
    for (const [group] of todayGroups) {
      if (ydayGroups.has(group)) {
        const examples = ydayGroups.get(group).slice(0, 2).join(", ");
        warnings.push({ type: "overlap", group, examples });
      }
    }
  }

  let streak = 0;
  for (let i = 1; i <= 5; i++) {
    const d = addDays(todayStr, -i);
    if (getExercisesForDate(completed, d).length > 0) streak++;
    else break;
  }
  if (streak >= 3) warnings.push({ type: "streak", streak });

  return warnings;
}

export default function RecoveryWarning({ completed, dayExercises, todayStr }) {
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem(`pt-warn-dismissed:${todayStr}`) === "true"
  );

  const warnings = buildWarnings(completed, dayExercises, todayStr);
  if (dismissed || !warnings.length) return null;

  function dismiss() {
    writeStorage(`pt-warn-dismissed:${todayStr}`, "true");
    setDismissed(true);
  }

  return (
    <details style={{
      background: "var(--warn-surface)", border: "1px solid var(--caution-border)",
      borderRadius: 10, padding: "0 14px", marginBottom: 8,
    }}>
      <summary style={{ fontSize: 15, color: "var(--warn)" }}>
        {warnings.length === 1 ? "1 recovery note" : `${warnings.length} recovery notes`}
      </summary>
      {warnings.map((w, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: i < warnings.length - 1 ? 6 : 0 }}>
          <span style={{ color: "var(--warn)", fontSize: 13, marginTop: 2, flexShrink: 0 }}>▸</span>
          <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.45 }}>
            {w.type === "overlap"
              ? <><span style={{ color: "var(--text)", fontWeight: "bold" }}>{MUSCLE_LABELS[w.group]}</span> muscles hit yesterday ({w.examples}) — reduce volume or sub easier variants</>
              : <><span style={{ color: "var(--text)", fontWeight: "bold" }}>{w.streak} training days</span> in a row — consider lighter effort today</>
            }
          </span>
        </div>
      ))}
      <button
        aria-label="Dismiss recovery warning"
        onClick={dismiss}
        style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 14, fontFamily: "inherit", textDecoration: "underline", padding: 0 }}
      >Hide for today</button>
    </details>
  );
}
