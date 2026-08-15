import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { getScans } from "@/actions/scan";
import { Button } from "@/components/ui/button";

const QUEUE_STATUSES = new Set(["queued", "running", "pending"]);

export default async function ScanQueuePage() {
  const result = await getScans();
  const all = result.success ? result.data ?? [] : [];
  const queue = all.filter((s) => QUEUE_STATUSES.has(s.status));
  const recent = all.filter((s) => !QUEUE_STATUSES.has(s.status)).slice(0, 5);

  return (
    <DashboardShell>
      <PageHeader
        badge="Scanning"
        dotClass="bg-blue-500"
        title="Scan queue"
        description="Active and pending scans. Completed scans move to All scans."
      >
        <Button variant="outline" asChild>
          <Link href="/dashboard/scans">View all scans</Link>
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="p-0">
          {queue.length === 0 ? (
            <p className="p-6 text-sm text-zinc-500">No scans in queue. Start a scan from a project page.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-zinc-50 text-xs uppercase text-zinc-500">
                <tr>
                  <th className="px-4 py-3">Project</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Findings</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y">
                {queue.map((s) => (
                  <tr key={s.id} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-medium">{s.project.name}</td>
                    <td className="px-4 py-3 capitalize">{s.status}</td>
                    <td className="px-4 py-3">{s._count.vulnerabilities}</td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/dashboard/scans/${s.id}`} className="text-blue-600 hover:underline">
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>

      {recent.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-sm font-semibold text-zinc-700">Recently completed</h2>
          <div className="space-y-2">
            {recent.map((s) => (
              <Card key={s.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium">{s.project.name}</p>
                    <p className="text-xs text-zinc-500 capitalize">{s.status}</p>
                  </div>
                  <Link href={`/dashboard/scans/${s.id}`} className="text-sm text-blue-600 hover:underline">
                    View →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
