import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getSessionUser() {
  const session = await auth();
  if (!session?.user?.id) return null;
  return session.user;
}

export async function getUserOrgMembership(userId: string, orgId: string) {
  return prisma.organizationMember.findFirst({
    where: { userId, orgId },
    include: { org: true },
  });
}

export async function getActiveOrgId(userId: string): Promise<string | null> {
  const membership = await prisma.organizationMember.findFirst({
    where: { userId },
    orderBy: { joinedAt: "asc" },
  });
  return membership?.orgId ?? null;
}

export async function requireOrgAccess(userId: string, orgId: string) {
  const m = await getUserOrgMembership(userId, orgId);
  if (!m) return null;
  return m;
}
