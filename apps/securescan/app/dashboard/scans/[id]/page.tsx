import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getScan } from "@/actions/scan";
import { SeverityBadge } from "@/components/blocks/severity-badge";
import { ExportPdfButton } from "@/components/forms/export-pdf-button";
import { VulnStatusSelect } from "@/components/forms/vuln-status-select";

export default async function ScanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getScan(id);
  if (!result.success || !result.data) notFound();

  const scan = result.data;

  return (
    <DashboardShell>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{scan.project.name}</h1>
          <p className="text-zinc-600">{scan.project.url} — {scan.status}</p>
        </div>
        <ExportPdfButton scanId={scan.id} />
      </div>

      <div className="mt-8 space-y-4">
        {scan.vulnerabilities.map((v) => (
          <div key={v.id} className="rounded-lg border border-zinc-200 bg-white p-4">
            <div className="flex items-center gap-2">
              <SeverityBadge severity={v.severity} />
              <h3 className="font-medium">{v.title}</h3>
            </div>
            <p className="mt-2 text-sm text-zinc-600">{v.description}</p>
            {v.remediation && <p className="mt-2 text-sm"><strong>Fix:</strong> {v.remediation}</p>}
            <div className="mt-3">
              <VulnStatusSelect vulnId={v.id} current={v.status} />
            </div>
          </div>
        ))}
        {scan.vulnerabilities.length === 0 && (
          <p className="text-zinc-500">
            {scan.status === "completed" ? "No findings — great job!" : "Scan in progress…"}
          </p>
        )}
      </div>
    </DashboardShell>
  );
}
