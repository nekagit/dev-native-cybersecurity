import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { RunScanButton } from "@/components/forms/run-scan-button";
import Link from "next/link";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user?.id) notFound();

  const project = await prisma.project.findFirst({
    where: { id, org: { members: { some: { userId: session.user.id } } } },
    include: { scans: { orderBy: { createdAt: "desc" }, take: 10 } },
  });
  if (!project) notFound();

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="text-zinc-600">{project.url}</p>
      <div className="mt-4">
        <RunScanButton projectId={project.id} />
      </div>
      <h2 className="mt-8 font-semibold">Recent scans</h2>
      <ul className="mt-2 space-y-2">
        {project.scans.map((s) => (
          <li key={s.id}>
            <Link href={`/dashboard/scans/${s.id}`} className="underline">
              {s.status} — {s.createdAt.toISOString().slice(0, 10)}
            </Link>
          </li>
        ))}
      </ul>
    </DashboardShell>
  );
}
