import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PageHeader } from "@/components/blocks/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CERTIFICATION_TRACKS,
  CERT_TIMELINE,
  CERT_STATUS_STYLES,
} from "@/lib/certifications";
import { cn } from "@/lib/utils";

export default function CertificationsPage() {
  return (
    <DashboardShell>
      <PageHeader
        badge="Dashboard"
        dotClass="bg-violet-500"
        title="Certifications"
        description="Google Cybersecurity + CompTIA Network+ — enhance credibility and pricing without gating revenue. Start selling Week 1; certs begin Week 9."
      >
        <Button variant="outline" asChild>
          <Link href="/dashboard/docs/cybersec-startup/CERTIFICATIONS.md">Full study guide</Link>
        </Button>
      </PageHeader>

      {/* Timeline */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-base">12-week roadmap + cert timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CERT_TIMELINE.map((phase) => (
              <div
                key={phase.weeks}
                className="rounded-lg border border-violet-100 bg-violet-50/50 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">
                  Weeks {phase.weeks}
                </p>
                <p className="mt-1 font-semibold text-zinc-900">{phase.label}</p>
                <p className="mt-1 text-sm font-medium text-emerald-700">{phase.rate}</p>
                <p className="mt-1 text-xs text-zinc-500">{phase.certs}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certification tracks */}
      <div className="space-y-6">
        {CERTIFICATION_TRACKS.map((cert) => {
          const statusStyle = CERT_STATUS_STYLES[cert.status];
          return (
            <Card key={cert.id} className="overflow-hidden">
              <CardHeader className="border-b border-zinc-100 bg-zinc-50/50">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle>{cert.name}</CardTitle>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-xs font-medium",
                          statusStyle.className
                        )}
                      >
                        {statusStyle.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-500">
                      {cert.provider} · {cert.level} · Lead: {cert.lead}
                    </p>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-semibold text-zinc-900">{cert.costEur}</p>
                    <p className="text-zinc-500">Weeks {cert.weeks}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="grid gap-6 p-6 lg:grid-cols-2">
                <div>
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    Curriculum
                  </h4>
                  <ul className="space-y-2">
                    {cert.courses.map((c) => (
                      <li key={c.name} className="flex gap-2 text-sm">
                        <span className="shrink-0 font-medium text-zinc-800">{c.name}</span>
                        <span className="text-zinc-500">— {c.topic}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm">
                    <strong className="text-zinc-800">Rate impact:</strong>{" "}
                    <span className="text-emerald-700">{cert.rateBump}</span>
                  </p>
                </div>
                <div>
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    Resources
                  </h4>
                  <ul className="space-y-2">
                    {cert.resources.map((r) => (
                      <li key={r.label}>
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"
                        >
                          {r.label}
                          <ExternalLink className="h-3 w-3" />
                          {r.free && (
                            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                              Free
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
                    >
                      Open program <ExternalLink className="h-3 w-3" />
                    </a>
                    {cert.examUrl && (
                      <a
                        href={cert.examUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-50"
                      >
                        Register exam <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-8">
        <CardContent className="p-5 text-sm text-zinc-600">
          <strong className="text-zinc-900">Total investment:</strong> ~€533 over 5 months ·{" "}
          <strong className="text-zinc-900">Expected ROI:</strong> €25–45/hr rate bump pays back in
          month 1 post-Network+. Principle: income before certifications.
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
