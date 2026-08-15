export type AppNavItem = {
  href: string;
  label: string;
  description?: string;
  exact?: boolean;
  external?: boolean;
};

export type AppNavSubcategory = {
  id: string;
  label: string;
  items: AppNavItem[];
};

export type AppNavCategory = {
  id: string;
  label: string;
  dot: string;
  subcategories: AppNavSubcategory[];
};

export const APP_NAVIGATION: AppNavCategory[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    dot: "bg-violet-500",
    subcategories: [
      {
        id: "overview",
        label: "Overview",
        items: [
          {
            href: "/dashboard",
            label: "Home",
            description: "KPIs, credits, quick actions",
            exact: true,
          },
          {
            href: "/dashboard/leads",
            label: "Freelance leads",
            description: "Internet platforms & buyer opportunities",
          },
          {
            href: "/dashboard/analytics",
            label: "Analytics",
            description: "Scan trends and severity distribution",
          },
          {
            href: "/dashboard/certifications",
            label: "Certifications",
            description: "Google Cyber + Network+ study plans",
          },
        ],
      },
    ],
  },
  {
    id: "scanning",
    label: "Scanning",
    dot: "bg-blue-500",
    subcategories: [
      {
        id: "targets",
        label: "Targets & runs",
        items: [
          {
            href: "/dashboard/projects",
            label: "Projects",
            description: "URLs and apps to scan",
          },
          {
            href: "/dashboard/scans",
            label: "All scans",
            description: "Complete scan history",
          },
          {
            href: "/dashboard/scans/queue",
            label: "Scan queue",
            description: "Queued and in-progress scans",
          },
        ],
      },
    ],
  },
  {
    id: "findings",
    label: "Findings",
    dot: "bg-red-500",
    subcategories: [
      {
        id: "vulns",
        label: "Vulnerabilities",
        items: [
          {
            href: "/dashboard/vulns",
            label: "All findings",
            description: "Every vulnerability across scans",
          },
          {
            href: "/dashboard/findings/severity",
            label: "By severity",
            description: "Grouped Critical → Low",
          },
          {
            href: "/dashboard/findings/critical",
            label: "Critical & high",
            description: "Priority remediation list",
          },
        ],
      },
    ],
  },
  {
    id: "compliance",
    label: "Compliance",
    dot: "bg-slate-500",
    subcategories: [
      {
        id: "governance",
        label: "Governance",
        items: [
          {
            href: "/dashboard/audit",
            label: "Audit log",
            description: "Immutable action history",
          },
          {
            href: "/dashboard/reports",
            label: "Reports & export",
            description: "PDF reports and deliverables",
          },
        ],
      },
    ],
  },
  {
    id: "practice",
    label: "Practice & sales",
    dot: "bg-pink-500",
    subcategories: [
      {
        id: "clients",
        label: "Mock engagements",
        items: [
          {
            href: "/dashboard/practice",
            label: "Practice clients",
            description: "Pre-seeded mock customer orgs",
          },
          {
            href: "/dashboard/practice/workflows",
            label: "Practice workflows",
            description: "MOCK-4.1, MOCK-1.1 runbooks",
          },
        ],
      },
    ],
  },
  {
    id: "organization",
    label: "Organization",
    dot: "bg-zinc-500",
    subcategories: [
      {
        id: "account",
        label: "Account",
        items: [
          {
            href: "/dashboard/settings",
            label: "General settings",
            description: "Profile and preferences",
          },
          {
            href: "/dashboard/billing",
            label: "Billing & credits",
            description: "Plan, usage, Stripe",
          },
          {
            href: "/dashboard/integrations",
            label: "Integrations",
            description: "Stripe webhooks, API keys",
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    dot: "bg-emerald-500",
    subcategories: [
      {
        id: "guides",
        label: "Guides",
        items: [
          {
            href: "/dashboard/resources/quickstart",
            label: "Quick start",
            description: "First scan in 10 minutes",
          },
          {
            href: "/dashboard/docs/PROJECT.md",
            label: "Project index",
            description: "Full startup playbook",
          },
          {
            href: "http://localhost:3000",
            label: "Learning platform",
            description: "Docusaurus course",
            external: true,
          },
        ],
      },
    ],
  },
];

export function countAppNavItems(): number {
  return APP_NAVIGATION.reduce(
    (sum, cat) =>
      sum + cat.subcategories.reduce((s, sub) => s + sub.items.length, 0),
    0
  );
}

export function getActiveAppHref(pathname: string): string | null {
  let best: string | null = null;
  for (const cat of APP_NAVIGATION) {
    for (const sub of cat.subcategories) {
      for (const item of sub.items) {
        if (item.external) continue;
        const matches = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        if (matches && (!best || item.href.length > best.length)) {
          best = item.href;
        }
      }
    }
  }
  return best;
}

export function findActiveAppNav(pathname: string) {
  const activeHref = getActiveAppHref(pathname);
  if (!activeHref) return null;
  for (const cat of APP_NAVIGATION) {
    for (const sub of cat.subcategories) {
      for (const item of sub.items) {
        if (item.href === activeHref) {
          return { categoryId: cat.id, subcategoryId: sub.id };
        }
      }
    }
  }
  return null;
}
