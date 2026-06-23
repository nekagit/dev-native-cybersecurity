"use client";

import { useRouter } from "next/navigation";
import { updateVulnStatus } from "@/actions/scan";

export function VulnStatusSelect({ vulnId, current }: { vulnId: string; current: string }) {
  const router = useRouter();

  return (
    <select
      className="rounded border px-2 py-1 text-sm"
      value={current}
      onChange={async (e) => {
        await updateVulnStatus(vulnId, e.target.value);
        router.refresh();
      }}
    >
      <option value="open">Open</option>
      <option value="in_progress">In progress</option>
      <option value="fixed">Fixed</option>
      <option value="false_positive">False positive</option>
    </select>
  );
}
