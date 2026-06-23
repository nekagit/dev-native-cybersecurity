import { headersProbe } from "./probes/headers";
import { sslProbe } from "./probes/ssl";
import { owaspProbe } from "./probes/owasp";
import { fingerprintProbe } from "./probes/fingerprint";
import type { ProbeFinding } from "./types";

const probes = [headersProbe, sslProbe, owaspProbe, fingerprintProbe];

const MAX_SCAN_MS = 5 * 60 * 1000;

export async function runSecurityScan(url: string): Promise<ProbeFinding[]> {
  const findings: ProbeFinding[] = [];
  const deadline = Date.now() + MAX_SCAN_MS;

  for (const probe of probes) {
    if (Date.now() > deadline) break;
    const result = await probe.run(url);
    findings.push(...result);
  }

  return findings;
}

export { probes };
