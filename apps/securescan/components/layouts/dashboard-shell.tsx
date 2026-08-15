import { buildDocCatalog } from "@/lib/project-docs";
import { DashboardSidebar } from "@/components/layouts/dashboard-sidebar";

export async function DashboardShell({ children }: { children: React.ReactNode }) {
  const catalog = buildDocCatalog();

  return (
    <div className="flex min-h-screen bg-zinc-50">
      <DashboardSidebar catalog={catalog} />
      <main className="min-w-0 flex-1 overflow-y-auto bg-zinc-50/80 px-6 py-8 md:px-10">
        {children}
      </main>
    </div>
  );
}
