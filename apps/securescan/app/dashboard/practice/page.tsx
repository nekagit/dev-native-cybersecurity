import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getUserOrganizations } from "@/actions/org";

export default async function PracticePage() {
  const result = await getUserOrganizations();
  const orgs = result.success ? result.data ?? [] : [];
  const practiceOrg = orgs.find((m) => m.org.slug === "practice-clients");
  const demoOrg = orgs.find((m) => m.org.slug === "demo-org");

  return (
    <DashboardShell>
      <PageHeader
        badge="Practice & sales"
        dotClass="bg-pink-500"
        title="Practice clients"
        description="Fictional mock customers pre-seeded for rehearsing audits before real engagements."
      >
        <Button variant="outline" asChild>
          <Link href="/dashboard/practice/workflows">Practice workflows</Link>
        </Button>
      </PageHeader>

      <div className="mb-6 rounded-lg border border-pink-100 bg-pink-50/50 p-4 text-sm text-pink-900">
        Start with <strong>MOCK-4.1</strong> (€650 dependency audit) — easiest first sale. All companies are fictional.
      </div>

      {[practiceOrg, demoOrg].filter(Boolean).map((membership) => {
        const org = membership!.org;
        return (
          <Card key={org.id} className="mb-6">
            <CardHeader>
              <CardTitle>{org.name}</CardTitle>
              <p className="text-sm text-zinc-500">
                {org.slug} · {org.projects.length} projects · Plan: {org.billing?.plan ?? "free"}
              </p>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {org.projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/dashboard/projects/${p.id}`}
                  className="rounded-lg border border-zinc-200 p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <p className="font-medium">{p.name}</p>
                  <p className="truncate text-xs text-zinc-500">{p.url}</p>
                  <p className="mt-1 text-xs text-zinc-400">{p._count.scans} scans</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        );
      })}

      <Link
        href="/dashboard/docs/.cursor/sales/MOCK_CUSTOMERS.md"
        className="text-sm text-blue-600 hover:underline"
      >
        View all 19 mock customers →
      </Link>
    </DashboardShell>
  );
}
