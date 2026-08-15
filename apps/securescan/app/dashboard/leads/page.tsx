import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { FreelanceLeadsBoard } from "@/components/blocks/freelance-leads-board";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LEAD_OPPORTUNITIES, LEAD_PLATFORMS, BUYER_TYPES, FREELANCE_SERVICE_TYPES } from "@/lib/freelance-leads";

export default function FreelanceLeadsPage() {
  return (
    <DashboardShell>
      <PageHeader
        badge="Dashboard"
        dotClass="bg-violet-500"
        title="Freelance leads"
        description="Where to find paying cybersecurity clients on the internet — platforms, buyer types, services, and searchable opportunities for Dortmund/NRW + remote EU work."
      >
        <Button variant="outline" asChild>
          <Link href="/dashboard/docs/.cursor/sales/CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md">
            Sales catalog
          </Link>
        </Button>
      </PageHeader>

      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{LEAD_PLATFORMS.length}</p>
            <p className="text-xs text-zinc-500">Lead platforms</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{BUYER_TYPES.length}</p>
            <p className="text-xs text-zinc-500">Buyer types</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{FREELANCE_SERVICE_TYPES.length}</p>
            <p className="text-xs text-zinc-500">Services to sell</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{LEAD_OPPORTUNITIES.length}</p>
            <p className="text-xs text-zinc-500">Opportunity templates</p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-900">
        <strong>Start here:</strong> MOCK-4.1 dependency audit (€650) on Upwork/Malt — highest close
        rate for new freelancers. Click any opportunity card to open live search on that platform.
      </div>

      <FreelanceLeadsBoard />
    </DashboardShell>
  );
}
