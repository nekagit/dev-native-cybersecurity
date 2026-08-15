import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <DashboardShell>
      <PageHeader
        badge="Organization"
        dotClass="bg-zinc-500"
        title="General settings"
        description="Account preferences and organization configuration."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            <p>Demo account: demo@securescan.local</p>
            <p className="mt-2">Password set via seed script. Change in production.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Billing</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            <p>Credits and Stripe configuration moved to dedicated page.</p>
            <Link href="/dashboard/billing" className="mt-2 inline-block text-blue-600 hover:underline">
              Billing & credits →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Integrations</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            <Link href="/dashboard/integrations" className="text-blue-600 hover:underline">
              Stripe webhooks & API →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scanner config</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            <p>Probes: headers, SSL, OWASP basic, fingerprinting.</p>
            <p className="mt-1">Extend in <code className="rounded bg-zinc-100 px-1">lib/scanner/</code></p>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
