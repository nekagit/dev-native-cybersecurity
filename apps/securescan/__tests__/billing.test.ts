import { describe, it, expect, beforeEach } from "vitest";
import { prisma } from "@/lib/prisma";
import { canUseCredit, consumeCredit, getOrgBilling } from "@/lib/billing";

describe("billing credits", () => {
  let orgId: string;

  beforeEach(async () => {
    const org = await prisma.organization.create({
      data: { name: "Test Org", slug: `test-${Date.now()}` },
    });
    orgId = org.id;
    await prisma.billing.deleteMany({ where: { orgId } });
  });

  it("creates billing with free tier credits", async () => {
    const b = await getOrgBilling(orgId);
    expect(b.creditsTotal).toBe(5);
    expect(b.creditsUsed).toBe(0);
  });

  it("consumes credit when available", async () => {
    await getOrgBilling(orgId);
    expect(await canUseCredit(orgId)).toBe(true);
    const res = await consumeCredit(orgId);
    expect(res.ok).toBe(true);
    const b = await getOrgBilling(orgId);
    expect(b.creditsUsed).toBe(1);
  });

  it("blocks when credits exhausted", async () => {
    await getOrgBilling(orgId);
    for (let i = 0; i < 5; i++) await consumeCredit(orgId);
    expect(await canUseCredit(orgId)).toBe(false);
    const res = await consumeCredit(orgId);
    expect(res.ok).toBe(false);
  });
});
