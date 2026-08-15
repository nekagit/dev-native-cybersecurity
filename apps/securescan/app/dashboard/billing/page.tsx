import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBillingInfo } from "@/actions/report";
import Link from "next/link";

export default async function BillingPage() {
  const billing = await getBillingInfo();
  const b = billing.success ? billing.data : null;
  const remaining = (b?.creditsTotal ?? 5) - (b?.creditsUsed ?? 0);

  return (
    <DashboardShell>
      <PageHeader
        badge="Organization"
        dotClass="bg-zinc-500"
        title="Billing & credits"
        description="Scan credits, plan tier, and Stripe integration for client billing."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-bold capitalize">{b?.plan ?? "free"}</span>
              <span className="text-sm text-zinc-500">EUR pricing in catalog</span>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4">
              <p className="text-sm text-zinc-600">Credits remaining</p>
              <p className="text-2xl font-bold">
                {remaining} <span className="text-base font-normal text-zinc-400">/ {b?.creditsTotal ?? 5}</span>
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-200">
                <div
                  className="h-full rounded-full bg-zinc-900 transition-all"
                  style={{
                    width: `${Math.min(100, ((b?.creditsUsed ?? 0) / (b?.creditsTotal ?? 5)) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Consultancy pricing reference</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-zinc-600">
            <p>Entry service: Dependency audit from <strong>€650</strong></p>
            <p>Web app assessment: from <strong>€2,400</strong></p>
            <p>Retainer: from <strong>€2,200/mo</strong></p>
            <Link
              href="/dashboard/docs/cybersec-startup/SERVICES_CATALOG.md"
              className="mt-2 inline-block text-blue-600 hover:underline"
            >
              Full services catalog →
            </Link>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
