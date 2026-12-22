import { describe, it, expect, beforeEach } from "vitest";
import { exportData, importData, validateBackup, pruneDatedKeys, loadStorage } from "../utils/storage";

// Minimal in-memory localStorage for the node test environment.
class MemoryStorage {
  constructor() { this.map = new Map(); }
  get length() { return this.map.size; }
  key(i) { return [...this.map.keys()][i] ?? null; }
  getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) { this.map.set(k, String(v)); }
  removeItem(k) { this.map.delete(k); }
}

beforeEach(() => { globalThis.localStorage = new MemoryStorage(); });

describe("backup", () => {
  it("exports app data but never the API key or live session", () => {
    localStorage.setItem("pt-completed", '{"a":true}');
    localStorage.setItem("pt-api-key", "sk-ant-secret");
    localStorage.setItem("pt-session", "{}");
    localStorage.setItem("unrelated", "x");
    const backup = exportData();
    expect(backup.app).toBe("pt-tracker");
    expect(Object.keys(backup.data)).toEqual(["pt-completed"]);
    expect(JSON.stringify(backup)).not.toContain("sk-ant-secret");
  });

  it("round-trips, replacing existing data but keeping the API key", () => {
    localStorage.setItem("pt-completed", '{"old":true}');
    const activities = '[{"id":"1","date":"2026-11-12","type":"walk","label":"Walk"}]';
    localStorage.setItem("pt-activities", activities);
    const backup = JSON.parse(JSON.stringify(exportData()));

    localStorage.setItem("pt-completed", '{"newer":true}');
    localStorage.setItem("pt-coach-history", "[]");
    localStorage.setItem("pt-api-key", "sk-ant-secret");
    localStorage.setItem("unrelated", "x");

    importData(backup);
    expect(localStorage.getItem("pt-completed")).toBe('{"old":true}');
    expect(localStorage.getItem("pt-activities")).toBe(activities);
    expect(localStorage.getItem("pt-coach-history")).toBeNull();
    expect(localStorage.getItem("pt-api-key")).toBe("sk-ant-secret");
    expect(localStorage.getItem("unrelated")).toBe("x");
  });

  it("rejects files that aren't backups, without touching data", () => {
    localStorage.setItem("pt-completed", '{"keep":true}');
    expect(() => importData({ hello: "world" })).toThrow(/Not an Operation Fit backup/);
    expect(() => validateBackup({ app: "pt-tracker", data: { evil: "x" } })).toThrow(/malformed/);
    expect(() => validateBackup({ app: "pt-tracker", data: { "pt-x": 5 } })).toThrow(/malformed/);
    expect(localStorage.getItem("pt-completed")).toBe('{"keep":true}');
  });
});

describe("pruneDatedKeys", () => {
  it("drops per-day caches older than the window and nothing else", () => {
    localStorage.setItem("pt-brief:2026-10-01", "old");
    localStorage.setItem("pt-warn-dismissed:2026-11-01", "true");
    localStorage.setItem("pt-brief:2026-11-10", "recent");
    localStorage.setItem("pt-form-tips:Plank:knees", "tips");
    localStorage.setItem("pt-completed", "{}");
    expect(pruneDatedKeys(7, "2026-11-12")).toBe(2);
    expect(localStorage.getItem("pt-brief:2026-10-01")).toBeNull();
    expect(localStorage.getItem("pt-brief:2026-11-10")).toBe("recent");
    expect(localStorage.getItem("pt-form-tips:Plank:knees")).toBe("tips");
    expect(localStorage.getItem("pt-completed")).toBe("{}");
  });
});

describe("loadStorage", () => {
  it("falls back on missing or corrupt values", () => {
    localStorage.setItem("bad", "{not json");
    expect(loadStorage("bad", 7)).toBe(7);
    expect(loadStorage("missing", "x")).toBe("x");
  });
});
