import { useState, useEffect } from "react";
import { addDays, localDateStr } from "./dates";
import { isValidEntry } from "./backupSchema";

export function loadStorage(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

// Keys whose latest write failed. The UI warns while there are any.
const failedKeys = new Set();
const listeners = new Set();
const notify = () => listeners.forEach(listener => listener());

export function subscribeSaveFailures(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
export const hasSaveFailure = () => failedKeys.size > 0;
export function dismissSaveFailure() {
  failedKeys.clear();
  notify();
}

/** Writes a string. Never throws: a failure is logged and reported instead. */
export function writeStorage(key, raw) {
  try {
    localStorage.setItem(key, raw);
    if (failedKeys.delete(key)) notify();
    return true;
  } catch (error) {
    // quota exceeded or storage unavailable — keep running from memory
    console.error(`Couldn't save ${key}:`, error);
    failedKeys.add(key);
    notify();
    return false;
  }
}

export function saveStorage(key, value) {
  return writeStorage(key, JSON.stringify(value));
}

/** Asks the browser not to evict our data when the device runs low on space. */
export function requestPersistentStorage() {
  navigator.storage?.persist?.().catch(() => {});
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
const BACKUP_VERSION = 1;
// Never exported: the API key is a secret, the session is transient.
const EXCLUDED = new Set(["pt-api-key", "pt-session"]);

export function exportData() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(PREFIX) && !EXCLUDED.has(key)) data[key] = localStorage.getItem(key);
  }
  return { app: "pt-tracker", version: BACKUP_VERSION, exportedAt: new Date().toISOString(), data };
}

/** Saves a backup file through the browser's download flow. */
export function downloadBackup() {
  writeStorage("pt-last-backup", localDateStr());
  const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pt-tracker-backup-${localDateStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/** Validates a backup object; returns the number of keys or throws. */
export function validateBackup(backup) {
  if (!backup || backup.app !== "pt-tracker" || typeof backup.data !== "object" || backup.data === null) {
    throw new Error("Not an Operation Fit backup file.");
  }
  const entries = Object.entries(backup.data);
  if (!entries.every(([k, v]) => k.startsWith(PREFIX) && typeof v === "string")) {
    throw new Error("Backup file is malformed.");
  }
  if (backup.version !== BACKUP_VERSION) {
    throw new Error("This backup's format version isn't supported by this app.");
  }
  const damaged = entries.find(([k, v]) => !EXCLUDED.has(k) && !isValidEntry(k, v));
  if (damaged) throw new Error(`Backup file is damaged (${damaged[0]}). Nothing was changed.`);
  return entries.length;
}

/** Every app key except the API key, which import never touches. */
function replaceableKeys() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(PREFIX) && key !== "pt-api-key") keys.push(key);
  }
  return keys;
}

function replaceAll(entries) {
  replaceableKeys().forEach(k => localStorage.removeItem(k));
  for (const [k, v] of entries) localStorage.setItem(k, v);
}

/**
 * Replaces all app data (except the API key) with the backup's contents.
 * If writing fails, the previous data is put back.
 */
export function importData(backup) {
  validateBackup(backup);
  const previous = replaceableKeys().map(k => [k, localStorage.getItem(k)]);
  try {
    replaceAll(Object.entries(backup.data).filter(([k]) => !EXCLUDED.has(k)));
  } catch {
    replaceAll(previous);
    throw new Error("Couldn't save the backup on this device. Your data is unchanged.");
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
