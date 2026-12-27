import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const recordView = vi.hoisted(() => vi.fn());
vi.mock("@/lib/db/stats", () => ({ recordView }));

const visit = { page: "/", source: "google", isNew: true };

function makeRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/visit", {
    method: "POST",
    headers: { "User-Agent": "Mozilla/5.0 (iPhone)", ...headers },
    body: JSON.stringify(body),
  });
}

describe("POST /api/visit", () => {
  beforeEach(() => recordView.mockReset());

  it("counts a visit to a public page", async () => {
    expect((await POST(makeRequest(visit))).status).toBe(204);
    expect(recordView).toHaveBeenCalledWith(visit);
  });

  it.each([
    ["unknown page", { ...visit, page: "/nope" }],
    ["unknown source", { ...visit, source: "https://example.com/?email=a@b.c" }],
  ])("rejects an %s", async (_name, body) => {
    expect((await POST(makeRequest(body))).status).toBe(400);
    expect(recordView).not.toHaveBeenCalled();
  });

  it.each([
    ["bots", { "User-Agent": "Googlebot/2.1" }],
    ["other websites", { "Sec-Fetch-Site": "cross-site" }],
  ])("ignores %s", async (_name, headers) => {
    expect((await POST(makeRequest(visit, headers))).status).toBe(204);
    expect(recordView).not.toHaveBeenCalled();
  });
});
