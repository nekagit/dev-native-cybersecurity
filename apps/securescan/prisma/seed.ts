import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "demo@securescan.local";
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Seed already exists");
    return;
  }

  const passwordHash = await bcrypt.hash("password123", 12);
  const user = await prisma.user.create({
    data: { email, name: "Demo User", passwordHash },
  });

  const org = await prisma.organization.create({
    data: {
      name: "Demo Org",
      slug: "demo-org",
      members: { create: { userId: user.id, role: "owner" } },
      billing: { create: { plan: "free", creditsTotal: 5, creditsUsed: 0 } },
      projects: {
        create: {
          name: "Example Site",
          url: "https://example.com",
        },
      },
    },
    include: { projects: true },
  });

  console.log("Seeded:", { email, password: "password123", org: org.slug });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
