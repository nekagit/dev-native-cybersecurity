import Link from "next/link";
import { MarketingShell } from "@/components/layouts/marketing-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Find vulnerabilities before hackers do
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
          SecureScan runs automated OWASP checks, SSL validation, and security header audits on your web apps.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/register">Start your first free scan</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/pricing">View pricing</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 md:grid-cols-3">
        {[
          { title: "OWASP Top 10 probes", desc: "Non-destructive automated checks for common flaws." },
          { title: "Security headers", desc: "CSP, X-Frame-Options, HSTS, and more." },
          { title: "PDF reports", desc: "Export findings for clients and compliance." },
        ].map((f) => (
          <Card key={f.title}>
            <CardHeader>
              <CardTitle>{f.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600">{f.desc}</CardContent>
          </Card>
        ))}
      </section>
    </MarketingShell>
  );
}
