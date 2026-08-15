import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardStats } from "@/actions/org";
import { SeverityBadge } from "@/components/blocks/severity-badge";

const SEVERITY_ORDER = ["critical", "high", "medium", "low", "info"];

export default async function AnalyticsPage() {
  const result = await getDashboardStats();
  const stats = result.success ? result.data : null;

  return (
    <DashboardShell>
      <PageHeader
        badge="Dashboard"
        dotClass="bg-violet-500"
        title="Analytics"
        description="Scan volume, finding distribution, and queue health across all your organizations."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-zinc-500">Total projects</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{stats?.projects ?? 0}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-zinc-500">Total scans</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{stats?.scans ?? 0}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-zinc-500">Total findings</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{stats?.vulns ?? 0}</CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Findings by severity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {SEVERITY_ORDER.map((sev) => (
              <div key={sev} className="flex items-center justify-between">
                <SeverityBadge severity={sev} />
                <span className="font-mono text-sm">{stats?.bySeverity[sev] ?? 0}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scans by status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(stats?.byStatus ?? {}).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between text-sm">
                <span className="capitalize text-zinc-700">{status}</span>
                <span className="font-mono font-medium">{count}</span>
              </div>
            ))}
            {!Object.keys(stats?.byStatus ?? {}).length && (
              <p className="text-sm text-zinc-500">No scans yet. Add a project and run your first scan.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
