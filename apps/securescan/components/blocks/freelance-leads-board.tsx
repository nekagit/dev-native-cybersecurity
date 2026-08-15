"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  BUYER_TYPES,
  DEMAND_LABELS,
  FREELANCE_SERVICE_TYPES,
  LEAD_OPPORTUNITIES,
  LEAD_PLATFORMS,
  PLATFORM_TYPE_LABELS,
  type BuyerType,
} from "@/lib/freelance-leads";

type FilterTab = "opportunities" | "platforms" | "buyers" | "services";

const TABS: { id: FilterTab; label: string }[] = [
  { id: "opportunities", label: "Live opportunities" },
  { id: "platforms", label: "Platforms" },
  { id: "buyers", label: "Buyer types" },
  { id: "services", label: "Services to sell" },
];

export function FreelanceLeadsBoard() {
  const [tab, setTab] = useState<FilterTab>("opportunities");
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredOpportunities = useMemo(() => {
    const q = search.toLowerCase();
    return LEAD_OPPORTUNITIES.filter((o) => {
      const matchPlatform =
        platformFilter === "all" ||
        o.platform.toLowerCase().includes(platformFilter.toLowerCase());
      const matchSearch =
        !q ||
        o.title.toLowerCase().includes(q) ||
        o.buyerType.toLowerCase().includes(q) ||
        o.tags.some((t) => t.toLowerCase().includes(q));
      return matchPlatform && matchSearch;
    });
  }, [platformFilter, search]);

  const filteredBuyers = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return BUYER_TYPES;
    return BUYER_TYPES.filter(
      (b) =>
        b.label.toLowerCase().includes(q) ||
        b.pain.toLowerCase().includes(q) ||
        b.bestServices.some((s) => s.toLowerCase().includes(q))
    );
  }, [search]);

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              tab === t.id
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="search"
          placeholder="Search opportunities, buyer types, services…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none ring-zinc-900 focus:ring-2"
        />
      </div>

      {tab === "opportunities" && (
        <>
          <div className="flex flex-wrap gap-2">
            {["all", "Upwork", "Malt", "LinkedIn", "Freelancermap", "Reddit", "Fiverr"].map(
              (p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatformFilter(p)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    platformFilter === p
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
                  )}
                >
                  {p === "all" ? "All platforms" : p}
                </button>
              )
            )}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {filteredOpportunities.map((lead) => (
              <LeadCard key={lead.id} lead={lead} />
            ))}
          </div>
          {filteredOpportunities.length === 0 && (
            <p className="text-sm text-zinc-500">No matches. Try a different filter.</p>
          )}
        </>
      )}

      {tab === "platforms" && (
        <div className="grid gap-4 md:grid-cols-2">
          {LEAD_PLATFORMS.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-zinc-900">{p.name}</h3>
                  <p className="text-xs text-zinc-500">
                    {p.region} · {PLATFORM_TYPE_LABELS[p.type]} · Effort: {p.effort}
                  </p>
                </div>
                <span className="shrink-0 rounded bg-violet-100 px-2 py-0.5 text-xs font-medium text-violet-800">
                  {p.typicalDeal}
                </span>
              </div>
              <p className="mt-3 text-sm text-zinc-600">{p.notes}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {p.searchTerms.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] text-zinc-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
              >
                Search jobs now <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}

      {tab === "buyers" && (
        <div className="space-y-4">
          {filteredBuyers.map((b) => (
            <BuyerCard key={b.id} buyer={b} />
          ))}
        </div>
      )}

      {tab === "services" && (
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b bg-zinc-50 text-left text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Demand</th>
                <th className="px-4 py-3">EUR range</th>
                <th className="px-4 py-3">Best platforms</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {FREELANCE_SERVICE_TYPES.map((s) => (
                <tr key={s.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 font-mono text-xs">{s.id}</td>
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3 capitalize text-zinc-500">{s.category}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "rounded px-2 py-0.5 text-xs font-medium",
                        DEMAND_LABELS[s.demand].className
                      )}
                    >
                      {DEMAND_LABELS[s.demand].label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-600">{s.priceRange}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {s.platforms.map((pid) => (
                        <span
                          key={pid}
                          className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] capitalize"
                        >
                          {pid}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function LeadCard({ lead }: { lead: (typeof LEAD_OPPORTUNITIES)[0] }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono text-zinc-400">{lead.id}</span>
          <h3 className="mt-0.5 font-semibold leading-snug text-zinc-900">{lead.title}</h3>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
          {lead.budget}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-zinc-500">
        <span>
          <strong className="text-zinc-700">Platform:</strong> {lead.platform}
        </span>
        <span>
          <strong className="text-zinc-700">Buyer:</strong> {lead.buyerType}
        </span>
        <span>
          <strong className="text-zinc-700">Region:</strong> {lead.region}
        </span>
        <span>
          <strong className="text-zinc-700">Volume:</strong> {lead.posted}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {lead.tags.map((t) => (
          <span key={t} className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] text-zinc-600">
            {t}
          </span>
        ))}
      </div>

      <p className="mt-3 text-xs text-zinc-600">
        <strong>Fit:</strong> {lead.serviceFit.join(" · ")}
      </p>
      <p className="mt-2 rounded-lg bg-violet-50 px-3 py-2 text-xs text-violet-900">
        💡 {lead.outreachTip}
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={lead.platformUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
        >
          Find on {lead.platform} <ExternalLink className="h-3 w-3" />
        </a>
        <Link
          href="/dashboard/practice/workflows"
          className="text-xs text-blue-600 hover:underline"
        >
          Practice workflow →
        </Link>
      </div>
    </div>
  );
}

function BuyerCard({ buyer }: { buyer: BuyerType }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-semibold text-zinc-900">{buyer.label}</h3>
        <span
          className={cn(
            "rounded px-2 py-0.5 text-xs font-medium",
            DEMAND_LABELS[buyer.demand].className
          )}
        >
          {DEMAND_LABELS[buyer.demand].label} demand
        </span>
        <span className="text-xs text-zinc-500">{buyer.budget}</span>
      </div>
      <p className="mt-2 text-sm text-zinc-600">{buyer.description}</p>
      <p className="mt-2 text-sm">
        <strong className="text-zinc-800">Pain:</strong>{" "}
        <span className="text-zinc-600">{buyer.pain}</span>
      </p>
      <div className="mt-3 flex flex-wrap gap-4 text-xs">
        <div>
          <p className="font-medium text-zinc-700">Best services</p>
          <p className="mt-1 text-zinc-500">{buyer.bestServices.join(" · ")}</p>
        </div>
        <div>
          <p className="font-medium text-zinc-700">Find them on</p>
          <p className="mt-1 text-zinc-500">{buyer.whereToFind.join(" · ")}</p>
        </div>
      </div>
    </div>
  );
}
