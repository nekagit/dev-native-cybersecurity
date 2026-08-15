import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { SeverityBadge } from "@/components/blocks/severity-badge";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { getActiveOrgId } from "@/lib/session";

export default async function CriticalFindingsPage() {
  const session = await auth();
  const orgId = session?.user?.id ? await getActiveOrgId(session.user.id) : null;

  const vulns = orgId
    ? await prisma.vulnerability.findMany({
        where: {
          severity: { in: ["critical", "high"] },
          scan: { project: { orgId } },
        },
        include: { scan: { include: { project: true } } },
        orderBy: [{ severity: "asc" }, { createdAt: "desc" }],
      })
    : [];

  return (
    <DashboardShell>
      <PageHeader
        badge="Findings"
        dotClass="bg-red-500"
        title="Critical & high priority"
        description="Remediation backlog for findings that block launches or enterprise questionnaires."
      />

      <div className="space-y-3">
        {vulns.map((v) => (
          <Card key={v.id}>
            <CardContent className="flex items-start gap-4 p-4">
              <SeverityBadge severity={v.severity} />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{v.title}</p>
                <p className="text-sm text-zinc-500">{v.scan.project.name}</p>
                {v.description && (
                  <p className="mt-2 text-sm text-zinc-600">{v.description}</p>
                )}
              </div>
              <Link
                href={`/dashboard/scans/${v.scanId}`}
                className="shrink-0 text-sm text-blue-600 hover:underline"
              >
                View scan
              </Link>
            </CardContent>
          </Card>
        ))}
        {!vulns.length && (
          <Card>
            <CardContent className="p-6 text-sm text-zinc-500">
              No critical or high findings — good baseline. Keep scanning after each deploy.
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardShell>
  );
}
