import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const WORKFLOWS = [
  {
    id: "MOCK-4.1",
    title: "Dependency audit — Werkzeug Shop",
    quote: "€650",
    command: "npm run practice:mock -- MOCK-4.1 apps/securescan",
    doc: ".cursor/sales/mock-customers/mock-4-1.md",
    report: "security-portfolio/sample-reports/MOCK-4.1-werkzeug-dependency-audit.md",
  },
  {
    id: "MOCK-1.1",
    title: "Web app assessment — RheinLog",
    quote: "€2,400",
    command: "npm run practice:mock -- MOCK-1.1 https://example.com",
    doc: ".cursor/sales/mock-customers/mock-1-1.md",
    report: "security-portfolio/sample-reports/MOCK-1.1-rheinlog-web-assessment.md",
  },
  {
    id: "MOCK-1.4",
    title: "Pre-launch audit — GreenCart",
    quote: "€1,100",
    command: "npm run practice:mock -- MOCK-1.4 https://example.com apps/securescan",
    doc: ".cursor/sales/mock-customers/mock-1-4.md",
    report: null,
  },
];

function docLink(path: string) {
  return `/dashboard/docs/${path.split("/").map(encodeURIComponent).join("/")}`;
}

export default function PracticeWorkflowsPage() {
  return (
    <DashboardShell>
      <PageHeader
        badge="Practice & sales"
        dotClass="bg-pink-500"
        title="Practice workflows"
        description="Step-by-step runbooks for mock engagements — run scripts, scan in SecureScan, save reports to portfolio."
      />

      <div className="space-y-4">
        {WORKFLOWS.map((w) => (
          <Card key={w.id}>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-pink-100 px-2 py-0.5 text-xs font-medium text-pink-800">
                  {w.id}
                </span>
                <CardTitle className="text-base">{w.title}</CardTitle>
                <span className="text-sm text-zinc-500">{w.quote} fixed</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="mb-1 text-xs font-medium uppercase text-zinc-400">Terminal</p>
                <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-3 text-xs text-zinc-100">
                  {w.command}
                </pre>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link href={docLink(w.doc)} className="text-blue-600 hover:underline">
                  Mock brief →
                </Link>
                {w.report && (
                  <Link href={docLink(w.report)} className="text-blue-600 hover:underline">
                    Sample report →
                  </Link>
                )}
                <Link href="/dashboard/practice" className="text-blue-600 hover:underline">
                  Practice projects →
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}
