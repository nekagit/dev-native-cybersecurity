import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getAuditLogs } from "@/actions/report";

export default async function AuditPage() {
  const result = await getAuditLogs();
  const logs = result.success ? result.data ?? [] : [];

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Audit Log</h1>
      <p className="text-zinc-600">Immutable record of security-relevant actions</p>
      <table className="mt-6 w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="p-2">Time</th>
            <th className="p-2">Action</th>
            <th className="p-2">Entity</th>
            <th className="p-2">User</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((l) => (
            <tr key={l.id} className="border-b">
              <td className="p-2">{l.createdAt.toISOString()}</td>
              <td className="p-2">{l.action}</td>
              <td className="p-2">{l.entity}</td>
              <td className="p-2">{l.user?.email ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DashboardShell>
  );
}
