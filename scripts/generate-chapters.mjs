#!/usr/bin/env node
/**
 * Generates enriched Docusaurus chapters from cybersec-startup canonical docs.
 * Run: npm run generate:chapters
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const DOCS = path.join(ROOT, "apps/learn/docs");
const SOURCE = path.join(ROOT, "cybersec-startup");

function readSource(filename) {
  const p = path.join(SOURCE, filename);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
}

function chapter({
  id,
  title,
  source,
  objectives,
  concept,
  tryIt,
  build,
  checkpoint,
  next,
  completed = false,
}) {
  const fm = `---
title: "${title.replace(/"/g, '\\"')}"
sidebar_position: ${id.split("/").pop()?.replace(/\D/g, "") || 1}
source: ${source}
completed: ${completed}
---

# ${title}

## Learning objectives

${objectives.map((o) => `- ${o}`).join("\n")}

## Source reference

Canonical: [\`${source}\`](../../../../cybersec-startup/${source.split("#")[0]})

## Concept

${concept}

## Try it yourself

${tryIt}

${build ? `## Build in SecureScan\n\n${build}\n` : ""}

## Checkpoint

${checkpoint}

${next ? `\n---\n\n**Next:** [${next.title}](${next.path})\n` : ""}
`;
  return fm;
}

function writeChapter(relPath, content) {
  const full = path.join(DOCS, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function extractSection(md, heading) {
  const regex = new RegExp(
    `(### ${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?)(?=\\n### |\\n## |$)`,
    "i"
  );
  const m = md.match(regex);
  return m ? m[1].trim() : "";
}

// Clear default Docusaurus starter content
for (const dir of ["intro", "tutorial-basics", "tutorial-extras"]) {
  const p = path.join(DOCS, dir);
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}
const blogDir = path.join(ROOT, "apps/learn/blog");
if (fs.existsSync(blogDir)) fs.rmSync(blogDir, { recursive: true, force: true });

const stepGuide = readSource("STEP_BY_STEP_GUIDE.md");
const businessPlan = readSource("BUSINESS_PLAN.md");
const servicesCatalog = readSource("SERVICES_CATALOG.md");
const productsCatalog = readSource("PRODUCTS_CATALOG.md");
const learningRoadmap = readSource("LEARNING_ROADMAP.md");
const certifications = readSource("CERTIFICATIONS.md");
const toolsStack = readSource("TOOLS_AND_STACK.md");
const gtm = readSource("GTM_STRATEGY.md");
const nenad = readSource("Nenad.md");
const ugur = readSource("Ugur.md");

// --- Section A: Intro ---
const introChapters = [
  {
    id: "intro/welcome",
    title: "Welcome: Learning Path Overview",
    source: "PROJECT.md",
    objectives: [
      "Understand the monorepo layout (learn + securescan + cybersec-startup)",
      "Know the Read → Practice → Build → Verify workflow",
      "Set expectations for ~95 chapters",
    ],
    concept: `This course teaches you to run a cybersecurity consultancy **and** build **SecureScan**, an automated web security SaaS.

You will work through business playbooks (consulting, GTM, services) while implementing the product chapter by chapter with test-driven development.`,
    tryIt: `1. Clone/open the repo at \`~/Documents/cybersecurity\`
2. Run \`npm install\` from the root
3. Run \`npm run learn\` — you should see this site at http://localhost:3000`,
    checkpoint: "You can start the Docusaurus site and navigate the sidebar.",
    next: { title: "How This Course Works", path: "./how-this-course-works" },
  },
  {
    id: "intro/how-this-course-works",
    title: "Read → Practice → Build → Verify",
    source: "PROJECT.md#learning-workflow",
    objectives: [
      "Follow the four-step loop per chapter",
      "Know when to open cybersec-startup canonical files",
      "Track progress via frontmatter completed flag",
    ],
    concept: `| Step | What you do |
|------|-------------|
| **Read** | This chapter + canonical source in cybersec-startup/ |
| **Practice** | Terminal labs, outreach, security tools |
| **Build** | SecureScan feature with TDD (Section J chapters) |
| **Verify** | Checkpoint quiz + tests passing |`,
    tryIt: "Open `cybersec-startup/STEP_BY_STEP_GUIDE.md` side-by-side with this page.",
    checkpoint: "You can explain the four-step loop to a co-founder.",
    next: { title: "Day 0: Your First 2 Hours", path: "./day-0-two-hours" },
  },
  {
    id: "intro/day-0-two-hours",
    title: "Day 0: Your First 2 Hours",
    source: "STEP_BY_STEP_GUIDE.md#1",
    objectives: ["Pick 2 services to pitch", "Install Semgrep", "Send 10 LinkedIn messages"],
    concept: stepGuide.split("## 1. Today")[1]?.split("## 2.")[0] || "See STEP_BY_STEP_GUIDE.md Section 1.",
    tryIt: `Hour 1: Read SERVICES_CATALOG quick reference, pick 2 services, create Notion pipeline.
Hour 2: Update LinkedIn headline, send 10 DMs, log in pipeline.`,
    checkpoint: "10 outreach messages sent; 2 services chosen with EUR prices.",
    next: { title: "Week 1 Foundation", path: "./week-1-foundation" },
  },
  {
    id: "intro/week-1-foundation",
    title: "Week 1 Foundation Checklist",
    source: "STEP_BY_STEP_GUIDE.md#2",
    objectives: ["Complete GTM Days 1-7 setup", "Finish Learning Roadmap Week 1"],
    concept: stepGuide.split("## 2. This Week")[1]?.split("## 3.")[0] || "",
    tryIt: "Work through every checkbox in Section 2 of STEP_BY_STEP_GUIDE.md.",
    checkpoint: "LinkedIn optimized, portfolio repo created, Cal.com live.",
    next: { title: "First Sale Checklist", path: "./first-sale-checklist" },
  },
  {
    id: "intro/first-sale-checklist",
    title: "First Sale Checklist",
    source: "STEP_BY_STEP_GUIDE.md#3",
    objectives: ["Close first paying client with SOW and 50% upfront"],
    concept: stepGuide.split("## 3. First Sale")[1]?.split("## 4.")[0] || "",
    tryIt: "Print the 13-item checklist and track your first deal.",
    checkpoint: "You have a signed SOW template ready before any paid work.",
    next: { title: "Weekly Operating Rhythm", path: "./weekly-rhythm" },
  },
  {
    id: "intro/weekly-rhythm",
    title: "Weekly Operating Rhythm",
    source: "STEP_BY_STEP_GUIDE.md#4",
    objectives: ["Run Mon learning → Fri retro schedule", "Hold weekly retro with co-founder"],
    concept: stepGuide.split("## 4. Weekly")[1]?.split("## 5.")[0] || "",
    tryIt: "Block calendar: Mon learn, Tue practice, Wed outreach, Thu delivery, Fri retro.",
    checkpoint: "You completed one full weekly cycle.",
    next: { title: "Decision Tree & Red Flags", path: "./decision-tree-and-red-flags" },
  },
  {
    id: "intro/decision-tree-and-red-flags",
    title: "Service Decision Tree & Red Flags",
    source: "STEP_BY_STEP_GUIDE.md#5-6",
    objectives: ["Match client situation to service", "Avoid scope creep and over-promising"],
    concept: `${stepGuide.split("## 5. Decision")[1]?.split("## 7.")[0] || ""}`,
    tryIt: "For 3 fictional prospects, pick the right service and EUR quote using the quick pitch guide.",
    checkpoint: "You can say no to a full pentest for €500 without guilt.",
    next: { title: "Executive Summary", path: "../business/executive-summary" },
  },
];

introChapters.forEach((c) => writeChapter(`${c.id}.md`, chapter(c)));

// --- Section B: Business ---
const businessSections = [
  ["business/executive-summary", "Executive Summary + Mission", "Executive Summary"],
  ["business/business-model", "Business Model: Services vs Products", "Business Model"],
  ["business/ideal-customers", "Ideal Customer Profiles", "Target Clients"],
  ["business/immediate-services", "Immediate Services (Pre-Cert)", "Services We Can Sell Immediately"],
  ["business/hourly-pricing", "Hourly Pricing Tiers", "Hourly Rates"],
  ["business/project-pricing", "Project Pricing Principles", "Project Pricing Principles"],
  ["business/retainer-model", "Retainer Model", "Retainer Model"],
  ["business/gtm-channels", "GTM Channels Overview", "Go-To-Market Channels"],
  ["business/revenue-targets", "Revenue Targets Month 1 → Year 1", "Revenue Targets"],
  ["business/team-responsibilities", "Team Responsibilities", "Team Responsibilities"],
  ["business/legal-and-costs", "Operating Costs + Legal", "Operating Costs"],
  ["business/risks-and-advantage", "Competitive Advantage + Risks", "Competitive Advantage"],
];

businessSections.forEach(([id, title, heading], i) => {
  const section = businessPlan.split(`## ${heading}`)[1]?.split("\n## ")[0] || "";
  writeChapter(
    `${id}.md`,
    chapter({
      id,
      title,
      source: `BUSINESS_PLAN.md#${heading.toLowerCase().replace(/\s+/g, "-")}`,
      objectives: [`Understand ${title.toLowerCase()}`, "Apply to SecureScan pricing where relevant"],
      concept: section.trim() || `See BUSINESS_PLAN.md — ${heading}.`,
      tryIt: `Summarize this section in 5 bullets. Discuss with co-founder.`,
      checkpoint: `You can explain ${title} without reading notes.`,
      next:
        i < businessSections.length - 1
          ? { title: businessSections[i + 1][1], path: `../${businessSections[i + 1][0].split("/")[1]}/${businessSections[i + 1][0].split("/")[2]}` }
          : { title: "How to Use the Services Catalog", path: "../services/how-to-use" },
    })
  );
});

// --- Section C: Services ---
const serviceDefs = [
  ["1.1 Web Application Security Assessment", "web-app-security-assessment"],
  ["1.2 API Security Review", "api-security-review"],
  ["1.3 Secure Code Review (Sprint)", "secure-code-review"],
  ["1.4 Pre-Launch Security Audit (Startup MVP)", "pre-launch-audit"],
  ["1.5 Mobile App Security Review (Basic)", "mobile-app-review"],
  ["1.6 Limited-Scope Penetration Test", "limited-pentest"],
  ["2.1 Monthly Security Retainer", "monthly-retainer"],
  ["2.2 Secure SDLC Advisory", "secure-sdlc-advisory"],
  ["2.3 Security Awareness Training for Dev Teams", "security-training"],
  ["2.4 Incident Response Readiness", "incident-response"],
  ["2.5 Security Champion Program Setup", "security-champion"],
  ["3.1 SaaS Multi-Tenant Security Review", "multi-tenant-review"],
  ["3.2 Authentication & Session Security Audit", "auth-session-audit"],
  ["3.3 Webhook & Integration Security Review", "webhook-integration"],
  ["4.1 Dependency / Vulnerability Audit", "dependency-audit"],
  ["4.2 Docker & Container Security Hardening", "docker-hardening"],
  ["4.3 DevSecOps Pipeline Setup", "devsecops-pipeline"],
  ["4.4 SBOM Generation & Review", "sbom-generation"],
  ["4.5 OWASP Top 10 Remediation Sprint", "owasp-remediation"],
];

writeChapter(
  "services/how-to-use.md",
  chapter({
    id: "services/how-to-use",
    title: "How to Use the Services Catalog",
    source: "SERVICES_CATALOG.md",
    objectives: ["Navigate 4 service categories", "Quote EUR prices confidently"],
    concept: servicesCatalog.split("## Category 1")[0],
    tryIt: "Role-play: a startup CTO asks for help before launch — which service?",
    checkpoint: "You know the 4 categories and when to use each.",
    next: { title: "Web Application Security Assessment", path: "./web-app-security-assessment" },
  })
);

serviceDefs.forEach(([heading, slug], i) => {
  const body = extractSection(servicesCatalog, heading) || `See SERVICES_CATALOG — ${heading}`;
  writeChapter(
    `services/${slug}.md`,
    chapter({
      id: `services/${slug}`,
      title: heading.replace(/^\d+\.\d+ /, ""),
      source: `SERVICES_CATALOG.md#${heading}`,
      objectives: [
        `Describe ${heading} in one sentence`,
        "Know who buys it and EUR price range",
        "Know Nenad vs Ugur lead split",
      ],
      concept: body,
      tryIt: `Draft a 3-sentence pitch for ${slug.replace(/-/g, " ")}.`,
      build: slug === "web-app-security-assessment" ? "SecureScan scanner engine implements automated portions of this service (Section J)." : undefined,
      checkpoint: `You can quote price range and delivery time for this service.`,
      next:
        i < serviceDefs.length - 1
          ? {
              title: serviceDefs[i + 1][0].replace(/^\d+\.\d+ /, ""),
              path: `./${serviceDefs[i + 1][1]}`,
            }
          : { title: "Quick Reference", path: "./quick-reference" },
    })
  );
});

writeChapter(
  "services/quick-reference.md",
  chapter({
    id: "services/quick-reference",
    title: "Quick Reference: Service → Lead → Price",
    source: "SERVICES_CATALOG.md#quick-reference",
    objectives: ["Use the quick reference table in sales calls"],
    concept: servicesCatalog.split("## Quick Reference")[1]?.split("## Related")[0] || "",
    tryIt: "Memorize top 5 services you will pitch in Week 1-2.",
    checkpoint: "You can quote 5 services from memory.",
    next: { title: "Mapping Services to SecureScan", path: "./securescan-mapping" },
  })
);

writeChapter(
  "services/securescan-mapping.md",
  chapter({
    id: "services/securescan-mapping",
    title: "Mapping Services to SecureScan Features",
    source: "SERVICES_CATALOG.md",
    objectives: ["Connect consulting services to SaaS product features"],
    concept: `| Service | SecureScan feature |
|---------|-------------------|
| Web app assessment | Automated scan engine |
| Dependency audit | Future: dep scan module |
| Pre-launch audit | Onboarding + first scan flow |
| Report template | PDF export |`,
    tryIt: "List 3 ways SecureScan could replace manual work from service 1.1.",
    build: "Continue to Section J — Build SecureScan.",
    checkpoint: "You see the product as scalable delivery of consulting IP.",
    next: { title: "Product Strategy Overview", path: "../products/product-strategy" },
  })
);

// --- Section D: Products ---
const productDefs = [
  ["1. Vulnerability Assessment Report Template", "report-template"],
  ["2. Secure SDLC Checklist", "sdlc-checklist"],
  ["3. Docker Hardening Playbook", "docker-playbook"],
  ["4. CI/CD Security Gates Playbook", "cicd-playbook"],
  ["5. OWASP Top 10 Developer Guide", "owasp-guide"],
  ["6. \"Security for Startups\" Ebook", "startup-ebook"],
  ["7. API Security Checklist", "api-checklist"],
  ["8. Dependency Audit SOP + Client Questionnaire", "dependency-sop"],
  ["9. Incident Response Runbook Template", "ir-runbook"],
  ["10. Security RFP Response Template for Agencies", "rfp-template"],
  ["11. Dev Team Security Starter Pack (Bundle)", "starter-pack"],
];

writeChapter(
  "products/product-strategy.md",
  chapter({
    id: "products/product-strategy",
    title: "Product Strategy Overview",
    source: "PRODUCTS_CATALOG.md",
    objectives: ["Understand passive income via Gumroad", "Know creation schedule"],
    concept: productsCatalog.split("## Product List")[0],
    tryIt: "Create Gumroad account (free).",
    checkpoint: "You understand products vs services revenue split.",
    next: { title: "Vulnerability Report Template", path: "./report-template" },
  })
);

productDefs.forEach(([heading, slug], i) => {
  const body = extractSection(productsCatalog, heading) || "";
  writeChapter(
    `products/${slug}.md`,
    chapter({
      id: `products/${slug}`,
      title: heading.replace(/^\d+\. /, "").replace(/"/g, ""),
      source: `PRODUCTS_CATALOG.md#${slug}`,
      objectives: ["Know format, price, creation time", "Know owner (Nenad/Ugur)"],
      concept: body,
      tryIt: `Outline this product in bullet form — what files would you ship?`,
      checkpoint: `You know EUR price and time to create.`,
      next:
        i < productDefs.length - 1
          ? { title: productDefs[i + 1][0].replace(/^\d+\. /, ""), path: `./${productDefs[i + 1][1]}` }
          : { title: "Lead Magnets + Gumroad", path: "./lead-magnets" },
    })
  );
});

writeChapter(
  "products/lead-magnets.md",
  chapter({
    id: "products/lead-magnets",
    title: "Free Lead Magnets + Gumroad Setup",
    source: "PRODUCTS_CATALOG.md#platform-setup",
    objectives: ["Publish free lead magnets", "Configure Gumroad"],
    concept: productsCatalog.split("## Platform Setup")[1]?.split("## Related")[0] || "",
    tryIt: "Complete Platform Setup Checklist in PRODUCTS_CATALOG.md.",
    checkpoint: "Gumroad account ready; one free product listed.",
    next: { title: "Income-First Philosophy", path: "../learning-roadmap/philosophy" },
  })
);

writeChapter(
  "products/creation-schedule.md",
  chapter({
    id: "products/creation-schedule",
    title: "Creation Schedule + Revenue Projections",
    source: "PRODUCTS_CATALOG.md",
    objectives: ["Follow week-by-week product creation plan"],
    concept: `${productsCatalog.split("## Creation Schedule")[1]?.split("## Platform")[0] || ""}\n${productsCatalog.split("## Revenue Projections")[1]?.split("## Platform")[0] || ""}`,
    tryIt: "Add product deadlines to your calendar for Weeks 5-10.",
    checkpoint: "You have a product release calendar.",
    next: { title: "Income-First Philosophy", path: "../learning-roadmap/philosophy" },
  })
);

// --- Section E: Learning Roadmap ---
writeChapter(
  "learning-roadmap/philosophy.md",
  chapter({
    id: "learning-roadmap/philosophy",
    title: "Income-First Philosophy + Phase Overview",
    source: "LEARNING_ROADMAP.md",
    objectives: ["Never wait for certs to earn", "Understand 3 phases over 12 weeks"],
    concept: learningRoadmap.split("## Week 1")[0],
    tryIt: "Block 10-15 hrs/week on calendar for learn + sell.",
    checkpoint: "You can explain income-first vs cert-first.",
    next: { title: "Week 1", path: "./week-01" },
  })
);

for (let w = 1; w <= 12; w++) {
  const weekStr = w.toString().padStart(2, "0");
  const section = learningRoadmap.split(`## Week ${w}:`)[1]?.split(/## Week \d+:|## Post-week/)[0] || "";
  writeChapter(
    `learning-roadmap/week-${weekStr}.md`,
    chapter({
      id: `learning-roadmap/week-${weekStr}`,
      title: `Week ${w}`,
      source: `LEARNING_ROADMAP.md#week-${w}`,
      objectives: [`Complete Week ${w} learn + practice + sell`],
      concept: section.trim(),
      tryIt: "Execute every row in the Learn/Practice/Sell table this week.",
      build: w <= 4 ? "If building SecureScan in parallel, match apps/learn/docs/securescan/ week chapters." : undefined,
      checkpoint: `Week ${w} sell goal attempted (even if no sale yet).`,
      next: w < 12 ? { title: `Week ${w + 1}`, path: `./week-${(w + 1).toString().padStart(2, "0")}` } : { title: "Post-Week 12", path: "./post-week-12" },
    })
  );
}

writeChapter(
  "learning-roadmap/post-week-12.md",
  chapter({
    id: "learning-roadmap/post-week-12",
    title: "Post-Week 12: CompTIA Network+",
    source: "LEARNING_ROADMAP.md#post-week-12",
    objectives: ["Begin Network+ study without pausing revenue"],
    concept: learningRoadmap.split("## Post-Week 12")[1]?.split("## Resource")[0] || "",
    tryIt: "Watch Professor Messer Network+ video 1.",
    checkpoint: "Network+ study plan on calendar.",
    next: { title: "Resource Library", path: "./resources" },
  })
);

writeChapter(
  "learning-roadmap/resources.md",
  chapter({
    id: "learning-roadmap/resources",
    title: "Resource Library",
    source: "LEARNING_ROADMAP.md#resource-library",
    objectives: ["Bookmark free and paid resources"],
    concept: learningRoadmap.split("## Resource Library")[1] || "",
    tryIt: "Create browser folder with all free resource links.",
    checkpoint: "Resource folder ready.",
    next: { title: "Cert Strategy", path: "../certifications/cert-strategy" },
  })
);

// --- Section F: Certifications ---
const certChapters = [
  ["certifications/cert-strategy", "Cert Strategy: Enhance, Never Gate", "Certifications Guide", "Google Cybersecurity Certificate"],
  ["certifications/google-overview", "Google Cybersecurity Certificate Overview", "Certification 1", "What It Covers"],
  ["certifications/google-week-9-10", "Google Cert: Courses 1-4 (Weeks 9-10)", "Study Plan", null],
  ["certifications/google-week-11", "Google Cert: Courses 5-6 (Week 11)", "Week 11", null],
  ["certifications/google-week-12", "Google Cert: Courses 7-8 + Capstone", "Week 12", null],
  ["certifications/network-overview", "CompTIA Network+ Overview", "Certification 2", "What It Covers"],
  ["certifications/network-weeks-13-16", "Network+: Weeks 13-16", "Study Plan", null],
  ["certifications/network-weeks-17-19", "Network+: Weeks 17-19 + Practice Exams", "Week 19", null],
  ["certifications/network-exam-day", "Network+ Exam Day", "Exam Registration", null],
  ["certifications/cert-roi", "Certification Cost ROI", "Cost Summary", null],
];

certChapters.forEach(([id, title], i) => {
  writeChapter(
    `${id}.md`,
    chapter({
      id,
      title,
      source: "CERTIFICATIONS.md",
      objectives: [`Learn ${title}`],
      concept: certifications.split("## ")[Math.min(i + 1, 10)] || certifications.slice(0, 2000),
      tryIt: i === 0 ? "Add cert timeline to Notion." : "Complete assigned study block.",
      checkpoint: `You understand ${title}.`,
      next:
        i < certChapters.length - 1
          ? { title: certChapters[i + 1][1], path: `../certifications/${certChapters[i + 1][0].split("/")[1]}` }
          : { title: "Install Schedule by Week", path: "../tools/install-schedule" },
    })
  );
});

// --- Section G: Tools ---
const toolChapters = [
  ["tools/install-schedule", "Install Schedule by Week", "Install Schedule"],
  ["tools/nmap", "Nmap", "Nmap"],
  ["tools/shodan", "Shodan", "Shodan"],
  ["tools/theharvester", "theHarvester", "theHarvester"],
  ["tools/burp-suite", "Burp Suite Community", "Burp Suite Community"],
  ["tools/owasp-zap", "OWASP ZAP", "OWASP ZAP"],
  ["tools/wireshark", "Wireshark", "Wireshark"],
  ["tools/nessus", "Nessus Essentials", "Nessus Essentials"],
  ["tools/metasploit", "Metasploit (Lab Only)", "Metasploit"],
  ["tools/semgrep", "Semgrep", "Semgrep"],
  ["tools/npm-audit", "npm audit", "npm audit"],
  ["tools/dependency-check", "OWASP Dependency-Check", "OWASP Dependency-Check"],
  ["tools/trivy", "Trivy", "Trivy"],
  ["tools/trufflehog", "truffleHog / git-secrets", "truffleHog"],
  ["tools/hadolint", "Hadolint", "Hadolint"],
  ["tools/docker-bench", "Docker Bench Security", "Docker Bench"],
  ["tools/business-tools", "Business Tools: Notion, Gumroad, Cal.com", "Business Tools"],
];

toolChapters.forEach(([id, title, toolHeading], i) => {
  const body = toolsStack.includes(`### ${toolHeading}`) ? extractSection(toolsStack, toolHeading) : toolsStack.split(`## `)[1] || "";
  writeChapter(
    `${id}.md`,
    chapter({
      id,
      title,
      source: `TOOLS_AND_STACK.md#${toolHeading.toLowerCase().replace(/\s+/g, "-")}`,
      objectives: [`Install and run ${title}`, "Know which service uses this tool"],
      concept: body || `See TOOLS_AND_STACK.md — ${toolHeading}.`,
      tryIt: toolHeading === "Install Schedule" ? "Run Week 1 install commands from TOOLS_AND_STACK.md." : `Install ${title} and run verify command from docs.`,
      checkpoint: `${title} installed or scheduled for correct week.`,
      next:
        i < toolChapters.length - 1
          ? { title: toolChapters[i + 1][1], path: `../tools/${toolChapters[i + 1][0].split("/")[1]}` }
          : { title: "30-Day Playbook Overview", path: "../gtm/playbook-overview" },
    })
  );
});

// --- Section H: GTM ---
const gtmChapters = [
  ["gtm/playbook-overview", "30-Day Playbook Overview", "Go-To-Market Strategy"],
  ["gtm/days-1-3", "Days 1-3: LinkedIn + Portfolio + Landing", "Days 1–3"],
  ["gtm/days-4-7", "Days 4-7: Cold Outreach", "Days 4–7"],
  ["gtm/days-8-14", "Days 8-14: Upwork Strategy", "Days 8–14"],
  ["gtm/days-15-21", "Days 15-21: Free GitHub Resources", "Days 15–21"],
  ["gtm/days-22-30", "Days 22-30: Follow-Up + Close", "Days 22–30"],
  ["gtm/outreach-targets", "Outreach Volume Targets", "Outreach Volume"],
  ["gtm/metrics-dashboard", "Metrics Dashboard (Notion)", "Metrics to Track"],
];

gtmChapters.forEach(([id, title, section], i) => {
  const body = gtm.split(`## ${section}`)[1]?.split("\n## ")[0] || "";
  writeChapter(
    `${id}.md`,
    chapter({
      id,
      title,
      source: `GTM_STRATEGY.md#${section}`,
      objectives: [`Execute ${title}`],
      concept: body.trim(),
      tryIt: "Complete all checkboxes in this GTM section.",
      checkpoint: `${title} actions done.`,
      next:
        i < gtmChapters.length - 1
          ? { title: gtmChapters[i + 1][1], path: `../gtm/${gtmChapters[i + 1][0].split("/")[1]}` }
          : { title: "Nenad: Skills Map", path: "../team/nenad-skills" },
    })
  );
});

// --- Section I: Team ---
writeChapter(
  "team/nenad-skills.md",
  chapter({
    id: "team/nenad-skills",
    title: "Nenad: Skills Map + Focus Areas",
    source: "Nenad.md",
    objectives: ["Map dev skills to security services"],
    concept: `${nenad.split("## Summary")[1]?.split("## Personal Learning")[0] || nenad.slice(0, 1500)}`,
    tryIt: "Nenad: complete weekly personal checklist.",
    checkpoint: "Focus areas understood.",
    next: { title: "Nenad: Milestones", path: "./nenad-milestones" },
  })
);

writeChapter(
  "team/nenad-milestones.md",
  chapter({
    id: "team/nenad-milestones",
    title: "Nenad: 12-Week Milestones + Income Targets",
    source: "Nenad.md#income-milestones",
    objectives: ["Track personal EUR milestones"],
    concept: nenad.split("## Personal Learning")[1] || "",
    tryIt: "Set calendar reminders for Week 9 cert start.",
    checkpoint: "Income milestones in Notion.",
    next: { title: "Ugur: Skills Map", path: "./ugur-skills" },
  })
);

writeChapter(
  "team/ugur-skills.md",
  chapter({
    id: "team/ugur-skills",
    title: "Ugur: Skills Map + Focus Areas",
    source: "Ugur.md",
    objectives: ["Map DevOps skills to DevSecOps services"],
    concept: `${ugur.split("## Summary")[1]?.split("## Personal Learning")[0] || ugur.slice(0, 1500)}`,
    tryIt: "Ugur: complete weekly personal checklist.",
    checkpoint: "Focus areas understood.",
    next: { title: "Ugur: Milestones", path: "./ugur-milestones" },
  })
);

writeChapter(
  "team/ugur-milestones.md",
  chapter({
    id: "team/ugur-milestones",
    title: "Ugur: 12-Week Milestones + Income Targets",
    source: "Ugur.md#income-milestones",
    objectives: ["Track personal EUR milestones"],
    concept: ugur.split("## Personal Learning")[1] || "",
    tryIt: "Schedule Docker/Trivy labs for Week 7.",
    checkpoint: "Income milestones in Notion.",
    next: { title: "SecureScan Overview", path: "../securescan/00-overview" },
  })
);

// --- Section J: SecureScan build (placeholder structure — enriched during implementation) ---
const securescanChapters = [
  ["00-overview", "SecureScan Overview", "What you are building and why"],
  ["01-architecture", "Architecture & Monorepo", "apps/securescan layout"],
  ["02-local-setup", "Local Setup & Environment", "npm install, .env, prisma"],
  ["03-nextjs-scaffold", "Next.js Scaffold", "App Router, layouts"],
  ["04-prisma-schema", "Prisma Schema & Migrations", "8 entities, orgId scoping"],
  ["05-nextauth", "NextAuth.js v5", "Credentials/OAuth, sessions"],
  ["06-org-model", "Organization Model", "Multi-tenancy, invites"],
  ["07-shadcn-shell", "shadcn/ui Dashboard Shell", "Sidebar, nav, theme"],
  ["08-seed-data", "Seed Data", "Dev fixtures"],
  ["09-project-crud", "Project CRUD", "Server Actions + forms"],
  ["10-scan-queue", "Scan Queue", "In-memory worker"],
  ["11-headers-probe", "Security Headers Probe", "lib/scanner/probes/headers"],
  ["12-ssl-probe", "SSL/TLS Probe", "lib/scanner/probes/ssl"],
  ["13-owasp-probes", "Basic OWASP Probes", "Non-destructive checks"],
  ["14-results-ui", "Scan Results UI", "VulnTable block"],
  ["15-vuln-dashboard", "Vulnerability Dashboard", "Severity charts"],
  ["16-severity-filters", "Severity Filters", "TanStack Table"],
  ["17-pdf-report", "PDF Report Export", "Report template"],
  ["18-stripe-credits", "Stripe Credits & Billing", "Usage limits"],
  ["19-usage-limits", "Usage Limits Enforcement", "Plan tiers"],
  ["20-landing-page", "Marketing Landing Page", "Hero, pricing, CTA"],
  ["21-onboarding", "Onboarding Flow", "Signup → org → project → scan"],
  ["22-audit-log", "Audit Log UI", "Compliance trail"],
  ["23-e2e-tests", "Playwright E2E Tests", "Critical paths"],
  ["24-deploy", "Deploy to Vercel", "Production checklist"],
];

securescanChapters.forEach(([slug, title, desc], i) => {
  writeChapter(
    `securescan/${slug}.md`,
    chapter({
      id: `securescan/${slug}`,
      title,
      source: "apps/securescan/",
      objectives: [`Implement: ${desc}`, "Write failing test first", "Pass checkpoint commands"],
      concept: `This chapter implements **${title}** in \`apps/securescan/\`.

${desc}.`,
      tryIt: `From repo root:\n\`\`\`bash\ncd apps/securescan\nnpm run test\n\`\`\``,
      build: `1. Read this chapter\n2. Write/update test in \`apps/securescan/__tests__/\`\n3. Implement feature\n4. Run \`npm run test\` until green`,
      checkpoint: `Tests pass; feature works in \`npm run dev\` (port 3001).`,
      next:
        i < securescanChapters.length - 1
          ? { title: securescanChapters[i + 1][1], path: `./${securescanChapters[i + 1][0]}` }
          : undefined,
    })
  );
});

const count = (dir) => {
  let n = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) n += count(path.join(dir, e.name));
    else if (e.name.endsWith(".md") && e.name !== "README.md") n++;
  }
  return n;
};

console.log(`Generated ${count(DOCS)} chapters in ${DOCS}`);
