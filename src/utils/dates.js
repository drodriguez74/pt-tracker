// All dates in the app are LOCAL calendar days, formatted "YYYY-MM-DD".
// Never use toISOString() for this — it returns the UTC day, which is
// "tomorrow" for US evenings.

const pad = (n) => String(n).padStart(2, "0");

export function localDateStr(d = new Date()) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Parse "YYYY-MM-DD" as local noon (noon avoids DST edge cases). */
export function parseDateStr(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function addDays(dateStr, n) {
  const d = parseDateStr(dateStr);
  d.setDate(d.getDate() + n);
  return localDateStr(d);
}

/** Whole calendar days from a to b (b - a). */
export function daysBetween(a, b) {
  return Math.round((parseDateStr(b) - parseDateStr(a)) / 86400000);
}

export function todayStr() {
  return localDateStr();
}

/** Monday→Sunday date strings for the week `weeksAgo` weeks before this one. */
export function getWeekDates(weeksAgo = 0, from = new Date()) {
  const today = localDateStr(from);
  const dow = parseDateStr(today).getDay();
  const monday = addDays(today, -(dow === 0 ? 6 : dow - 1) - weeksAgo * 7);
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

export function formatDayLabel(dateStr, today = localDateStr()) {
  if (dateStr === today) return "Today";
  if (dateStr === addDays(today, -1)) return "Yesterday";
  return parseDateStr(dateStr).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
