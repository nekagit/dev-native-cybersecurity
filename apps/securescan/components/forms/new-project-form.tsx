"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProject } from "@/actions/scan";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function NewProjectForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await createProject({
      name: fd.get("name"),
      url: fd.get("url"),
    });
    if ("error" in res && res.error) setError(res.error);
    else router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Project name</Label>
        <Input id="name" name="name" required />
      </div>
      <div>
        <Label htmlFor="url">Target URL</Label>
        <Input id="url" name="url" type="url" placeholder="https://example.com" required />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit">Create project</Button>
    </form>
  );
}
