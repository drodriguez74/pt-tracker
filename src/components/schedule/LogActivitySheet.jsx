import { useState } from "react";
import { formatDayLabel } from "../../utils/dates";
import ActivityIcon from "../ActivityIcon";

const ACTIVITY_TYPES = [
  { type: "walk",    emoji: "🚶", label: "Walk",    units: ["miles", "km", "min"] },
  { type: "run",     emoji: "🏃", label: "Run",     units: ["miles", "km", "min"] },
  { type: "bike",    emoji: "🚴", label: "Bike",    units: ["miles", "km", "min"] },
  { type: "swim",    emoji: "🏊", label: "Swim",    units: ["laps", "min"] },
  { type: "yoga",    emoji: "🧘", label: "Yoga",    units: ["min"] },
  { type: "stretch", emoji: "🤸", label: "Stretch", units: ["min"] },
  { type: "sport",   emoji: "⚽", label: "Sport",   units: ["hr", "min"] },
  { type: "other",   emoji: "⚡", label: "Other",   units: ["min"] },
];

export default function LogActivitySheet({ date, onSave, onClose }) {
  const [type, setType] = useState(null);
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("miles");
  const [note, setNote] = useState("");

  const selectedType = ACTIVITY_TYPES.find(t => t.type === type);

  function handleSave() {
    if (!type) return;
    onSave({
      id: Date.now().toString(),
      date,
      type,
      emoji: selectedType.emoji,
      label: selectedType.label,
      value: value.trim(),
      unit: value.trim() ? unit : "",
      note: note.trim(),
    });
    onClose();
  }

  return (
    <div
      onClick={onClose}
      role="dialog" aria-modal="true" aria-label="Log activity"
      style={{
        position: "fixed", inset: 0, background: "#000000bb",
        zIndex: 400, display: "flex", flexDirection: "column", justifyContent: "flex-end",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--surface)", borderTop: "3px solid var(--accent)",
          borderRadius: "20px 20px 0 0", padding: "20px 20px 36px",
          maxHeight: "85vh", overflowY: "auto",
          animation: "slideUp 0.25s ease",
        }}
      >
        <div style={{ width: 40, height: 4, borderRadius: 2, background: "var(--border2)", margin: "0 auto 20px" }} />

        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>
          Log Activity
        </div>
        <div style={{ fontSize: 17, fontWeight: "bold", marginBottom: 20 }}>
          {formatDayLabel(date)}
        </div>

        {/* Type grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 20 }}>
          {ACTIVITY_TYPES.map(t => (
            <button
              key={t.type}
              aria-pressed={type === t.type}
              onClick={() => { setType(t.type); setUnit(t.units[0]); }}
              style={{
                padding: "10px 4px", borderRadius: 11,
                border: `1px solid ${type === t.type ? "var(--accent)" : "var(--border)"}`,
                background: type === t.type ? "color-mix(in srgb, var(--accent) 9%, transparent)" : "var(--surface2)",
                cursor: "pointer", fontFamily: "inherit",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              }}
            >
              <ActivityIcon type={t.type} />
              <span style={{ fontSize: 13, color: type === t.type ? "var(--accent-text)" : "var(--muted)", }}>
                {t.label}
              </span>
            </button>
          ))}
        </div>

        {/* Amount + unit */}
        {type && (
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input
              type="number"
              inputMode="decimal"
              placeholder="Amount (optional)"
              aria-label="Amount"
              value={value}
              onChange={e => setValue(e.target.value)}
              style={{
                flex: 1, background: "var(--surface0)", border: "1px solid var(--border2)",
                borderRadius: 10, padding: "10px 14px",
                color: "var(--text)", fontSize: 16, fontFamily: "inherit",
              }}
            />
            <select
              aria-label="Unit"
              value={unit}
              onChange={e => setUnit(e.target.value)}
              style={{
                background: "var(--surface0)", border: "1px solid var(--border2)",
                borderRadius: 10, padding: "10px 12px",
                color: "var(--text)", fontSize: 16, fontFamily: "inherit", cursor: "pointer",
              }}
            >
              {selectedType.units.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        )}

        {/* Note */}
        {type && (
          <input
            placeholder="Note (optional) — e.g. morning loop"
            aria-label="Note"
            value={note}
            onChange={e => setNote(e.target.value)}
            style={{
              width: "100%", boxSizing: "border-box",
              background: "var(--surface0)", border: "1px solid var(--border2)",
              borderRadius: 10, padding: "10px 14px", marginBottom: 20,
              color: "var(--text)", fontSize: 16, fontFamily: "inherit",
            }}
          />
        )}

        <button
          onClick={handleSave}
          disabled={!type}
          style={{
            width: "100%", padding: "16px", borderRadius: 13, border: "none",
            background: type ? "var(--accent)" : "var(--surface2)",
            color: type ? "var(--on-accent)" : "var(--muted3)",
            fontSize: 17, fontWeight: "bold",            fontFamily: "inherit", cursor: type ? "pointer" : "default",
            transition: "background 0.15s",
          }}
        >
          Save Activity
        </button>
      </div>
    </div>
  );
}
