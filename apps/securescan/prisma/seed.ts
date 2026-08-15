import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

/** Practice client projects — fictional companies from MOCK_CUSTOMERS.md */
const MOCK_PROJECTS = [
  { name: "RheinLog Staging (MOCK-1.1)", url: "https://example.com", mockId: "MOCK-1.1" },
  { name: "PayFlow API (MOCK-1.2)", url: "https://httpbin.org", mockId: "MOCK-1.2" },
  { name: "GreenCart MVP (MOCK-1.4)", url: "https://example.com", mockId: "MOCK-1.4" },
  { name: "TenantStack App (MOCK-3.1)", url: "https://example.com", mockId: "MOCK-3.1" },
  { name: "BookLocal Auth (MOCK-3.2)", url: "https://example.com", mockId: "MOCK-3.2" },
  { name: "Werkzeug Shop (MOCK-4.1)", url: "https://example.com", mockId: "MOCK-4.1" },
];

async function main() {
  const email = "demo@securescan.local";
  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    const passwordHash = await bcrypt.hash("password123", 12);
    user = await prisma.user.create({
      data: { email, name: "Demo User", passwordHash },
    });
  }

  let demoOrg = await prisma.organization.findUnique({
    where: { slug: "demo-org" },
    include: { projects: true },
  });

  if (!demoOrg) {
    demoOrg = await prisma.organization.create({
      data: {
        name: "Demo Org",
        slug: "demo-org",
        members: { create: { userId: user.id, role: "owner" } },
        billing: { create: { plan: "free", creditsTotal: 5, creditsUsed: 0 } },
        projects: {
          create: { name: "Example Site", url: "https://example.com" },
        },
      },
      include: { projects: true },
    });
  }

  let practiceOrg = await prisma.organization.findUnique({
    where: { slug: "practice-clients" },
    include: { projects: true },
  });

  if (!practiceOrg) {
    practiceOrg = await prisma.organization.create({
      data: {
        name: "Practice Clients",
        slug: "practice-clients",
        members: { create: { userId: user.id, role: "owner" } },
        billing: { create: { plan: "pro", creditsTotal: 50, creditsUsed: 0 } },
        projects: {
          create: MOCK_PROJECTS.map((p) => ({
            name: p.name,
            url: p.url,
          })),
        },
      },
      include: { projects: true },
    });
    console.log("Created Practice Clients org with", MOCK_PROJECTS.length, "projects");
  } else {
    const existingNames = new Set(practiceOrg.projects.map((p) => p.name));
    for (const p of MOCK_PROJECTS) {
      if (!existingNames.has(p.name)) {
        await prisma.project.create({
          data: {
            orgId: practiceOrg.id,
            name: p.name,
            url: p.url,
          },
        });
      }
    }
    console.log("Practice Clients org already exists — synced projects");
  }

  console.log("Seeded:", {
    email,
    password: "password123",
    orgs: ["demo-org", "practice-clients"],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
