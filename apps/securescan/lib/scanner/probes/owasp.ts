import type { ProbeFinding, ScanProbe } from "../types";

export const owaspProbe: ScanProbe = {
  name: "owasp-basic",
  async run(url: string): Promise<ProbeFinding[]> {
    const findings: ProbeFinding[] = [];
    const parsed = new URL(url);

    // Non-destructive open redirect indicator check
    const testUrl = `${parsed.origin}${parsed.pathname}?redirect=https://evil.example`;
    try {
      const res = await fetch(testUrl, { redirect: "manual" });
      const location = res.headers.get("location");
      if (location?.includes("evil.example")) {
        findings.push({
          severity: "medium",
          category: "OWASP A01",
          title: "Potential open redirect",
          description: "Redirect parameter may allow external redirection.",
          evidence: location,
          remediation: "Validate redirect URLs against an allowlist.",
        });
      }
    } catch {
      // ignore fetch errors for probe
    }

    // Reflected parameter indicator (read-only, no XSS payload execution)
    const marker = "securescan-probe-marker";
    const reflectUrl = `${parsed.origin}${parsed.pathname}?q=${marker}`;
    try {
      const res = await fetch(reflectUrl);
      const body = await res.text();
      if (body.includes(marker)) {
        findings.push({
          severity: "medium",
          category: "OWASP A03",
          title: "User input reflected in response",
          description: "Query parameter value appears unencoded in the response body.",
          remediation: "Encode all user input before rendering in HTML.",
        });
      }
    } catch {
      // ignore
    }

    return findings;
  },
};
