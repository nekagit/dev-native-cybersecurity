"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/schemas";
import { auditLog } from "@/lib/audit";
import { getOrgBilling } from "@/lib/billing";

export async function registerUser(input: unknown) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { error: "Invalid input", details: parsed.error.flatten() };
  }

  const existing = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) return { error: "Email already registered" };

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const user = await prisma.user.create({
    data: {
      email: parsed.data.email,
      name: parsed.data.name,
      passwordHash,
    },
  });

  return { success: true, data: { id: user.id, email: user.email } };
}

export async function createOrganizationForUser(
  userId: string,
  input: { name: string; slug: string }
) {
  const existing = await prisma.organization.findUnique({ where: { slug: input.slug } });
  if (existing) return { error: "Organization slug already taken" };

  const org = await prisma.organization.create({
    data: {
      name: input.name,
      slug: input.slug,
      members: { create: { userId, role: "owner" } },
    },
  });

  await getOrgBilling(org.id);
  await auditLog({
    orgId: org.id,
    userId,
    action: "org.created",
    entity: "organization",
    entityId: org.id,
  });

  return { success: true, data: org };
}
