"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { MarketingShell } from "@/components/layouts/marketing-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { registerUser, createOrganizationForUser } from "@/actions/auth";

export default function RegisterPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email"));
    const password = String(fd.get("password"));
    const name = String(fd.get("name"));
    const orgName = String(fd.get("orgName"));
    const slug = orgName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

    const reg = await registerUser({ email, password, name });
    if ("error" in reg && reg.error) {
      setError(reg.error);
      setLoading(false);
      return;
    }

    const org = await createOrganizationForUser(reg.data!.id, { name: orgName, slug });
    if ("error" in org && org.error) {
      setError(org.error);
      setLoading(false);
      return;
    }

    await signIn("credentials", { email, password, redirect: false });
    window.location.href = "/dashboard";
  }

  return (
    <MarketingShell>
      <div className="mx-auto max-w-md px-6 py-16">
        <Card>
          <CardHeader>
            <CardTitle>Create account</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Your name</Label>
                <Input id="name" name="name" required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" minLength={8} required />
              </div>
              <div>
                <Label htmlFor="orgName">Organization name</Label>
                <Input id="orgName" name="orgName" required />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating…" : "Start free"}
              </Button>
            </form>
            <p className="mt-4 text-center text-sm text-zinc-600">
              Have an account? <Link href="/login" className="underline">Log in</Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </MarketingShell>
  );
}
