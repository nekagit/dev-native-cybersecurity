import type { ProbeFinding, ScanProbe } from "../types";

export const fingerprintProbe: ScanProbe = {
  name: "tech-fingerprint",
  async run(url: string): Promise<ProbeFinding[]> {
    const findings: ProbeFinding[] = [];
    try {
      const res = await fetch(url, { method: "GET" });
      const headers = Object.fromEntries(
        [...res.headers.entries()].map(([k, v]) => [k.toLowerCase(), v])
      );
      const body = await res.text();

      const tech: string[] = [];
      if (headers["x-powered-by"]) tech.push(`X-Powered-By: ${headers["x-powered-by"]}`);
      if (body.includes("__NEXT_DATA__")) tech.push("Next.js");
      if (body.includes("wp-content")) tech.push("WordPress");
      if (headers["server"]) tech.push(`Server: ${headers["server"]}`);

      if (tech.length > 0) {
        findings.push({
          severity: "info",
          category: "Technology Fingerprint",
          title: "Technologies detected",
          description: tech.join(", "),
          evidence: tech.join("; "),
        });
      }
    } catch {
      // ignore
    }
    return findings;
  },
};
