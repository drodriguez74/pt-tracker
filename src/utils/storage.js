import { useState, useEffect } from "react";
import { addDays, localDateStr } from "./dates";

export function loadStorage(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or storage unavailable — keep running from memory
  }
}

/** useState that mirrors itself to localStorage as JSON. */
export function usePersistentState(key, fallback, migrate) {
  const [value, setValue] = useState(() => {
    const loaded = loadStorage(key, fallback);
    return migrate ? migrate(loaded) : loaded;
  });
  useEffect(() => { saveStorage(key, value); }, [key, value]);
  return [value, setValue];
}

// ── Backup / restore ──────────────────────────────────────────────────────────

const PREFIX = "pt-";
// Never exported: the API key is a secret, the session is transient.
const EXCLUDED = new Set(["pt-api-key", "pt-session"]);

export function exportData() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(PREFIX) && !EXCLUDED.has(key)) data[key] = localStorage.getItem(key);
  }
  return { app: "pt-tracker", version: 1, exportedAt: new Date().toISOString(), data };
}

/** Validates a backup object; returns the number of keys or throws. */
export function validateBackup(backup) {
  if (!backup || backup.app !== "pt-tracker" || typeof backup.data !== "object" || backup.data === null) {
    throw new Error("Not a PT Tracker backup file.");
  }
  const entries = Object.entries(backup.data);
  if (!entries.every(([k, v]) => k.startsWith(PREFIX) && typeof v === "string")) {
    throw new Error("Backup file is malformed.");
  }
  return entries.length;
}

/** Replaces all app data (except the API key) with the backup's contents. */
export function importData(backup) {
  validateBackup(backup);
  const stale = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(PREFIX) && key !== "pt-api-key") stale.push(key);
  }
  stale.forEach(k => localStorage.removeItem(k));
  for (const [k, v] of Object.entries(backup.data)) {
    if (!EXCLUDED.has(k)) localStorage.setItem(k, v);
  }
}

// ── Housekeeping ──────────────────────────────────────────────────────────────

const DATED_PREFIXES = ["pt-brief:", "pt-warn-dismissed:"];

/** Drops per-day cache keys older than `keepDays`. */
export function pruneDatedKeys(keepDays = 7, today = localDateStr()) {
  const cutoff = addDays(today, -keepDays);
  const stale = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const prefix = DATED_PREFIXES.find(p => key.startsWith(p));
    if (prefix && key.slice(prefix.length) < cutoff) stale.push(key);
  }
  stale.forEach(k => localStorage.removeItem(k));
  return stale.length;
}
