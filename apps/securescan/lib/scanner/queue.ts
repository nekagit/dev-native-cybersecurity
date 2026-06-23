import { prisma } from "@/lib/prisma";
import { runSecurityScan } from "@/lib/scanner";

const queue: string[] = [];
let processing = false;

export function enqueueScan(scanId: string) {
  queue.push(scanId);
  void processQueue();
}

export async function processScanById(scanId: string) {
  const scan = await prisma.scan.findUnique({
    where: { id: scanId },
    include: { project: true },
  });
  if (!scan) return;

  await prisma.scan.update({
    where: { id: scanId },
    data: { status: "running", startedAt: new Date() },
  });

  try {
    const findings = await runSecurityScan(scan.project.url);

    for (const f of findings) {
      await prisma.vulnerability.create({
        data: {
          scanId,
          severity: f.severity,
          category: f.category,
          title: f.title,
          description: f.description,
          evidence: f.evidence,
          remediation: f.remediation,
        },
      });
    }

    await prisma.scan.update({
      where: { id: scanId },
      data: { status: "completed", completedAt: new Date() },
    });
  } catch {
    await prisma.scan.update({
      where: { id: scanId },
      data: { status: "failed", completedAt: new Date() },
    });
  }
}

async function processQueue() {
  if (processing) return;
  processing = true;
  while (queue.length > 0) {
    const scanId = queue.shift();
    if (scanId) await processScanById(scanId);
  }
  processing = false;
}

export function clearQueue() {
  queue.length = 0;
  processing = false;
}
