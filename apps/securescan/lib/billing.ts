import { prisma } from "@/lib/prisma";

export async function getOrgBilling(orgId: string) {
  let billing = await prisma.billing.findUnique({ where: { orgId } });
  if (!billing) {
    billing = await prisma.billing.create({
      data: { orgId, plan: "free", creditsTotal: 5, creditsUsed: 0 },
    });
  }
  return billing;
}

export async function canUseCredit(orgId: string): Promise<boolean> {
  const billing = await getOrgBilling(orgId);
  return billing.creditsUsed < billing.creditsTotal;
}

export async function consumeCredit(orgId: string): Promise<{ ok: boolean; error?: string }> {
  const billing = await getOrgBilling(orgId);
  if (billing.creditsUsed >= billing.creditsTotal) {
    return { ok: false, error: "No scan credits remaining. Upgrade your plan." };
  }
  await prisma.billing.update({
    where: { orgId },
    data: { creditsUsed: billing.creditsUsed + 1 },
  });
  return { ok: true };
}

export const PLAN_CREDITS: Record<string, number> = {
  free: 5,
  pro: 50,
  enterprise: 500,
};

export async function setPlan(orgId: string, plan: string) {
  const creditsTotal = PLAN_CREDITS[plan] ?? 5;
  await prisma.billing.upsert({
    where: { orgId },
    create: { orgId, plan, creditsTotal, creditsUsed: 0 },
    update: { plan, creditsTotal },
  });
}
