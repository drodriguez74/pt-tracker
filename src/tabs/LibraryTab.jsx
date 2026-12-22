import { CatIcon } from "../components/CatIcon";
import { categories, exerciseCategoryMap } from "../data/exercises";
import { tint } from "../utils/tint";

const DIFFICULTY = {
  beginner:     { label: "Beginner",     color: "var(--green)" },
  intermediate: { label: "Intermediate", color: "var(--warn)" },
  advanced:     { label: "Advanced",     color: "var(--danger)" },
};

const DIFF_FILTERS = [
  { key: "all" },
  { key: "beginner",     color: "var(--green)" },
  { key: "intermediate", color: "var(--warn)" },
  { key: "advanced",     color: "var(--danger)" },
];

// ── Difficulty distribution bar ───────────────────────────────────────────────

function DiffBar({ exercises }) {
  const b = exercises.filter(e => e.difficulty === "beginner").length;
  const i = exercises.filter(e => e.difficulty === "intermediate").length;
  const a = exercises.filter(e => e.difficulty === "advanced").length;
  const total = (b + i + a) || 1;
  return (
    <div style={{ display: "flex", height: 3, borderRadius: 2, overflow: "hidden", width: "100%", gap: 1 }}>
      {b > 0 && <div style={{ flex: b / total, background: "color-mix(in srgb, var(--green) 47%, transparent)" }} />}
      {i > 0 && <div style={{ flex: i / total, background: "color-mix(in srgb, var(--warn) 47%, transparent)" }} />}
      {a > 0 && <div style={{ flex: a / total, background: "color-mix(in srgb, var(--danger) 47%, transparent)" }} />}
    </div>
  );
}

// ── Category grid ─────────────────────────────────────────────────────────────

function CategoryGrid({ selectedCat, setSelectedCat }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
      {categories.map(cat => {
        const active = selectedCat === cat.key;
        return (
          <button
            key={cat.key}
            aria-pressed={active}
            onClick={() => setSelectedCat(cat.key)}
            style={{
              background: active ? tint(cat.color, 9) : "var(--surface)",
              border: `1px solid ${active ? tint(cat.color, 60) : "var(--border)"}`,
              borderRadius: 12, padding: "13px 12px",
              cursor: "pointer", textAlign: "left", fontFamily: "inherit",
              boxShadow: active ? `0 0 12px ${tint(cat.color, 13)}` : "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <CatIcon icon={cat.icon} size={20} color={active ? cat.color : "var(--muted)"} />
              <span style={{
                fontFamily: "var(--display)", fontSize: 20, fontWeight: 900, lineHeight: 1,
                color: active ? cat.color : "var(--muted3)",
              }}>
                {cat.exercises.length}
              </span>
            </div>
            <div style={{
              fontSize: 13, fontWeight: "bold", lineHeight: 1.3,
              marginBottom: 8, color: active ? "var(--text)" : "var(--muted)",
            }}>
              {cat.label}
            </div>
            <DiffBar exercises={cat.exercises} />
          </button>
        );
      })}
    </div>
  );
}

// ── Exercise card ─────────────────────────────────────────────────────────────

function ExerciseCard({ ex, catColor, warn, setDemoEx }) {
  const d = DIFFICULTY[ex.difficulty] || DIFFICULTY.intermediate;
  const accentColor = warn ? "var(--warn)" : catColor;

  return (
    <button
      onClick={() => setDemoEx(ex)}
      style={{
        display: "block", width: "100%", textAlign: "left",
        background: warn ? "var(--warn-surface)" : "var(--surface)",
        border: `1px solid ${warn ? "color-mix(in srgb, var(--warn) 27%, transparent)" : "var(--border)"}`,
        borderLeft: `3px solid ${accentColor}`,
        borderRadius: 11, padding: "12px 14px", marginBottom: 8,
        cursor: "pointer", fontFamily: "inherit",
      }}
    >
      {/* Name + difficulty badge */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <span style={{ fontSize: 16, fontWeight: "bold", color: "var(--text)", lineHeight: 1.3, flex: 1 }}>
          {ex.name}
        </span>
        <span style={{
          fontSize: 13, flexShrink: 0,          background: tint(d.color, 13), border: `1px solid ${tint(d.color, 27)}`,
          borderRadius: 4, padding: "2px 6px", color: d.color,
        }}>
          {d.label}
        </span>
      </div>

      {/* Sets + notes + cta */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 7 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 0 }}>
          <span style={{
            background: "var(--surface3)", border: "1px solid var(--border3)",
            borderRadius: 5, padding: "2px 8px",
            fontSize: 13, fontWeight: "bold", color: accentColor, flexShrink: 0,
          }}>
            {ex.sets}
          </span>
          <span style={{
            fontSize: 13, color: "var(--muted)",
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          }}>
            {ex.notes}
          </span>
        </div>
        <span style={{ fontSize: 13, color: "var(--muted3)", flexShrink: 0, }}>
          How to →
        </span>
      </div>

      {warn && (
        <div style={{ marginTop: 5, fontSize: 13, color: "var(--warn)", }}>
          ⚠ Modify if needed
        </div>
      )}
    </button>
  );
}

// ── Section label ─────────────────────────────────────────────────────────────

function SectionLabel({ icon, color, label, count }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 7,
      fontSize: 13, color: color || "var(--muted)",
           marginTop: 12, marginBottom: 8,
    }}>
      {icon && <CatIcon icon={icon} size={12} color={color} />}
      {label}{count != null && ` — ${count}`}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────

export default function LibraryTab({
  search, setSearch,
  difficultyFilter, setDifficultyFilter,
  selectedCat, setSelectedCat,
  setDemoEx,
  hasCaution,
  filteredExercises,
  inputStyle,
}) {
  const activeCat = categories.find(c => c.key === selectedCat);

  // Group search results by category, preserving encounter order
  const grouped = search.length > 1
    ? (() => {
        const map = new Map();
        for (const ex of filteredExercises) {
          const catKey = exerciseCategoryMap[ex.name];
          const catMeta = categories.find(c => c.key === catKey);
          const key = catKey || "__other";
          if (!map.has(key)) map.set(key, { meta: catMeta, exercises: [] });
          map.get(key).exercises.push(ex);
        }
        return [...map.entries()];
      })()
    : null;

  return (
    <>
      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search exercises..."
        style={{ ...inputStyle, marginBottom: 12 }}
      />

      {/* Difficulty filter */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {DIFF_FILTERS.map(d => {
          const active = difficultyFilter === d.key;
          const c = d.color || "var(--muted)";
          const label = d.key === "all" ? "All" : d.key.charAt(0).toUpperCase() + d.key.slice(1);
          return (
            <button key={d.key} aria-pressed={active} onClick={() => setDifficultyFilter(d.key)} style={{
              padding: "5px 12px", borderRadius: 20,
              border: `1px solid ${active ? c : "var(--border2)"}`,
              background: active ? c + "22" : "transparent",
              color: active ? c : "var(--muted3)",
              fontSize: 13, fontFamily: "inherit",
              cursor: "pointer",
            }}>
              {label}
            </button>
          );
        })}
      </div>

      {/* Category grid — hidden during search */}
      {!search && <CategoryGrid selectedCat={selectedCat} setSelectedCat={setSelectedCat} />}

      {/* Context line */}
      {!search ? (
        <SectionLabel
          icon={activeCat?.icon}
          color={activeCat?.color}
          label={activeCat?.label}
          count={`${filteredExercises.length} exercises`}
        />
      ) : (
        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>
          {filteredExercises.length} result{filteredExercises.length !== 1 ? "s" : ""} for &ldquo;{search}&rdquo;
        </div>
      )}

      {!search && activeCat?.libraryNote && (
        <div role="note" style={{
          fontSize: 14, color: "var(--muted)", lineHeight: 1.5, marginBottom: 12,
          padding: "10px 12px", borderRadius: 10,
          background: "var(--warn-surface)", border: "1px solid color-mix(in srgb, var(--warn) 27%, transparent)",
        }}>
          {activeCat.libraryNote}
        </div>
      )}

      {/* Exercise list */}
      {grouped ? (
        grouped.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 20px", color: "var(--muted3)" }}>
            <div style={{ fontFamily: "var(--display)", fontSize: 36, marginBottom: 10 }}>🔍</div>
            <div style={{ fontSize: 16 }}>No exercises found</div>
          </div>
        ) : (
          grouped.map(([key, { meta, exercises: exs }]) => (
            <div key={key}>
              <SectionLabel
                icon={meta?.icon}
                color={meta?.color}
                label={meta?.label || "Other"}
              />
              {exs.map((ex, idx) => (
                <ExerciseCard
                  key={idx} ex={ex}
                  catColor={meta?.color || "var(--accent)"}
                  warn={hasCaution(ex)}
                  setDemoEx={setDemoEx}
                />
              ))}
            </div>
          ))
        )
      ) : (
        filteredExercises.map((ex, idx) => (
          <ExerciseCard
            key={idx} ex={ex}
            catColor={activeCat?.color || "var(--accent)"}
            warn={hasCaution(ex)}
            setDemoEx={setDemoEx}
          />
        ))
      )}
    </>
  );
}
