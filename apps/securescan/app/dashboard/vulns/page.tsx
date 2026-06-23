import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { getActiveOrgId } from "@/lib/session";
import { SeverityBadge } from "@/components/blocks/severity-badge";

export default async function VulnsPage() {
  const session = await auth();
  const orgId = session?.user?.id ? await getActiveOrgId(session.user.id) : null;

  const vulns = orgId
    ? await prisma.vulnerability.findMany({
        where: { scan: { project: { orgId } } },
        orderBy: { createdAt: "desc" },
        take: 50,
        include: { scan: { include: { project: true } } },
      })
    : [];

  const counts = vulns.reduce(
    (acc, v) => {
      acc[v.severity] = (acc[v.severity] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Vulnerabilities</h1>
      <div className="mt-4 flex gap-4 text-sm">
        {Object.entries(counts).map(([sev, n]) => (
          <span key={sev}><SeverityBadge severity={sev} /> {n}</span>
        ))}
      </div>
      <div className="mt-8 space-y-3">
        {vulns.map((v) => (
          <div key={v.id} className="rounded border p-3">
            <div className="flex gap-2">
              <SeverityBadge severity={v.severity} />
              <span className="font-medium">{v.title}</span>
            </div>
            <p className="text-sm text-zinc-500">{v.scan.project.name}</p>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
