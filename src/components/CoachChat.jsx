import { useState, useRef, useEffect } from "react";
import { FiSend, FiX, FiTrash2 } from "react-icons/fi";
import { streamCoach, hasApiKey, describeCoachError, isAbortError } from "../utils/aiCoach";
import { localDateStr } from "../utils/dates";
import { saveStorage } from "../utils/storage";
import { getExercisesForDate, getLoggedDates } from "../utils/exercise";
import { progressionForWeek } from "../utils/rotation";

const NO_KEY_MESSAGE = "No API key yet. Add your Anthropic API key in Settings → AI Coach to start chatting.";
const STORAGE_KEY = "pt-coach-history";
const MAX_HISTORY = 20;

const STARTERS = [
  "What should I modify today given my limitations?",
  "I only have 15 minutes — what's the priority?",
  "How am I progressing on this mission?",
  "Walk me through today's workout.",
];

// ── System prompt builder ──────────────────────────────────────────────────────

export function buildSystemPrompt({ prefs, missionDay, weekNumber, streak, dayData, dayExercises, completed, activities = [], AILMENTS }) {
  const todayStr = localDateStr();
  const weekProg = progressionForWeek(weekNumber);

  const ailmentLines = AILMENTS
    .filter(a => prefs.ailments.includes(a.key))
    .map(a => `  - ${a.label}: ${a.note}`)
    .join("\n");

  const todayLines = dayExercises.length === 0
    ? "  Rest day."
    : dayExercises.map(ex => `  - ${ex.name} (${ex.sets}) — ${ex.notes}`).join("\n");

  // Last 3 days with logged sets (excluding today)
  const recentDates = getLoggedDates(completed).filter(d => d !== todayStr).slice(0, 3);
  const recentLines = recentDates.length === 0
    ? "  No workouts logged yet."
    : recentDates.map(date => `  - ${date}: ${getExercisesForDate(completed, date).join(", ")}`).join("\n");

  const todayDone = getExercisesForDate(completed, todayStr);

  const activityLines = [...activities]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map(a => `  - ${a.date}: ${a.label}${a.value ? ` ${a.value} ${a.unit}` : ""}${a.note ? ` (${a.note})` : ""}`)
    .join("\n");

  return `You are a concise, practical military calisthenics coach inside PT Tracker — a low-impact bodyweight fitness app for adults.
Keep every response to 2–4 sentences or a short bulleted list (max 5 items).
Only reference exercises by their exact names from the PT Tracker library (do not invent exercises).
For any pain or injury question, advise stopping the movement rather than pushing through.

USER PROFILE
Name: ${prefs.name || "Soldier"}
Age range: ${prefs.ageRange || "not set"}
Physical limitations:
${ailmentLines || "  None selected."}

MISSION STATUS
Day ${missionDay} · ${weekProg.label} — ${weekProg.sub}
Streak: ${streak.current} active day(s) | Best: ${streak.best} | Total active days: ${streak.total}

TODAY'S SCHEDULE — ${dayData?.day || "?"}: ${dayData?.focus || "Rest"}
${todayLines}

Done so far today: ${todayDone.length ? todayDone.join(", ") : "nothing yet"}

RECENT WORKOUTS (last 3)
${recentLines}

RECENT EXTRA ACTIVITIES (walks, runs, etc.)
${activityLines || "  None logged."}`;
}

// ── Typing dots ───────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 4, padding: "12px 14px", alignItems: "center" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "var(--muted3)",
          animation: "breathe 1.2s ease-in-out infinite",
          animationDelay: `${i * 0.18}s`,
        }} />
      ))}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function CoachChat({
  isOpen, onClose,
  prefs, missionDay, weekNumber, streak,
  dayData, dayExercises, completed, activities,
  AILMENTS,
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  // Load history on open
  useEffect(() => {
    if (!isOpen) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setMessages(saved ? JSON.parse(saved) : []);
    } catch {
      setMessages([]);
    }
    setTimeout(() => inputRef.current?.focus(), 120);
  }, [isOpen]);

  // Auto-scroll on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Persist on change
  useEffect(() => {
    const real = messages.filter(m => !m.local && m.content);
    if (real.length > 0) {
      saveStorage(STORAGE_KEY, real.slice(-MAX_HISTORY));
    }
  }, [messages]);

  function handleClose() {
    if (loading) abortRef.current?.abort();
    onClose();
  }

  function clearHistory() {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([]);
  }

  async function sendMessage(text) {
    const trimmed = (text ?? input).trim();
    if (!trimmed || loading) return;
    setInput("");

    const userMsg = { role: "user", content: trimmed };

    if (!hasApiKey()) {
      setMessages(prev => [...prev, userMsg, { role: "assistant", content: NO_KEY_MESSAGE, local: true }]);
      return;
    }

    // History sent to the API: real exchanges only (no local notices or empty turns).
    const apiMessages = [...messages, userMsg]
      .filter(m => !m.local && m.content)
      .slice(-MAX_HISTORY)
      .map(m => ({ role: m.role, content: m.content }));
    // The API requires the first message to be from the user.
    while (apiMessages.length && apiMessages[0].role !== "user") apiMessages.shift();

    setMessages(prev => [...prev, userMsg, { role: "assistant", content: "" }]);
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const replaceLast = (msg) => setMessages(prev => [...prev.slice(0, -1), msg]);

    try {
      const system = buildSystemPrompt({
        prefs, missionDay, weekNumber, streak, dayData, dayExercises,
        completed, activities, AILMENTS,
      });
      await streamCoach({
        system,
        messages: apiMessages,
        signal: controller.signal,
        onText: (full) => replaceLast({ role: "assistant", content: full }),
      });
    } catch (err) {
      if (isAbortError(err)) {
        // Cancelled — keep any partial reply, drop an empty placeholder.
        setMessages(prev => prev[prev.length - 1]?.content ? prev : prev.slice(0, -1));
      } else {
        replaceLast({ role: "assistant", content: describeCoachError(err), local: true });
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  if (!isOpen) return null;

  return (
    <div
      onClick={handleClose}
      role="dialog" aria-modal="true" aria-label="AI coach chat"
      style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderTop: "3px solid #e85d26",
          borderRadius: "20px 20px 0 0",
          width: "100%", maxWidth: 480, height: "72vh",
          display: "flex", flexDirection: "column",
          animation: "slideUp 0.28s ease",
        }}
      >
        {/* Drag handle */}
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "var(--border3)", margin: "14px auto 0", flexShrink: 0 }} />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 18px 10px", borderBottom: "1px solid var(--border-subtle)", flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--accent)", letterSpacing: 3, textTransform: "uppercase" }}>AI Coach</div>
            {prefs.name && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>Hey, {prefs.name}</div>}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {messages.length > 0 && (
              <button
                aria-label="Clear chat history"
                onClick={clearHistory}
                style={{ background: "var(--surface3)", border: "1px solid var(--border2)", borderRadius: 8, width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted3)" }}
              ><FiTrash2 size={13} /></button>
            )}
            <button
              aria-label="Close chat"
              onClick={handleClose}
              style={{ background: "var(--surface3)", border: "1px solid var(--border2)", borderRadius: 8, width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted3)", fontSize: 14 }}
            ><FiX size={14} /></button>
          </div>
        </div>

        {/* Message list */}
        <div aria-live="polite" style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>

          {/* Starter prompts */}
          {messages.length === 0 && (
            <div>
              <div style={{ fontSize: 11, color: "var(--muted3)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Suggested questions</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                {STARTERS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(s)}
                    style={{
                      background: "var(--surface2)", border: "1px solid var(--border2)",
                      borderRadius: 12, padding: "10px 12px",
                      color: "var(--muted)", fontSize: 12, lineHeight: 1.4,
                      fontFamily: "inherit", cursor: "pointer", textAlign: "left",
                    }}
                  >{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.filter(m => m.content).map((msg, i) => (
            <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "82%", padding: "10px 14px",
                borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: msg.role === "user" ? "var(--accent)" : "var(--surface2)",
                color: msg.role === "user" ? "#fff" : "var(--text)",
                border: msg.role === "user" ? "none" : "1px solid var(--border2)",
                fontSize: 14, lineHeight: 1.55,
                whiteSpace: "pre-wrap", wordBreak: "break-word",
              }}>
                {msg.content}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && messages[messages.length - 1]?.content === "" && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div style={{
                background: "var(--surface2)", border: "1px solid var(--border2)",
                borderRadius: "18px 18px 18px 4px",
              }}>
                <TypingDots />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div style={{ padding: "10px 14px 16px", borderTop: "1px solid var(--border)", background: "var(--header-bg)", flexShrink: 0, display: "flex", gap: 8, alignItems: "flex-end" }}>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your coach..."
            aria-label="Message to coach"
            disabled={loading}
            style={{
              flex: 1, background: "var(--surface2)", border: "1px solid var(--border2)",
              borderRadius: 22, padding: "11px 16px",
              color: "var(--text)", fontSize: 14, fontFamily: "inherit",
              opacity: loading ? 0.6 : 1,
            }}
          />
          <button
            aria-label="Send message"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            style={{
              width: 42, height: 42, borderRadius: "50%", flexShrink: 0,
              background: loading || !input.trim() ? "var(--surface3)" : "#e85d26",
              border: "none", cursor: loading || !input.trim() ? "default" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s",
            }}
          >
            <FiSend size={16} color={loading || !input.trim() ? "var(--muted3)" : "#fff"} />
          </button>
        </div>
      </div>
    </div>
  );
}
