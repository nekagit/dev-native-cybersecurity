import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProjects, getScans } from "@/actions/scan";
import { getBillingInfo } from "@/actions/report";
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
      <PageHeader
        badge="Dashboard"
        dotClass="bg-violet-500"
        title="Security overview"
        description="Monitor scans, findings, and credits for your organization."
      >
        <Button asChild>
          <Link href="/dashboard/leads">Find freelance leads</Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-sm font-medium text-zinc-500">Projects</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold">{projectCount}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm font-medium text-zinc-500">Scans</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold">{scanCount}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm font-medium text-zinc-500">Credits left</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold">{credits}</CardContent>
        </Card>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild><Link href="/dashboard/analytics">Analytics</Link></Button>
        <Button variant="outline" asChild><Link href="/dashboard/practice">Practice clients</Link></Button>
        <Button variant="outline" asChild><Link href="/dashboard/resources/quickstart">Quick start</Link></Button>
      </div>
    </DashboardShell>
  );
}
