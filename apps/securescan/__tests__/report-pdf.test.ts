import { describe, it, expect } from "vitest";
import { generateScanReportPdf } from "@/lib/report-pdf";

describe("generateScanReportPdf", () => {
  it("returns valid PDF bytes", async () => {
    const pdf = await generateScanReportPdf({
      projectName: "Demo",
      projectUrl: "https://example.com",
      scanId: "scan-1",
      vulnerabilities: [
        {
          severity: "high",
          category: "Headers",
          title: "Missing CSP",
          description: "No CSP header",
          remediation: "Add CSP",
        },
      ],
    });
    expect(pdf[0]).toBe(0x25); // %
    expect(pdf[1]).toBe(0x50); // P
    expect(pdf[2]).toBe(0x44); // D
    expect(pdf[3]).toBe(0x46); // F
  });
});
