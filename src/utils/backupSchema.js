// Shape checks for backup contents. A key listed here must pass before an import
// is allowed to replace anything; other "pt-" keys are free-form text caches.

const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const isString = (v) => typeof v === "string";
const isDate = (v) => isString(v) && /^\d{4}-\d{2}-\d{2}$/.test(v);
const optional = (v, check) => v === undefined || check(v);
const arrayOf = (check) => (v) => Array.isArray(v) && v.every(check);
const valuesOf = (check) => (v) => isObject(v) && Object.values(v).every(check);

const json = (check) => (raw) => {
  try {
    return check(JSON.parse(raw));
  } catch {
    return false;
  }
};

const isActivity = (a) =>
  isObject(a) && isString(a.id) && isDate(a.date) && isString(a.type) && isString(a.label) &&
  [a.emoji, a.value, a.unit, a.note].every((field) => optional(field, isString));

const isPrefs = (p) =>
  isObject(p) &&
  optional(p.name, isString) &&
  optional(p.ageRange, isString) &&
  optional(p.gymType, isString) &&
  optional(p.ailments, arrayOf(isString)) &&
  optional(p.restDuration, Number.isFinite) &&
  optional(p.autoSwap, (v) => typeof v === "boolean");

const CHECKS = {
  "pt-completed": json(valuesOf((v) => typeof v === "boolean" || Number.isFinite(v))),
  "pt-completed-dates": json(arrayOf(isDate)),
  "pt-activities": json(arrayOf(isActivity)),
  "pt-prefs": json(isPrefs),
  "pt-swaps": json((s) =>
    isObject(s) && (s.date === null || isDate(s.date)) && valuesOf((v) => v === false || isString(v))(s.map)),
  "pt-theme": json(isString),
  "pt-mission-start": isDate, // stored as a bare string, not JSON
  "pt-last-backup": isDate,
  "pt-backup-snooze": isDate,
  "pt-coach-history": json(arrayOf((m) => isObject(m) && isString(m.role) && isString(m.content))),
  "pt-weekly-narrative": json((n) => isObject(n) && isDate(n.date) && isString(n.text)),
};

export const isValidEntry = (key, raw) => !Object.hasOwn(CHECKS, key) || CHECKS[key](raw);
