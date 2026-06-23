"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createScan } from "@/actions/scan";
import { Button } from "@/components/ui/button";

export function RunScanButton({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    setLoading(true);
    setError("");
    const res = await createScan({ projectId, config: { depth: 1 } });
    setLoading(false);
    if ("error" in res && res.error) setError(res.error);
    else router.push(`/dashboard/scans/${res.data!.id}`);
  }

  return (
    <div>
      <Button onClick={run} disabled={loading}>
        {loading ? "Starting scan…" : "Run security scan"}
      </Button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
