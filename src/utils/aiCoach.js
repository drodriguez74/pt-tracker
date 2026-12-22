import { writeStorage } from "./storage";

// The single place the coach model is chosen.
export const COACH_MODEL = "claude-haiku-4-5-20251001";

/** Short fingerprint of everything that shapes a reply, for cache keys. */
export function promptKey(...parts) {
  const text = [COACH_MODEL, ...parts].join("\u0000");
  let hash = 0x811c9dc5; // FNV-1a
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  return (hash >>> 0).toString(36);
}

// The key is entered in Settings and lives only in this browser's localStorage.
// It is never read from build-time env vars, so it can't end up in the bundle.
const API_KEY_STORAGE = "pt-api-key";
const TIMEOUT_MS = 30_000;

export function getApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || "";
  } catch {
    return "";
  }
}

export function setApiKey(key) {
  const trimmed = (key || "").trim();
  if (trimmed) writeStorage(API_KEY_STORAGE, trimmed);
  else localStorage.removeItem(API_KEY_STORAGE);
}

export function hasApiKey() {
  return getApiKey().length > 0;
}

// The SDK is loaded on first use so it stays out of the initial bundle.
let Anthropic = null;

async function getClient() {
  const apiKey = getApiKey();
  if (!apiKey) return null;
  if (!Anthropic) Anthropic = (await import("@anthropic-ai/sdk")).default;
  // Direct browser access is intentional: this is a single-user app and the
  // key is the user's own, supplied at runtime.
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true, timeout: TIMEOUT_MS, maxRetries: 1 });
}

function textOf(message) {
  return message.content.filter(b => b.type === "text").map(b => b.text).join("");
}

/** User-facing message for a failed coach request. */
export function describeCoachError(error) {
  if (!Anthropic) return "Couldn't load the coach. Check your connection and try again.";
  if (error instanceof Anthropic.AuthenticationError) return "Invalid API key. Update it in Settings → AI Coach.";
  if (error instanceof Anthropic.RateLimitError) return "Rate limited. Try again in a moment.";
  if (error instanceof Anthropic.APIConnectionError) return "Connection error. Check your network and try again.";
  if (error instanceof Anthropic.APIError) return `The coach is unavailable right now (error ${error.status ?? "unknown"}).`;
  return "Something went wrong. Try again in a moment.";
}

/**
 * One-shot question. Resolves to the reply text, or null without an API key.
 * Rejects with a message that can be shown to the user.
 */
export async function askCoach(systemPrompt, userMessage, maxTokens = 300) {
  try {
    const client = await getClient();
    if (!client) return null;
    const message = await client.messages.create({
      model: COACH_MODEL,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });
    const text = textOf(message);
    if (!text) throw new Error("empty reply");
    return text;
  } catch (error) {
    console.error("Coach request failed:", error);
    throw new Error(describeCoachError(error));
  }
}

/**
 * Streaming chat. Calls onText(fullTextSoFar) as text arrives and resolves to
 * the final text. Throws on failure; aborting via `signal` throws
 * Anthropic.APIUserAbortError.
 */
export async function streamCoach({ system, messages, maxTokens = 512, signal, onText }) {
  const client = await getClient();
  if (!client) throw new Error("No API key configured.");
  const stream = client.messages.stream(
    { model: COACH_MODEL, max_tokens: maxTokens, system, messages },
    { signal },
  );
  stream.on("text", (_delta, snapshot) => onText?.(snapshot));
  return textOf(await stream.finalMessage());
}

export function isAbortError(error) {
  return (Anthropic && error instanceof Anthropic.APIUserAbortError) || error?.name === "AbortError";
}
