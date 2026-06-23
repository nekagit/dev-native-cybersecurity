"use server";

import { getSessionUser, getActiveOrgId } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { generateScanReportPdf } from "@/lib/report-pdf";
import { getScan } from "./scan";

export async function exportScanPdf(scanId: string) {
  const result = await getScan(scanId);
  if (!result.success || !result.data) return { error: result.error ?? "Not found" };

  const scan = result.data;
  const pdf = await generateScanReportPdf({
    projectName: scan.project.name,
    projectUrl: scan.project.url,
    scanId: scan.id,
    vulnerabilities: scan.vulnerabilities,
  });

  const base64 = Buffer.from(pdf).toString("base64");
  return { success: true, data: { base64, filename: `securescan-${scanId}.pdf` } };
}

export async function getAuditLogs() {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const orgId = await getActiveOrgId(user.id);
  if (!orgId) return { success: true, data: [] };

  const logs = await prisma.auditLog.findMany({
    where: { orgId },
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { user: { select: { email: true, name: true } } },
  });

  return { success: true, data: logs };
}

export async function getBillingInfo() {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const orgId = await getActiveOrgId(user.id);
  if (!orgId) return { error: "No organization" };

  const billing = await prisma.billing.findUnique({ where: { orgId } });
  return { success: true, data: billing };
}
