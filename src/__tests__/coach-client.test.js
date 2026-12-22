// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";

const { create, options } = vi.hoisted(() => ({ create: vi.fn(), options: vi.fn() }));
vi.mock("@anthropic-ai/sdk", () => {
  class APIError extends Error {}
  class FakeClient {
    constructor(o) { options(o); this.messages = { create }; }
  }
  FakeClient.APIError = APIError;
  FakeClient.AuthenticationError = class extends APIError {};
  FakeClient.RateLimitError = class extends APIError {};
  FakeClient.APIConnectionError = class extends APIError {};
  return { default: FakeClient };
});

import Anthropic from "@anthropic-ai/sdk";
import { askCoach, setApiKey } from "../utils/aiCoach";

afterEach(() => { localStorage.clear(); vi.restoreAllMocks(); });

describe("askCoach", () => {
  it("resolves null without a key, and makes no request", async () => {
    await expect(askCoach("s", "m")).resolves.toBeNull();
    expect(create).not.toHaveBeenCalled();
  });

  it("sets a timeout and rejects with a readable message", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    setApiKey("sk-ant-fake");
    create.mockRejectedValueOnce(new Anthropic.AuthenticationError("401"));
    await expect(askCoach("s", "m")).rejects.toThrow(/Invalid API key/);
    expect(options).toHaveBeenCalledWith(expect.objectContaining({ timeout: 30_000, maxRetries: 1 }));
  });

  it("treats an empty reply as a failure", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    setApiKey("sk-ant-fake");
    create.mockResolvedValueOnce({ content: [] });
    await expect(askCoach("s", "m")).rejects.toThrow(/Something went wrong/);
  });
});
