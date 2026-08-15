export type CertStatus = "not-started" | "in-progress" | "completed";

export type CertificationTrack = {
  id: string;
  name: string;
  provider: string;
  level: string;
  costEur: string;
  duration: string;
  weeks: string;
  url: string;
  examUrl?: string;
  status: CertStatus;
  lead: "Nenad" | "Ugur" | "Both";
  rateBump: string;
  courses: { name: string; topic: string }[];
  resources: { label: string; url: string; free: boolean }[];
};

export const CERTIFICATION_TRACKS: CertificationTrack[] = [
  {
    id: "google-cyber",
    name: "Google Cybersecurity Certificate",
    provider: "Google / Coursera",
    level: "Professional Certificate",
    costEur: "~€160 (4 months)",
    duration: "4 weeks compressed (Weeks 9–12)",
    weeks: "9–12",
    url: "https://www.coursera.org/professional-certificates/google-cybersecurity",
    status: "not-started",
    lead: "Both",
    rateBump: "€75/hr → €100/hr",
    courses: [
      { name: "1. Foundations", topic: "CIA triad, threat landscape" },
      { name: "2. Defense in Depth", topic: "NIST, ISO frameworks" },
      { name: "3. Networks", topic: "TCP/IP, DNS, firewalls" },
      { name: "4. Linux & SQL", topic: "CLI, log analysis" },
      { name: "5. Assets & Threats", topic: "Risk assessment" },
      { name: "6. Detection & Response", topic: "SIEM, IR" },
      { name: "7. Python Automation", topic: "Security scripting" },
      { name: "8. Capstone", topic: "Portfolio & job prep" },
    ],
    resources: [
      { label: "Coursera program", url: "https://www.coursera.org/professional-certificates/google-cybersecurity", free: false },
      { label: "Google overview", url: "https://grow.google/certificates/cybersecurity/", free: true },
      { label: "Financial aid", url: "https://coursera.support.google.com/", free: true },
    ],
  },
  {
    id: "network-plus",
    name: "CompTIA Network+",
    provider: "CompTIA",
    level: "N10-009",
    costEur: "~€358 exam",
    duration: "8 weeks (Weeks 13–20)",
    weeks: "13–20",
    url: "https://www.comptia.org/certifications/network",
    examUrl: "https://www.comptia.org/testing/exam-vouchers/buy-exam",
    status: "not-started",
    lead: "Ugur",
    rateBump: "€100/hr → €110–120/hr",
    courses: [
      { name: "Weeks 13–14", topic: "OSI, TCP/IP, subnetting" },
      { name: "Weeks 15–16", topic: "Switches, VLANs, DNS, VPN" },
      { name: "Weeks 17–18", topic: "Network security, troubleshooting" },
      { name: "Week 19", topic: "Practice exams (Jason Dion)" },
      { name: "Week 20", topic: "Pearson VUE exam" },
    ],
    resources: [
      { label: "Professor Messer (free)", url: "https://www.professormesser.com/network-plus/n10-008/n10-008-video/", free: true },
      { label: "Exam objectives PDF", url: "https://www.comptia.org/certifications/network", free: true },
      { label: "Subnetting practice", url: "https://subnettingpractice.com/", free: true },
      { label: "Buy exam voucher", url: "https://www.comptia.org/testing/exam-vouchers/buy-exam", free: false },
    ],
  },
];

export const CERT_TIMELINE = [
  { weeks: "1–8", label: "Earn & sell", rate: "€75/hr", certs: "No certs — revenue first" },
  { weeks: "9–12", label: "Google Cybersecurity", rate: "€85–100/hr", certs: "Coursera 8 courses" },
  { weeks: "13–19", label: "Network+ study", rate: "€100/hr", certs: "Professor Messer + labs" },
  { weeks: "20", label: "Network+ exam", rate: "€110–120/hr", certs: "Pearson VUE Dortmund" },
];

export const CERT_STATUS_STYLES: Record<CertStatus, { label: string; className: string }> = {
  "not-started": { label: "Not started", className: "bg-zinc-100 text-zinc-600" },
  "in-progress": { label: "In progress", className: "bg-amber-100 text-amber-800" },
  completed: { label: "Completed", className: "bg-emerald-100 text-emerald-800" },
};
