import { useEffect, useRef, useState } from "react";
import { AILMENTS } from "../data/exercises";
import { AGE_RANGES, GYM_TYPES } from "../data/schedule";
import { getApiKey, setApiKey } from "../utils/aiCoach";
import { localDateStr } from "../utils/dates";
import { exportData, importData, validateBackup } from "../utils/storage";

function SectionHeader({ label }) {
  return (
    <div style={{
      fontSize: 11, color: "var(--muted3)", letterSpacing: 3,
      textTransform: "uppercase", marginTop: 24, marginBottom: 8,
    }}>{label}</div>
  );
}

function Card({ children, danger }) {
  return (
    <div style={{
      background: danger ? "#1a080822" : "var(--surface)",
      border: `1px solid ${danger ? "var(--danger-border)" : "var(--border)"}`,
      borderRadius: 13, overflow: "hidden",
    }}>
      {children}
    </div>
  );
}

function Row({ children, style }) {
  return (
    <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border-subtle)", ...style }}>
      {children}
    </div>
  );
}

const labelStyle = { fontSize: 11, color: "var(--muted3)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 };

/** Destructive action that needs a second tap within a few seconds. */
function ConfirmButton({ label, confirmLabel = "Tap again to confirm", onConfirm, style }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <button
      onClick={() => { if (armed) { setArmed(false); onConfirm(); } else setArmed(true); }}
      style={{ ...style, ...(armed ? { background: "#ef4444", color: "#fff", borderColor: "#ef4444" } : null) }}
    >{armed ? confirmLabel : label}</button>
  );
}

// ── AI Coach key ──────────────────────────────────────────────────────────────

function ApiKeySection({ inputStyle }) {
  const [saved, setSaved] = useState(() => getApiKey());
  const [draft, setDraft] = useState("");
  const masked = saved ? `${saved.slice(0, 7)}…${saved.slice(-4)}` : "";

  function save() {
    setApiKey(draft);
    setSaved(getApiKey());
    setDraft("");
  }
  function remove() {
    setApiKey("");
    setSaved("");
  }

  return (
    <Card>
      <Row style={{ borderBottom: "none" }}>
        <label htmlFor="api-key" style={{ ...labelStyle, display: "block" }}>Anthropic API Key</label>
        {saved ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ flex: 1, fontSize: 13, fontFamily: "monospace", color: "var(--text)" }}>{masked}</div>
            <button onClick={remove} style={{
              padding: "8px 14px", borderRadius: 9, border: "1px solid var(--border2)",
              background: "transparent", color: "var(--muted)", fontSize: 12,
              fontFamily: "inherit", cursor: "pointer",
            }}>Remove</button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 8 }}>
            <input
              id="api-key"
              type="password"
              autoComplete="off"
              value={draft}
              onChange={e => setDraft(e.target.value)}
              placeholder="sk-ant-…"
              style={{ ...inputStyle, background: "var(--surface2)", flex: 1 }}
            />
            <button onClick={save} disabled={!draft.trim()} style={{
              padding: "0 16px", borderRadius: 10, border: "none",
              background: draft.trim() ? "var(--accent)" : "var(--surface3)",
              color: draft.trim() ? "#fff" : "var(--muted3)",
              fontSize: 13, fontWeight: "bold", fontFamily: "inherit",
              cursor: draft.trim() ? "pointer" : "default", flexShrink: 0,
            }}>Save</button>
          </div>
        )}
        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>
          Enables coach chat, form tips, the pre-workout brief, and the weekly summary.
          The key is stored only on this device and is never included in backups.
        </div>
      </Row>
    </Card>
  );
}

// ── Backup / restore ──────────────────────────────────────────────────────────

function DataSection() {
  const fileRef = useRef(null);
  const [pending, setPending] = useState(null); // { backup, count, name }
  const [status, setStatus] = useState(null);   // { ok, text }

  function handleExport() {
    const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pt-tracker-backup-${localDateStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({ ok: true, text: "Backup downloaded." });
  }

  async function handleFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const backup = JSON.parse(await file.text());
      const count = validateBackup(backup);
      setPending({ backup, count, name: file.name });
      setStatus(null);
    } catch (err) {
      setPending(null);
      setStatus({ ok: false, text: err instanceof SyntaxError ? "That file isn't valid JSON." : err.message });
    }
  }

  function confirmImport() {
    importData(pending.backup);
    window.location.reload(); // re-read everything from storage
  }

  const btn = {
    flex: 1, padding: "10px 0", borderRadius: 9,
    border: "1px solid var(--border2)", background: "transparent",
    color: "var(--text)", fontSize: 13, fontFamily: "inherit", cursor: "pointer",
  };

  return (
    <Card>
      <Row style={{ borderBottom: "none" }}>
        <div style={{ fontSize: 13, fontWeight: "bold", marginBottom: 3 }}>Backup &amp; Restore</div>
        <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.4, marginBottom: 12 }}>
          Your history lives only in this browser. Export a backup file now and then, or to move to another device.
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={handleExport} style={btn}>Export backup</button>
          <button onClick={() => fileRef.current?.click()} style={btn}>Import backup…</button>
          <input ref={fileRef} type="file" accept="application/json,.json" onChange={handleFile} hidden />
        </div>
        {pending && (
          <div role="alert" style={{ marginTop: 12, padding: "10px 12px", borderRadius: 9, background: "var(--warn-surface)", border: "1px solid #f59e0b44" }}>
            <div style={{ fontSize: 12, color: "var(--text)", lineHeight: 1.5, marginBottom: 10 }}>
              Replace <strong>all current data</strong> on this device with <strong>{pending.name}</strong>
              {pending.backup.exportedAt ? ` (exported ${pending.backup.exportedAt.slice(0, 10)})` : ""}? This can't be undone.
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setPending(null)} style={btn}>Cancel</button>
              <button onClick={confirmImport} style={{ ...btn, border: "none", background: "#f59e0b", color: "#000", fontWeight: "bold" }}>Replace data</button>
            </div>
          </div>
        )}
        {status && (
          <div role="status" style={{ fontSize: 12, marginTop: 10, color: status.ok ? "#4ade80" : "#ef4444" }}>{status.text}</div>
        )}
      </Row>
    </Card>
  );
}

export default function SettingsTab({
  prefs, setPrefs,
  toggleAilment,
  restartMission, resetProgress,
  inputStyle,
}) {
  return (
    <>
      {/* ── Profile ── */}
      <SectionHeader label="Profile" />
      <Card>
        <Row>
          <label htmlFor="pref-name" style={{ ...labelStyle, display: "block" }}>Name</label>
          <input
            id="pref-name"
            value={prefs.name}
            onChange={e => setPrefs(p => ({ ...p, name: e.target.value }))}
            placeholder="Your name (optional)"
            style={{ ...inputStyle, background: "var(--surface2)" }}
          />
        </Row>
        <Row style={{ borderBottom: "none" }}>
          <div style={{ fontSize: 11, color: "var(--muted3)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Age Range</div>
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            {AGE_RANGES.map(range => {
              const active = prefs.ageRange === range;
              return (
                <button key={range} aria-pressed={active} onClick={() => setPrefs(p => ({ ...p, ageRange: active ? "" : range }))} style={{
                  padding: "8px 16px", borderRadius: 20, border: "1px solid",
                  borderColor: active ? "var(--accent)" : "var(--border2)",
                  background: active ? "#e85d2622" : "transparent",
                  color: active ? "var(--accent)" : "var(--muted3)",
                  fontSize: 13, fontFamily: "inherit", cursor: "pointer",
                }}>{range}</button>
              );
            })}
          </div>
        </Row>
      </Card>

      {/* ── Workout ── */}
      <SectionHeader label="Workout" />
      <Card>
        <Row>
          <div style={{ fontSize: 11, color: "var(--muted3)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Gym Setup</div>
          <div role="radiogroup" aria-label="Gym setup" style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {GYM_TYPES.map(gym => {
              const active = (prefs.gymType ?? "bodyweight") === gym.key;
              return (
                <button
                  key={gym.key}
                  role="radio" aria-checked={active}
                  onClick={() => setPrefs(p => ({ ...p, gymType: gym.key }))}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "10px 14px", borderRadius: 10, border: "1px solid",
                    borderColor: active ? "var(--accent)" : "var(--border2)",
                    background: active ? "#e85d2622" : "transparent",
                    cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                    transition: "border-color 0.15s, background 0.15s",
                  }}
                >
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
                    border: `2px solid ${active ? "var(--accent)" : "var(--border3)"}`,
                    background: active ? "var(--accent)" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {active && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: active ? "bold" : "normal", color: active ? "var(--accent)" : "var(--text)" }}>{gym.label}</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 1 }}>{gym.note}</div>
                  </div>
                </button>
              );
            })}
          </div>
          {(prefs.gymType ?? "bodyweight") !== "bodyweight" && (
            <div style={{ fontSize: 11, color: "var(--muted2)", marginTop: 10, padding: "8px 10px", background: "var(--surface2)", borderRadius: 8, lineHeight: 1.5 }}>
Weighted alternatives replace bodyweight moves in your workouts where one exists.
            </div>
          )}
        </Row>
        <Row style={{ borderBottom: "none" }}>
          <div style={{ fontSize: 11, color: "var(--muted3)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Rest Between Sets</div>
          <div style={{ display: "flex", gap: 7 }}>
            {[
              { value: 30,  label: "30s" },
              { value: 45,  label: "45s" },
              { value: 60,  label: "1 min" },
              { value: 90,  label: "1:30" },
            ].map(opt => {
              const active = (prefs.restDuration ?? 60) === opt.value;
              return (
                <button
                  key={opt.value}
                  aria-pressed={active}
                  onClick={() => setPrefs(p => ({ ...p, restDuration: opt.value }))}
                  style={{
                    flex: 1, padding: "10px 0", borderRadius: 20, border: "1px solid",
                    borderColor: active ? "var(--accent)" : "var(--border2)",
                    background: active ? "#e85d2622" : "transparent",
                    color: active ? "var(--accent)" : "var(--muted3)",
                    fontSize: 13, fontFamily: "inherit", cursor: "pointer",
                    fontWeight: active ? "bold" : "normal",
                  }}
                >{opt.label}</button>
              );
            })}
          </div>
        </Row>
      </Card>

      {/* ── Physical Limitations ── */}
      <SectionHeader label="Physical Limitations" />
      <div style={{ fontSize: 11, color: "var(--muted2)", marginBottom: 12, lineHeight: 1.5 }}>
        Conflicting exercises will show a <span style={{ color: "#f59e0b" }}>Modify</span> badge with safer alternatives.
      </div>
      <Card>
        {AILMENTS.map((a, idx) => {
          const active = prefs.ailments.includes(a.key);
          return (
            <div
              key={a.key}
              role="checkbox" aria-checked={active} tabIndex={0}
              onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleAilment(a.key); } }}
              onClick={() => toggleAilment(a.key)}
              style={{
                padding: "14px 16px",
                borderBottom: idx < AILMENTS.length - 1 ? "1px solid var(--border-subtle)" : "none",
                background: active ? "var(--warn-surface)" : "transparent",
                display: "flex", alignItems: "center", gap: 13, cursor: "pointer",
                transition: "background 0.15s",
              }}
            >
              <div style={{
                width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                border: `2px solid ${active ? "#f59e0b" : "var(--border3)"}`,
                background: active ? "#f59e0b" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background 0.15s, border-color 0.15s",
              }}>
                {active && <span style={{ fontSize: 11, color: "#000", fontWeight: "bold" }}>✓</span>}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: "bold", color: active ? "#f59e0b" : "var(--text)", marginBottom: 2 }}>{a.label}</div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>{a.note}</div>
              </div>
            </div>
          );
        })}
      </Card>

      <div style={{ height: 8 }} />
      <Card>
        <Row style={{ borderBottom: "none" }}>
          <div
            role="switch" aria-checked={prefs.autoSwap ?? true} tabIndex={0}
            aria-label="Auto-swap flagged exercises"
            onClick={() => setPrefs(p => ({ ...p, autoSwap: !(p.autoSwap ?? true) }))}
            onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setPrefs(p => ({ ...p, autoSwap: !(p.autoSwap ?? true) })); } }}
            style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: "bold", marginBottom: 3 }}>Auto-swap flagged exercises</div>
              <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.4 }}>
                Replace anything that conflicts with your limitations with its safer option automatically. You can undo any swap from the workout.
              </div>
            </div>
            <div style={{
              width: 44, height: 26, borderRadius: 13, flexShrink: 0, padding: 3,
              background: (prefs.autoSwap ?? true) ? "var(--accent)" : "var(--border3)",
              transition: "background 0.15s",
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: "50%", background: "#fff",
                transform: (prefs.autoSwap ?? true) ? "translateX(18px)" : "none",
                transition: "transform 0.15s",
              }} />
            </div>
          </div>
        </Row>
      </Card>

      {/* ── AI Coach ── */}
      <SectionHeader label="AI Coach" />
      <ApiKeySection inputStyle={inputStyle} />

      {/* ── Data ── */}
      <SectionHeader label="Data" />
      <DataSection />

      {/* ── Mission ── */}
      <SectionHeader label="Mission" />
      <Card>
        <Row style={{ borderBottom: "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: "bold", marginBottom: 3 }}>Restart 30-Day Mission</div>
              <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.4 }}>
                Resets mission start, completed sets, and workout history.
              </div>
            </div>
            <ConfirmButton
              label="Restart"
              onConfirm={restartMission}
              style={{
                padding: "9px 16px", borderRadius: 9, marginLeft: 12,
                border: "1px solid #e85d2666", background: "#e85d2614",
                color: "var(--accent)", fontSize: 12, fontFamily: "inherit",
                cursor: "pointer", letterSpacing: 0.5, flexShrink: 0,
                fontWeight: "bold",
              }}
            />
          </div>
        </Row>
      </Card>

      {/* ── Danger Zone ── */}
      <SectionHeader label="Danger Zone" />
      <Card danger>
        <Row style={{ borderBottom: "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: "bold", color: "#ef4444", marginBottom: 3 }}>Reset Workout Progress</div>
              <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.4 }}>
                Clears all logged sets and completed days. Keeps profile.
              </div>
            </div>
            <ConfirmButton
              label="Reset"
              onConfirm={resetProgress}
              style={{
                padding: "9px 16px", borderRadius: 9, marginLeft: 12,
                border: "1px solid var(--danger-border)", background: "#ef444414",
                color: "#ef4444", fontSize: 12, fontFamily: "inherit",
                cursor: "pointer", letterSpacing: 0.5, flexShrink: 0,
                fontWeight: "bold",
              }}
            />
          </div>
        </Row>
      </Card>

      <div style={{ height: 16 }} />
    </>
  );
}
