import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { headersProbe } from "@/lib/scanner/probes/headers";

describe("headersProbe", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        headers: new Headers({ server: "nginx/1.0" }),
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reports missing security headers", async () => {
    const findings = await headersProbe.run("https://example.com");
    const missing = findings.filter((f) => f.title.includes("Missing header"));
    expect(missing.length).toBeGreaterThan(0);
  });

  it("reports server header disclosure", async () => {
    const findings = await headersProbe.run("https://example.com");
    expect(findings.some((f) => f.title.includes("Server header"))).toBe(true);
  });
});
