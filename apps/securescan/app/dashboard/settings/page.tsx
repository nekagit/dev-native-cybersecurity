import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getBillingInfo } from "@/actions/report";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function SettingsPage() {
  const billing = await getBillingInfo();
  const b = billing.success ? billing.data : null;

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card className="mt-6 max-w-md">
        <CardHeader><CardTitle>Billing & credits</CardTitle></CardHeader>
        <CardContent>
          <p>Plan: <strong>{b?.plan ?? "free"}</strong></p>
          <p className="mt-2">Credits used: {b?.creditsUsed ?? 0} / {b?.creditsTotal ?? 5}</p>
          <p className="mt-4 text-sm text-zinc-500">
            Stripe integration: set STRIPE_SECRET_KEY and use /api/webhooks/stripe for upgrades.
          </p>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
