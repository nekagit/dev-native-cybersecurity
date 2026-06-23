import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getScans } from "@/actions/scan";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default async function ScansPage() {
  const result = await getScans();
  const scans = result.success ? result.data ?? [] : [];

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Scans</h1>
      <div className="mt-6 space-y-3">
        {scans.map((s) => (
          <Card key={s.id}>
            <CardContent className="flex justify-between p-4">
              <div>
                <Link href={`/dashboard/scans/${s.id}`} className="font-medium underline">
                  {s.project.name}
                </Link>
                <p className="text-sm text-zinc-500">{s.status}</p>
              </div>
              <span className="text-sm">{s._count.vulnerabilities} findings</span>
            </CardContent>
          </Card>
        ))}
        {scans.length === 0 && <p className="text-zinc-500">No scans yet. Add a project and run a scan.</p>}
      </div>
    </DashboardShell>
  );
}
