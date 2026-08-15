import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function IntegrationsPage() {
  return (
    <DashboardShell>
      <PageHeader
        badge="Organization"
        dotClass="bg-zinc-500"
        title="Integrations"
        description="Connect Stripe for credit purchases and configure webhooks for automated billing."
      />

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Stripe</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-zinc-600">
            <p>Set environment variables in <code className="rounded bg-zinc-100 px-1">.env</code>:</p>
            <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs text-zinc-100">
{`STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...`}
            </pre>
            <p>Webhook endpoint: <code className="rounded bg-zinc-100 px-1">POST /api/webhooks/stripe</code></p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scanner probes</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            <p>Built-in: security headers, SSL/TLS, OWASP basic probes, technology fingerprinting.</p>
            <p className="mt-2">Extend via <code className="rounded bg-zinc-100 px-1">lib/scanner/</code> modules.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>CI/CD (planned)</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            GitHub Actions integration for scan-on-PR — see MOCK-4.3 DevSecOps playbook in project docs.
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
