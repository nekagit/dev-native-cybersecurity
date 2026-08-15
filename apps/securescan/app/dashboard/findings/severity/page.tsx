import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SeverityBadge } from "@/components/blocks/severity-badge";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { getActiveOrgId } from "@/lib/session";

const SEVERITY_ORDER = ["critical", "high", "medium", "low", "info"];

export default async function SeverityPage() {
  const session = await auth();
  const orgId = session?.user?.id ? await getActiveOrgId(session.user.id) : null;

  const vulns = orgId
    ? await prisma.vulnerability.findMany({
        where: { scan: { project: { orgId } } },
        include: { scan: { include: { project: true } } },
        orderBy: { createdAt: "desc" },
      })
    : [];

  const grouped = SEVERITY_ORDER.map((severity) => ({
    severity,
    items: vulns.filter((v) => v.severity === severity),
  })).filter((g) => g.items.length > 0);

  return (
    <DashboardShell>
      <PageHeader
        badge="Findings"
        dotClass="bg-red-500"
        title="Findings by severity"
        description="All vulnerabilities grouped by risk level. Triage Critical and High first."
      >
        <Link
          href="/dashboard/findings/critical"
          className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-50"
        >
          Critical & high only →
        </Link>
      </PageHeader>

      <div className="space-y-6">
        {grouped.map(({ severity, items }) => (
          <Card key={severity}>
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <SeverityBadge severity={severity} />
              <CardTitle className="text-base capitalize">{severity}</CardTitle>
              <span className="text-sm text-zinc-400">({items.length})</span>
            </CardHeader>
            <CardContent className="divide-y">
              {items.map((v) => (
                <div key={v.id} className="flex items-start justify-between gap-4 py-3 first:pt-0">
                  <div>
                    <p className="font-medium text-zinc-900">{v.title}</p>
                    <p className="text-sm text-zinc-500">{v.scan.project.name}</p>
                    {v.remediation && (
                      <p className="mt-1 text-xs text-zinc-600">{v.remediation}</p>
                    )}
                  </div>
                  <Link
                    href={`/dashboard/scans/${v.scanId}`}
                    className="shrink-0 text-xs text-blue-600 hover:underline"
                  >
                    Scan
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
        {!grouped.length && (
          <p className="text-sm text-zinc-500">No findings yet. Run a scan to see results here.</p>
        )}
      </div>
    </DashboardShell>
  );
}
