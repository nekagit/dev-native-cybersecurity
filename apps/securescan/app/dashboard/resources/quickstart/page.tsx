import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    step: "1",
    title: "Log in & explore",
    body: "Use demo@securescan.local / password123. Check Practice Clients org with 6 mock projects.",
    href: "/dashboard/practice",
  },
  {
    step: "2",
    title: "Run first practice audit",
    body: "MOCK-4.1 dependency audit — €650 entry service. Run npm run practice:mock from repo root.",
    href: "/dashboard/practice/workflows",
  },
  {
    step: "3",
    title: "Scan a target URL",
    body: "Open a practice project, add https://example.com if needed, run scan, review findings.",
    href: "/dashboard/projects",
  },
  {
    step: "4",
    title: "Export PDF report",
    body: "From a completed scan, export PDF for client deliverable practice.",
    href: "/dashboard/reports",
  },
  {
    step: "5",
    title: "Read the playbook",
    body: "Step-by-step guide for getting your first paying client in Dortmund/NRW.",
    href: "/dashboard/docs/cybersec-startup/STEP_BY_STEP_GUIDE.md",
  },
];

export default function QuickstartPage() {
  return (
    <DashboardShell>
      <PageHeader
        badge="Resources"
        dotClass="bg-emerald-500"
        title="Quick start"
        description="From zero to first practice deliverable in under an hour."
      >
        <Button asChild>
          <Link href="/dashboard/projects">Add project</Link>
        </Button>
      </PageHeader>

      <div className="space-y-4">
        {STEPS.map((s) => (
          <Card key={s.step}>
            <CardContent className="flex gap-4 p-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
                {s.step}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-zinc-900">{s.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{s.body}</p>
                <Link href={s.href} className="mt-2 inline-block text-sm text-blue-600 hover:underline">
                  Go →
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-base">Monorepo commands</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-6 text-zinc-100">
{`npm run securescan          # This app (port 3003)
npm run learn               # Docusaurus course (port 3000)
npm run practice:mock -- MOCK-4.1
npm run db:seed -w @cybersec/securescan`}
          </pre>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
