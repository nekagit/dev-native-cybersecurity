"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export async function getUserOrganizations() {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" as const };

  const memberships = await prisma.organizationMember.findMany({
    where: { userId: user.id },
    include: {
      org: {
        include: {
          projects: { include: { _count: { select: { scans: true } } } },
          billing: true,
        },
      },
    },
    orderBy: { joinedAt: "asc" },
  });

  return { success: true as const, data: memberships };
}

export async function getDashboardStats() {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" as const };

  const memberships = await prisma.organizationMember.findMany({
    where: { userId: user.id },
    select: { orgId: true },
  });
  const orgIds = memberships.map((m) => m.orgId);
  if (!orgIds.length) {
    return {
      success: true as const,
      data: {
        projects: 0,
        scans: 0,
        vulns: 0,
        bySeverity: {} as Record<string, number>,
        byStatus: {} as Record<string, number>,
        recentScans: [],
      },
    };
  }

  const [projectCount, scanCount, vulnCount, vulns, scans] = await Promise.all([
    prisma.project.count({ where: { orgId: { in: orgIds } } }),
    prisma.scan.count({ where: { project: { orgId: { in: orgIds } } } }),
    prisma.vulnerability.count({
      where: { scan: { project: { orgId: { in: orgIds } } } },
    }),
    prisma.vulnerability.findMany({
      where: { scan: { project: { orgId: { in: orgIds } } } },
      select: { severity: true },
    }),
    prisma.scan.findMany({
      where: { project: { orgId: { in: orgIds } } },
      select: { status: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
  ]);

  const bySeverity = vulns.reduce(
    (acc, v) => {
      acc[v.severity] = (acc[v.severity] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const byStatus = scans.reduce(
    (acc, s) => {
      acc[s.status] = (acc[s.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return {
    success: true as const,
    data: {
      projects: projectCount,
      scans: scanCount,
      vulns: vulnCount,
      bySeverity,
      byStatus,
      recentScans: scans,
    },
  };
}
