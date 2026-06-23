import tls from "tls";
import { URL } from "url";
import type { ProbeFinding, ScanProbe } from "../types";

export const sslProbe: ScanProbe = {
  name: "ssl-tls",
  async run(url: string): Promise<ProbeFinding[]> {
    const findings: ProbeFinding[] = [];
    const parsed = new URL(url);

    if (parsed.protocol !== "https:") {
      findings.push({
        severity: "high",
        category: "Transport Security",
        title: "Site not using HTTPS",
        description: "The target URL uses HTTP instead of HTTPS.",
        remediation: "Enable TLS and redirect all HTTP traffic to HTTPS.",
      });
      return findings;
    }

    return new Promise((resolve) => {
      const socket = tls.connect(
        { host: parsed.hostname, port: Number(parsed.port) || 443, servername: parsed.hostname },
        () => {
          const cert = socket.getPeerCertificate();
          if (cert?.valid_to) {
            const expiry = new Date(cert.valid_to);
            const daysLeft = (expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24);
            if (daysLeft < 30) {
              findings.push({
                severity: daysLeft < 7 ? "critical" : "high",
                category: "TLS Certificate",
                title: "TLS certificate expiring soon",
                description: `Certificate expires on ${expiry.toISOString()}`,
                evidence: cert.valid_to,
                remediation: "Renew the TLS certificate before expiry.",
              });
            }
          }
          socket.end();
          resolve(findings);
        }
      );
      socket.on("error", (err) => {
        findings.push({
          severity: "high",
          category: "TLS",
          title: "TLS connection failed",
          description: err.message,
        });
        resolve(findings);
      });
      socket.setTimeout(10000, () => {
        socket.destroy();
        findings.push({
          severity: "medium",
          category: "TLS",
          title: "TLS handshake timeout",
          description: "Could not complete TLS handshake within 10 seconds.",
        });
        resolve(findings);
      });
    });
  },
};
