"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSessionUser, getActiveOrgId, requireOrgAccess } from "@/lib/session";
import { createProjectSchema, createScanSchema } from "@/lib/schemas";
import { auditLog } from "@/lib/audit";
import { consumeCredit } from "@/lib/billing";
import { enqueueScan } from "@/lib/scanner/queue";

export async function createProject(input: unknown) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const parsed = createProjectSchema.safeParse(input);
  if (!parsed.success) return { error: "Invalid input", details: parsed.error.flatten() };

  const orgId = await getActiveOrgId(user.id);
  if (!orgId) return { error: "No organization" };

  const membership = await requireOrgAccess(user.id, orgId);
  if (!membership) return { error: "Forbidden" };

  const project = await prisma.project.create({
    data: {
      orgId,
      name: parsed.data.name,
      url: parsed.data.url,
    },
  });

  await auditLog({
    orgId,
    userId: user.id,
    action: "project.created",
    entity: "project",
    entityId: project.id,
  });

  revalidatePath("/dashboard/projects");
  return { success: true, data: project };
}

export async function getProjects() {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const orgId = await getActiveOrgId(user.id);
  if (!orgId) return { success: true, data: [] };

  const projects = await prisma.project.findMany({
    where: { orgId },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { scans: true } } },
  });

  return { success: true, data: projects };
}

export async function createScan(input: unknown) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const parsed = createScanSchema.safeParse(input);
  if (!parsed.success) return { error: "Invalid input", details: parsed.error.flatten() };

  const project = await prisma.project.findFirst({
    where: {
      id: parsed.data.projectId,
      org: { members: { some: { userId: user.id } } },
    },
  });
  if (!project) return { error: "Project not found" };

  const credit = await consumeCredit(project.orgId);
  if (!credit.ok) return { error: credit.error };

  const scan = await prisma.scan.create({
    data: {
      projectId: project.id,
      status: "queued",
      config: JSON.stringify(parsed.data.config ?? { depth: 1 }),
    },
  });

  await auditLog({
    orgId: project.orgId,
    userId: user.id,
    action: "scan.created",
    entity: "scan",
    entityId: scan.id,
  });

  enqueueScan(scan.id);
  revalidatePath("/dashboard/scans");
  return { success: true, data: scan };
}

export async function getScans() {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const orgId = await getActiveOrgId(user.id);
  if (!orgId) return { success: true, data: [] };

  const scans = await prisma.scan.findMany({
    where: { project: { orgId } },
    orderBy: { createdAt: "desc" },
    include: { project: true, _count: { select: { vulnerabilities: true } } },
  });

  return { success: true, data: scans };
}

export async function getScan(scanId: string) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const scan = await prisma.scan.findFirst({
    where: {
      id: scanId,
      project: { org: { members: { some: { userId: user.id } } } },
    },
    include: {
      project: true,
      vulnerabilities: { orderBy: { severity: "asc" } },
    },
  });

  if (!scan) return { error: "Scan not found" };
  return { success: true, data: scan };
}

export async function updateVulnStatus(vulnId: string, status: string) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const vuln = await prisma.vulnerability.findFirst({
    where: {
      id: vulnId,
      scan: { project: { org: { members: { some: { userId: user.id } } } } },
    },
    include: { scan: { include: { project: true } } },
  });
  if (!vuln) return { error: "Not found" };

  const updated = await prisma.vulnerability.update({
    where: { id: vulnId },
    data: { status },
  });

  await auditLog({
    orgId: vuln.scan.project.orgId,
    userId: user.id,
    action: "vulnerability.updated",
    entity: "vulnerability",
    entityId: vulnId,
    metadata: { status },
  });

  revalidatePath(`/dashboard/scans/${vuln.scanId}`);
  return { success: true, data: updated };
}
