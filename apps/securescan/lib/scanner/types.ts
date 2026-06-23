export type Severity = "critical" | "high" | "medium" | "low" | "info";

export interface ProbeFinding {
  severity: Severity;
  category: string;
  title: string;
  description: string;
  evidence?: string;
  remediation?: string;
}

export interface ScanProbe {
  name: string;
  run: (url: string) => Promise<ProbeFinding[]>;
}
