"use client";

import { exportScanPdf } from "@/actions/report";
import { Button } from "@/components/ui/button";

export function ExportPdfButton({ scanId }: { scanId: string }) {
  async function exportPdf() {
    const res = await exportScanPdf(scanId);
    if (!res.success || !res.data) return;
    const blob = new Blob([Uint8Array.from(atob(res.data.base64), (c) => c.charCodeAt(0))], {
      type: "application/pdf",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = res.data.filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button variant="outline" onClick={exportPdf}>
      Export PDF
    </Button>
  );
}
