import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getProjects } from "@/actions/scan";
import { NewProjectForm } from "@/components/forms/new-project-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default async function ProjectsPage() {
  const result = await getProjects();
  const projects = result.success ? result.data ?? [] : [];

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Add project</CardTitle></CardHeader>
          <CardContent><NewProjectForm /></CardContent>
        </Card>
        <div className="space-y-3">
          {projects.map((p) => (
            <Card key={p.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-zinc-500">{p.url}</p>
                </div>
                <Link href={`/dashboard/projects/${p.id}`} className="text-sm underline">
                  {p._count.scans} scans
                </Link>
              </CardContent>
            </Card>
          ))}
          {projects.length === 0 && <p className="text-zinc-500">No projects yet.</p>}
        </div>
      </div>
    </DashboardShell>
  );
}
