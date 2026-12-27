import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const recordEvent = vi.hoisted(() => vi.fn());
vi.mock("@/lib/db/stats", () => ({ recordEvent }));

const visit = { event: "view", page: "/", source: "google", isNew: true };

function makeRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/visit", {
    method: "POST",
    headers: { "User-Agent": "Mozilla/5.0 (iPhone)", ...headers },
    body: JSON.stringify(body),
  });
}

describe("POST /api/visit", () => {
  beforeEach(() => recordEvent.mockReset());

  it("counts a visit to a public page", async () => {
    expect((await POST(makeRequest(visit))).status).toBe(204);
    expect(recordEvent).toHaveBeenCalledWith(visit);
  });

  it.each([
    ["unknown page", { ...visit, page: "/nope" }],
    ["unknown source", { ...visit, source: "https://example.com/?email=a@b.c" }],
  ])("rejects an %s", async (_name, body) => {
    expect((await POST(makeRequest(body))).status).toBe(400);
    expect(recordEvent).not.toHaveBeenCalled();
  });

  it.each([
    ["bots", { "User-Agent": "Googlebot/2.1" }],
    ["other websites", { "Sec-Fetch-Site": "cross-site" }],
  ])("ignores %s", async (_name, headers) => {
    expect((await POST(makeRequest(visit, headers))).status).toBe(204);
    expect(recordEvent).not.toHaveBeenCalled();
  });
});
