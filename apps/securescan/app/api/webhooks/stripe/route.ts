import { NextResponse } from "next/server";
import { setPlan } from "@/lib/billing";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 501 });
  }

  const body = await request.json();
  if (body.type === "checkout.session.completed") {
    const orgId = body.data?.object?.metadata?.orgId;
    const plan = body.data?.object?.metadata?.plan ?? "pro";
    if (orgId) await setPlan(orgId, plan);
  }

  return NextResponse.json({ received: true });
}
