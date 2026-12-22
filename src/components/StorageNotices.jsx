import { useState, useSyncExternalStore } from "react";
import { daysBetween } from "../utils/dates";
import {
  dismissSaveFailure, downloadBackup, hasSaveFailure, subscribeSaveFailures, writeStorage,
} from "../utils/storage";

const REMIND_AFTER_DAYS = 14;
const SNOOZE_DAYS = 7;
const WORTH_BACKING_UP = 5; // workouts + activities

const button = {
  padding: "8px 14px", borderRadius: 9, border: "1px solid var(--border2)",
  background: "transparent", color: "var(--text)", fontSize: 15,
  fontFamily: "inherit", cursor: "pointer",
};
const box = {
  background: "var(--warn-surface)", border: "1px solid color-mix(in srgb, var(--warn) 53%, transparent)", borderRadius: 11,
  padding: "12px 14px", fontSize: 15, color: "var(--text)", lineHeight: 1.45,
};

/** Shown over every screen, including a workout, while a write has failed. */
export function SaveFailureBanner() {
  const failed = useSyncExternalStore(subscribeSaveFailures, hasSaveFailure);
  if (!failed) return null;
  return (
    <div role="alert" style={{ position: "fixed", top: 8, left: 8, right: 8, maxWidth: 464, margin: "0 auto", zIndex: 600 }}>
      <div style={{ ...box, background: "var(--surface)" }}>
        <strong>Couldn&apos;t save your latest changes.</strong> They may be lost when you close the app.
        Free up device storage. A backup holds only what was saved.
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <button onClick={downloadBackup} style={button}>Export backup</button>
          <button onClick={dismissSaveFailure} aria-label="Dismiss save warning" style={button}>Dismiss</button>
        </div>
      </div>
    </div>
  );
}

const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export function BackupReminder({ todayStr, recordCount }) {
  const [handled, setHandled] = useState(false);
  const lastBackup = read("pt-last-backup");
  const snoozed = read("pt-backup-snooze");

  const due =
    recordCount >= WORTH_BACKING_UP &&
    !(lastBackup && daysBetween(lastBackup, todayStr) < REMIND_AFTER_DAYS) &&
    !(snoozed && daysBetween(snoozed, todayStr) < SNOOZE_DAYS);
  if (handled || !due) return null;

  return (
    <div style={{ ...box, marginBottom: 12 }}>
      Back up your history. It is stored only in this browser.
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => { downloadBackup(); setHandled(true); }} style={button}>Export backup</button>
        <button onClick={() => { writeStorage("pt-backup-snooze", todayStr); setHandled(true); }} style={button}>Later</button>
      </div>
    </div>
  );
}
