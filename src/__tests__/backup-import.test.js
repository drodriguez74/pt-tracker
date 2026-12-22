import { describe, it, expect, beforeEach } from "vitest";
import { exportData, importData, validateBackup } from "../utils/storage";

class MemoryStorage {
  constructor() { this.map = new Map(); this.failOn = null; }
  get length() { return this.map.size; }
  key(i) { return [...this.map.keys()][i] ?? null; }
  getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) {
    if (this.failOn?.(k, v)) throw new Error("QuotaExceededError");
    this.map.set(k, String(v));
  }
  removeItem(k) { this.map.delete(k); }
}

beforeEach(() => { globalThis.localStorage = new MemoryStorage(); });

const backupOf = (data, version = 1) => ({ app: "pt-tracker", version, data });
const snapshot = () => Object.fromEntries(localStorage.map);

// One of everything the app writes.
const REAL_DATA = {
  "pt-completed": '{"2026-11-12:Plank (standard)-0":true,"2026-11-12:Incline Push-up-1":12,"2026-11-12:Wall Push-up-0":false}',
  "pt-completed-dates": '["2026-11-12"]',
  "pt-activities": '[{"id":"1","date":"2026-11-12","type":"walk","emoji":"🚶","label":"Walk","value":"2","unit":"miles","note":""}]',
  "pt-prefs": '{"name":"Sam","ageRange":"40–49","ailments":["knees"],"gymType":"home","restDuration":45,"autoSwap":false}',
  "pt-swaps": '{"date":"2026-11-12","map":{"Chair Dip":"Tricep Push-up","Wall Push-up":false}}',
  "pt-theme": '"light"',
  "pt-mission-start": "2026-11-01",
  "pt-onboarded": "true",
  "pt-coach-history": '[{"role":"user","content":"hi"}]',
  "pt-weekly-narrative": '{"date":"2026-11-12","text":"Good week."}',
  "pt-brief:2026-11-12": "• warm up",
  "pt-form-tips:Plank (standard):knees": "• brace",
  "pt-warn-dismissed:2026-11-12": "true",
};

describe("importing a backup", () => {
  it("accepts everything the app itself writes", () => {
    for (const [k, v] of Object.entries(REAL_DATA)) localStorage.setItem(k, v);
    const backup = JSON.parse(JSON.stringify(exportData()));
    localStorage.map.clear();
    importData(backup);
    expect(snapshot()).toEqual(REAL_DATA);
  });

  it("accepts the empty values of a fresh install", () => {
    expect(() => validateBackup(backupOf({
      "pt-completed": "{}", "pt-completed-dates": "[]", "pt-activities": "[]",
      "pt-swaps": '{"date":null,"map":{}}',
    }))).not.toThrow();
  });

  it.each([
    ["pt-prefs", '{"ailments":null}'],
    ["pt-prefs", "null"],
    ["pt-completed", "[]"],
    ["pt-completed", "{not json"],
    ["pt-completed-dates", "{}"],
    ["pt-completed-dates", '["yesterday"]'],
    ["pt-activities", "[null]"],
    ["pt-activities", '[{"id":"1","date":"2026-11-12"}]'],
    ["pt-swaps", '{"date":null}'],
    ["pt-coach-history", '[{"role":"user"}]'],
    ["pt-mission-start", "soon"],
  ])("rejects a damaged %s (%s) without touching data", (key, value) => {
    localStorage.setItem("pt-completed-dates", '["2026-11-12"]');
    const before = snapshot();
    expect(() => importData(backupOf({ [key]: value }))).toThrow(new RegExp(`damaged.*${key}`));
    expect(snapshot()).toEqual(before);
  });

  it("rejects a backup from a different format version", () => {
    expect(() => validateBackup(backupOf({}, 2))).toThrow(/version/);
  });

  it("puts the old data back if writing fails partway", () => {
    for (const [k, v] of Object.entries(REAL_DATA)) localStorage.setItem(k, v);
    localStorage.setItem("pt-session", '{"phase":"resting"}');
    localStorage.setItem("pt-api-key", "sk-ant-secret");
    const before = snapshot();
    localStorage.failOn = (_k, v) => v === '["2026-01-02"]';

    expect(() => importData(backupOf({
      "pt-completed": "{}", "pt-completed-dates": '["2026-01-02"]',
    }))).toThrow(/unchanged/);
    expect(snapshot()).toEqual(before);
  });
});
