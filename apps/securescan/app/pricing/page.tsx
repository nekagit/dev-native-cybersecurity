import Link from "next/link";
import { MarketingShell } from "@/components/layouts/marketing-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const tiers = [
  { name: "Free", price: "€0", credits: "5 scans/mo", cta: "/register" },
  { name: "Pro", price: "€49", credits: "50 scans/mo", cta: "/register" },
  { name: "Enterprise", price: "€199", credits: "500 scans/mo", cta: "/register" },
];

export default function PricingPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-center text-3xl font-bold">Pricing</h1>
        <p className="mt-2 text-center text-zinc-600">Credit-based plans. All prices in EUR.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <Card key={t.name}>
              <CardHeader>
                <CardTitle>{t.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{t.price}</p>
                <p className="mt-2 text-sm text-zinc-600">{t.credits}</p>
                <Button className="mt-6 w-full" asChild>
                  <Link href={t.cta}>Get started</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MarketingShell>
  );
}
