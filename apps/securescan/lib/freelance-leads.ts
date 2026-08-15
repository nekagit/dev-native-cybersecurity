export type LeadPlatform = {
  id: string;
  name: string;
  region: string;
  type: "marketplace" | "network" | "community" | "direct";
  effort: "low" | "medium" | "high";
  typicalDeal: string;
  searchUrl: string;
  searchTerms: string[];
  notes: string;
};

export type BuyerType = {
  id: string;
  label: string;
  description: string;
  pain: string;
  bestServices: string[];
  whereToFind: string[];
  budget: string;
  demand: "very-high" | "high" | "medium";
};

export type FreelanceServiceType = {
  id: string;
  category: "project" | "retainer" | "saas" | "infra";
  name: string;
  demand: "very-high" | "high" | "medium";
  priceRange: string;
  platforms: string[];
};

export type LeadOpportunity = {
  id: string;
  title: string;
  platform: string;
  platformUrl: string;
  buyerType: string;
  region: string;
  budget: string;
  serviceFit: string[];
  posted: string;
  tags: string[];
  outreachTip: string;
};

export const LEAD_PLATFORMS: LeadPlatform[] = [
  {
    id: "upwork",
    name: "Upwork",
    region: "Global / EU",
    type: "marketplace",
    effort: "medium",
    typicalDeal: "€500–€3,000",
    searchUrl: "https://www.upwork.com/nx/search/jobs/?q=penetration%20test%20web%20application",
    searchTerms: ["penetration test", "OWASP", "security audit", "dependency scan", "DevSecOps"],
    notes: "High buyer intent. Filter: Fixed price, Payment verified.",
  },
  {
    id: "malt",
    name: "Malt.de",
    region: "Germany / DACH",
    type: "marketplace",
    effort: "medium",
    typicalDeal: "€800–€4,000",
    searchUrl: "https://www.malt.de/s?q=cybersecurity",
    searchTerms: ["IT-Sicherheit", "Penetrationstest", "Security Audit", "DevSecOps"],
    notes: "Best for NRW/Dortmund positioning. German profiles convert better.",
  },
  {
    id: "freelancermap",
    name: "Freelancermap.de",
    region: "Germany",
    type: "marketplace",
    effort: "medium",
    typicalDeal: "€600–€2,500",
    searchUrl: "https://www.freelancermap.de/projektboerse.html?search=security",
    searchTerms: ["Security", "Pentest", "AppSec", "ISO 27001"],
    notes: "Project board for German enterprises and agencies.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    region: "Global / DACH",
    type: "network",
    effort: "high",
    typicalDeal: "€1,000–€5,000",
    searchUrl: "https://www.linkedin.com/search/results/content/?keywords=security%20audit%20startup",
    searchTerms: ["CTO startup", "dev agency owner", "pre-launch security", "OWASP"],
    notes: "Cold DMs to CTOs/founders. Best close rate after warm-up.",
  },
  {
    id: "toptal",
    name: "Toptal",
    region: "Global",
    type: "marketplace",
    effort: "high",
    typicalDeal: "€3,000–€8,000",
    searchUrl: "https://www.toptal.com/developers/security",
    searchTerms: ["Application security", "Penetration testing"],
    notes: "Apply after 3+ portfolio case studies. Premium rates.",
  },
  {
    id: "fiverr",
    name: "Fiverr Pro",
    region: "Global",
    type: "marketplace",
    effort: "low",
    typicalDeal: "€200–€1,200",
    searchUrl: "https://www.fiverr.com/categories/programming-tech/security",
    searchTerms: ["security audit", "vulnerability assessment", "OWASP"],
    notes: "Volume play for dependency audits. Upsell to retainer.",
  },
  {
    id: "gunio",
    name: "Gun.io",
    region: "US / Remote",
    type: "marketplace",
    effort: "medium",
    typicalDeal: "€2,000–€6,000",
    searchUrl: "https://gun.io/",
    searchTerms: ["Security engineer", "AppSec consultant"],
    notes: "Dev-first clients. Remote-friendly.",
  },
  {
    id: "ihk",
    name: "IHK / Mittelstand",
    region: "NRW / Germany",
    type: "direct",
    effort: "medium",
    typicalDeal: "€1,500–€5,000",
    searchUrl: "https://www.ihk.de/nordwestfalen/",
    searchTerms: ["NIS2", "Digitale Souveränität", "IT-Sicherheit KMU"],
    notes: "SMB compliance (GDPR, NIS2 supply chain). Event networking.",
  },
  {
    id: "github",
    name: "GitHub / OSS",
    region: "Global",
    type: "community",
    effort: "medium",
    typicalDeal: "€400–€1,500",
    searchUrl: "https://github.com/topics/security-tools",
    searchTerms: ["dependency-audit", "security-checklist", "semgrep"],
    notes: "Publish tools → inbound consulting leads.",
  },
  {
    id: "reddit",
    name: "Reddit / Indie Hackers",
    region: "Global",
    type: "community",
    effort: "low",
    typicalDeal: "€500–€2,000",
    searchUrl: "https://www.reddit.com/r/startups/search/?q=security%20audit",
    searchTerms: ["launch security", "MVP audit", "SOC2 help"],
    notes: "Answer questions; offer free 30-min scan → paid audit.",
  },
  {
    id: "accelerators",
    name: "Startup Dortmund / TechFounders",
    region: "NRW",
    type: "network",
    effort: "medium",
    typicalDeal: "€1,000–€3,500",
    searchUrl: "https://www.startup-dortmund.de/",
    searchTerms: ["Portfolio startups", "Demo day", "Security office hours"],
    notes: "Warm intros via accelerator mentors.",
  },
  {
    id: "clutch",
    name: "Clutch.co",
    region: "Global / EU",
    type: "marketplace",
    effort: "low",
    typicalDeal: "€2,000–€8,000",
    searchUrl: "https://clutch.co/de/it-services/cybersecurity",
    searchTerms: ["List your agency", "Penetration testing firms"],
    notes: "Get listed as cybersecurity provider; buyers compare vendors.",
  },
];

export const BUYER_TYPES: BuyerType[] = [
  {
    id: "dev-agency",
    label: "Dev agency / Software house",
    description: "15–50 devs, client projects, no in-house AppSec",
    pain: "Client requires security sign-off before go-live",
    bestServices: ["1.3 Code review", "1.4 Pre-launch audit", "4.3 DevSecOps pipeline"],
    whereToFind: ["LinkedIn", "Malt", "Freelancermap", "NRW networking"],
    budget: "€800–€2,500",
    demand: "very-high",
  },
  {
    id: "pre-seed-startup",
    label: "Pre-seed / Seed startup",
    description: "4–15 people, MVP launching in weeks",
    pain: "Investor DD + no security review yet",
    bestServices: ["1.4 Pre-launch audit", "4.1 Dependency audit", "3.2 Auth audit"],
    whereToFind: ["LinkedIn", "Accelerators", "Reddit", "Upwork"],
    budget: "€900–€2,000",
    demand: "very-high",
  },
  {
    id: "saas-b2b",
    label: "B2B SaaS scale-up",
    description: "10–40 employees, enterprise trials",
    pain: "Security questionnaire from enterprise prospect",
    bestServices: ["3.1 Multi-tenant review", "1.1 Web app assessment", "2.1 Retainer"],
    whereToFind: ["LinkedIn", "Toptal", "Clutch"],
    budget: "€2,500–€5,000",
    demand: "high",
  },
  {
    id: "fintech",
    label: "Fintech / Payment startup",
    description: "API-first, PCI-adjacent flows",
    pain: "API security attestation for investors/partners",
    bestServices: ["1.2 API security", "3.3 Webhook security", "1.3 Code review"],
    whereToFind: ["Upwork", "LinkedIn", "Malt"],
    budget: "€1,200–€3,500",
    demand: "high",
  },
  {
    id: "ecommerce-smb",
    label: "E-commerce SMB",
    description: "WooCommerce/Shopify, hosting alerts",
    pain: "Hosting provider flagged vulnerabilities",
    bestServices: ["4.1 Dependency audit", "1.1 Web assessment"],
    whereToFind: ["Upwork", "Fiverr", "Local IHK"],
    budget: "€500–€1,200",
    demand: "very-high",
  },
  {
    id: "mittelstand",
    label: "Mittelstand / Manufacturing",
    description: "50–200 employees, ISO prep",
    pain: "ISO 27001 / NIS2 supply chain requirements",
    bestServices: ["1.6 Limited pentest", "2.4 IR readiness", "4.4 SBOM"],
    whereToFind: ["IHK", "Freelancermap", "LinkedIn"],
    budget: "€3,500–€7,000",
    demand: "medium",
  },
  {
    id: "healthtech",
    label: "HealthTech / GDPR-sensitive",
    description: "Processes health metadata",
    pain: "GDPR Art. 33 breach notification gaps",
    bestServices: ["2.4 IR readiness", "1.1 Web assessment", "2.3 Training"],
    whereToFind: ["LinkedIn", "Malt", "Clutch"],
    budget: "€1,800–€4,000",
    demand: "high",
  },
  {
    id: "devops-heavy",
    label: "DevOps-heavy team",
    description: "Docker/K8s in production, no scanning",
    pain: "Containers run as root, no CI security",
    bestServices: ["4.2 Docker hardening", "4.3 DevSecOps", "4.1 Dependency audit"],
    whereToFind: ["Upwork", "GitHub", "Reddit r/devops"],
    budget: "€1,000–€2,800",
    demand: "high",
  },
  {
    id: "automotive-supply",
    label: "Automotive supplier",
    description: "OEM questionnaires, compliance",
    pain: "SBOM required by automotive OEM",
    bestServices: ["4.4 SBOM", "4.1 Dependency audit", "2.2 SDLC advisory"],
    whereToFind: ["Freelancermap", "LinkedIn", "IHK"],
    budget: "€950–€3,000",
    demand: "medium",
  },
  {
    id: "mobile-startup",
    label: "Mobile app startup",
    description: "React Native / Flutter, app store",
    pain: "App Store data collection review",
    bestServices: ["1.5 Mobile review", "3.2 Auth audit"],
    whereToFind: ["Upwork", "LinkedIn"],
    budget: "€1,200–€2,500",
    demand: "medium",
  },
];

export const FREELANCE_SERVICE_TYPES: FreelanceServiceType[] = [
  { id: "1.1", category: "project", name: "Web Application Security Assessment", demand: "very-high", priceRange: "€1,800–€4,500", platforms: ["upwork", "malt", "linkedin"] },
  { id: "1.2", category: "project", name: "API Security Review", demand: "very-high", priceRange: "€1,200–€3,000", platforms: ["upwork", "linkedin"] },
  { id: "1.3", category: "project", name: "Secure Code Review (Sprint)", demand: "very-high", priceRange: "€1,000–€2,200", platforms: ["malt", "freelancermap", "linkedin"] },
  { id: "1.4", category: "project", name: "Pre-Launch Security Audit (MVP)", demand: "very-high", priceRange: "€900–€1,800", platforms: ["upwork", "linkedin", "reddit"] },
  { id: "1.5", category: "project", name: "Mobile App Security Review", demand: "high", priceRange: "€1,200–€2,500", platforms: ["upwork", "malt"] },
  { id: "1.6", category: "project", name: "Limited-Scope Penetration Test", demand: "high", priceRange: "€3,500–€7,000", platforms: ["freelancermap", "toptal", "clutch"] },
  { id: "2.1", category: "retainer", name: "Monthly Security Retainer", demand: "high", priceRange: "€1,800–€3,500/mo", platforms: ["linkedin", "malt"] },
  { id: "2.2", category: "retainer", name: "Secure SDLC Advisory", demand: "high", priceRange: "€3,000–€5,500", platforms: ["linkedin", "clutch"] },
  { id: "2.3", category: "retainer", name: "Security Awareness Training", demand: "very-high", priceRange: "€750–€1,100", platforms: ["ihk", "linkedin"] },
  { id: "2.4", category: "retainer", name: "Incident Response Readiness", demand: "high", priceRange: "€1,800–€3,000", platforms: ["malt", "linkedin"] },
  { id: "3.1", category: "saas", name: "SaaS Multi-Tenant Security Review", demand: "high", priceRange: "€2,500–€4,500", platforms: ["linkedin", "toptal"] },
  { id: "3.2", category: "saas", name: "Auth & Session Security Audit", demand: "very-high", priceRange: "€1,200–€2,200", platforms: ["upwork", "reddit"] },
  { id: "3.3", category: "saas", name: "Webhook & Integration Security", demand: "high", priceRange: "€900–€1,800", platforms: ["upwork", "linkedin"] },
  { id: "4.1", category: "infra", name: "Dependency / Vulnerability Audit", demand: "very-high", priceRange: "€500–€1,000", platforms: ["upwork", "fiverr", "malt"] },
  { id: "4.2", category: "infra", name: "Docker & Container Hardening", demand: "high", priceRange: "€1,000–€1,800", platforms: ["upwork", "reddit"] },
  { id: "4.3", category: "infra", name: "DevSecOps Pipeline Setup", demand: "very-high", priceRange: "€2,000–€3,500", platforms: ["malt", "freelancermap", "github"] },
  { id: "4.4", category: "infra", name: "SBOM Generation & Review", demand: "high", priceRange: "€700–€1,400", platforms: ["freelancermap", "ihk"] },
  { id: "4.5", category: "infra", name: "OWASP Top 10 Remediation Sprint", demand: "high", priceRange: "€1,800–€3,500", platforms: ["linkedin", "malt"] },
];

/** Representative live-style opportunities — search these platforms today */
export const LEAD_OPPORTUNITIES: LeadOpportunity[] = [
  {
    id: "L-001",
    title: "OWASP security review before product launch",
    platform: "Upwork",
    platformUrl: "https://www.upwork.com/nx/search/jobs/?q=OWASP%20security%20review",
    buyerType: "Pre-seed startup",
    region: "EU Remote",
    budget: "€1,200–€2,000",
    serviceFit: ["1.4 Pre-launch audit", "1.1 Web assessment"],
    posted: "Typical weekly volume",
    tags: ["OWASP", "MVP", "fixed-price"],
    outreachTip: "Lead with 48h turnaround + sample report from portfolio.",
  },
  {
    id: "L-002",
    title: "npm dependency audit for Node.js SaaS",
    platform: "Upwork",
    platformUrl: "https://www.upwork.com/nx/search/jobs/?q=npm%20dependency%20audit",
    buyerType: "E-commerce SMB",
    region: "Global",
    budget: "€500–€900",
    serviceFit: ["4.1 Dependency audit"],
    posted: "High volume",
    tags: ["npm", "CVE", "quick-win"],
    outreachTip: "Easiest close — offer €650 fixed, 1-day delivery (MOCK-4.1).",
  },
  {
    id: "L-003",
    title: "Penetrationstest Webanwendung",
    platform: "Malt.de",
    platformUrl: "https://www.malt.de/s?q=Penetrationstest",
    buyerType: "Mittelstand",
    region: "Germany",
    budget: "€2,500–€5,000",
    serviceFit: ["1.1 Web assessment", "1.6 Limited pentest"],
    posted: "Regular DE postings",
    tags: ["German", "B2B", "compliance"],
    outreachTip: "Profile in German; cite OWASP + ISO evidence format.",
  },
  {
    id: "L-004",
    title: "DevSecOps CI/CD security integration",
    platform: "Freelancermap",
    platformUrl: "https://www.freelancermap.de/projektboerse.html?search=DevSecOps",
    buyerType: "Dev agency",
    region: "NRW / Remote",
    budget: "€2,000–€3,500",
    serviceFit: ["4.3 DevSecOps pipeline"],
    posted: "Agency projects",
    tags: ["GitHub Actions", "Semgrep", "Trivy"],
    outreachTip: "Show PR sample adding security.yml to a public repo.",
  },
  {
    id: "L-005",
    title: "API security assessment fintech",
    platform: "LinkedIn",
    platformUrl: "https://www.linkedin.com/search/results/content/?keywords=fintech%20API%20security",
    buyerType: "Fintech",
    region: "Berlin / Remote",
    budget: "€1,800–€3,000",
    serviceFit: ["1.2 API security", "3.3 Webhook security"],
    posted: "Founder posts",
    tags: ["API", "BOLA", "JWT"],
    outreachTip: "DM CTOs after they post about funding or PCI topics.",
  },
  {
    id: "L-006",
    title: "Docker security hardening consultant",
    platform: "Upwork",
    platformUrl: "https://www.upwork.com/nx/search/jobs/?q=docker%20security%20hardening",
    buyerType: "DevOps-heavy team",
    region: "Remote",
    budget: "€1,000–€1,800",
    serviceFit: ["4.2 Docker hardening"],
    posted: "Steady demand",
    tags: ["Docker", "Trivy", "CIS"],
    outreachTip: "Include Hadolint + Trivy sample output in proposal.",
  },
  {
    id: "L-007",
    title: "Security questionnaire help for enterprise deal",
    platform: "LinkedIn",
    platformUrl: "https://www.linkedin.com/search/results/content/?keywords=security%20questionnaire%20SaaS",
    buyerType: "B2B SaaS",
    region: "DACH",
    budget: "€2,500–€4,500",
    serviceFit: ["3.1 Multi-tenant", "1.1 Web assessment"],
    posted: "When enterprise trials start",
    tags: ["questionnaire", "SOC2-adjacent"],
    outreachTip: "Offer questionnaire fill + 5-page security memo.",
  },
  {
    id: "L-008",
    title: "WordPress / WooCommerce vulnerability fix",
    platform: "Fiverr",
    platformUrl: "https://www.fiverr.com/search/gigs?query=wordpress%20security%20audit",
    buyerType: "E-commerce SMB",
    region: "Global",
    budget: "€200–€800",
    serviceFit: ["4.1 Dependency audit"],
    posted: "Volume marketplace",
    tags: ["WordPress", "plugins", "entry"],
    outreachTip: "Upsell to monthly retainer after first audit.",
  },
  {
    id: "L-009",
    title: "ISO 27001 gap assessment support",
    platform: "Freelancermap",
    platformUrl: "https://www.freelancermap.de/projektboerse.html?search=ISO%2027001",
    buyerType: "Mittelstand",
    region: "Germany",
    budget: "€3,500–€7,000",
    serviceFit: ["1.6 Limited pentest", "2.4 IR readiness"],
    posted: "Compliance-driven",
    tags: ["ISO", "audit prep"],
    outreachTip: "Partner with ISO consultant; you handle technical evidence.",
  },
  {
    id: "L-010",
    title: "Need security audit before launch — indie hacker",
    platform: "Reddit",
    platformUrl: "https://www.reddit.com/r/SideProject/search/?q=security%20audit",
    buyerType: "Pre-seed startup",
    region: "Global",
    budget: "€500–€1,500",
    serviceFit: ["1.4 Pre-launch audit"],
    posted: "Weekly threads",
    tags: ["indie", "MVP", "community"],
    outreachTip: "Free 30-min review → €1,100 fixed full audit.",
  },
  {
    id: "L-011",
    title: "SBOM CycloneDX for automotive supplier",
    platform: "Freelancermap",
    platformUrl: "https://www.freelancermap.de/projektboerse.html?search=SBOM",
    buyerType: "Automotive supplier",
    region: "Stuttgart / Remote",
    budget: "€950–€1,400",
    serviceFit: ["4.4 SBOM"],
    posted: "OEM-driven demand",
    tags: ["CycloneDX", "CRA", "supply chain"],
    outreachTip: "Demo syft + trivy sbom workflow in proposal.",
  },
  {
    id: "L-012",
    title: "Mobile app MASVS security review",
    platform: "Upwork",
    platformUrl: "https://www.upwork.com/nx/search/jobs/?q=mobile%20app%20security%20MASVS",
    buyerType: "Mobile startup",
    region: "Remote",
    budget: "€1,200–€2,000",
    serviceFit: ["1.5 Mobile review"],
    posted: "Moderate volume",
    tags: ["MASVS", "React Native"],
    outreachTip: "Reference OWASP MASVS checklist deliverable.",
  },
];

export const DEMAND_LABELS = {
  "very-high": { label: "Very high", className: "bg-red-100 text-red-800" },
  high: { label: "High", className: "bg-orange-100 text-orange-800" },
  medium: { label: "Medium", className: "bg-yellow-100 text-yellow-800" },
};

export const PLATFORM_TYPE_LABELS = {
  marketplace: "Marketplace",
  network: "Network",
  community: "Community",
  direct: "Direct / Events",
};
