import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getScans } from "@/actions/scan";

export default async function ReportsPage() {
  const result = await getScans();
  const scans = result.success ? result.data ?? [] : [];
  const completed = scans.filter((s) => s.status === "completed");

  return (
    <DashboardShell>
      <PageHeader
        badge="Compliance"
        dotClass="bg-slate-500"
        title="Reports & export"
        description="PDF security reports for clients and compliance evidence. Export from any completed scan."
      />

      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">What&apos;s included</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-zinc-600">
            <p>• Executive summary with severity counts</p>
            <p>• Per-finding evidence and remediation</p>
            <p>• Scan metadata (URL, date, probes run)</p>
            <p>• Suitable for client deliverables and ISO prep</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Portfolio samples</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            <p className="mb-3">Practice report templates for mock engagements:</p>
            <Link
              href="/dashboard/docs/security-portfolio/sample-reports/MOCK-4.1-werkzeug-dependency-audit.md"
              className="text-blue-600 hover:underline"
            >
              MOCK-4.1 dependency audit →
            </Link>
          </CardContent>
        </Card>
      </div>

      <h2 className="mb-3 text-sm font-semibold text-zinc-700">Export from completed scans</h2>
      <div className="space-y-2">
        {completed.map((s) => (
          <Card key={s.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">{s.project.name}</p>
                <p className="text-xs text-zinc-500">
                  {s._count.vulnerabilities} findings · {s.status}
                </p>
              </div>
              <Link
                href={`/dashboard/scans/${s.id}`}
                className="rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
              >
                Open & export PDF
              </Link>
            </CardContent>
          </Card>
        ))}
        {!completed.length && (
          <p className="text-sm text-zinc-500">Complete a scan first to generate a PDF report.</p>
        )}
      </div>
    </DashboardShell>
  );
}
