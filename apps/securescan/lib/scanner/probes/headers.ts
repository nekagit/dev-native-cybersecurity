import type { ProbeFinding, ScanProbe } from "../types";

const REQUIRED_HEADERS = [
  "x-content-type-options",
  "x-frame-options",
  "referrer-policy",
  "content-security-policy",
];

export const headersProbe: ScanProbe = {
  name: "security-headers",
  async run(url: string): Promise<ProbeFinding[]> {
    const findings: ProbeFinding[] = [];
    try {
      const res = await fetch(url, { method: "GET", redirect: "follow" });
      const headers = Object.fromEntries(
        [...res.headers.entries()].map(([k, v]) => [k.toLowerCase(), v])
      );

      for (const h of REQUIRED_HEADERS) {
        if (!headers[h]) {
          findings.push({
            severity: h === "content-security-policy" ? "medium" : "low",
            category: "Security Headers",
            title: `Missing header: ${h}`,
            description: `The response does not include the ${h} security header.`,
            remediation: `Add the ${h} header to your web server or framework configuration.`,
          });
        }
      }

      if (headers["server"]) {
        findings.push({
          severity: "info",
          category: "Information Disclosure",
          title: "Server header exposed",
          description: `Server header reveals: ${headers["server"]}`,
          evidence: headers["server"],
          remediation: "Remove or obfuscate the Server header in production.",
        });
      }
    } catch (e) {
      findings.push({
        severity: "high",
        category: "Connectivity",
        title: "Failed to fetch target URL",
        description: e instanceof Error ? e.message : "Unknown error",
      });
    }
    return findings;
  },
};
