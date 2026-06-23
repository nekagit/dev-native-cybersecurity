import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProjects, getScans } from "@/actions/scan";
import { getBillingInfo } from "@/actions/report";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const [projects, scans, billing] = await Promise.all([
    getProjects(),
    getScans(),
    getBillingInfo(),
  ]);

  const projectCount = projects.success ? projects.data?.length ?? 0 : 0;
  const scanCount = scans.success ? scans.data?.length ?? 0 : 0;
  const credits = billing.success && billing.data
    ? `${billing.data.creditsTotal - billing.data.creditsUsed} / ${billing.data.creditsTotal}`
    : "—";

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-zinc-600">Security overview for your organization</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>Projects</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold">{projectCount}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Scans</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold">{scanCount}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Credits left</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold">{credits}</CardContent>
        </Card>
      </div>

      <div className="mt-8 flex gap-3">
        <Button asChild><Link href="/dashboard/projects">Manage projects</Link></Button>
        <Button variant="outline" asChild><Link href="/dashboard/scans">View scans</Link></Button>
      </div>
    </DashboardShell>
  );
}
