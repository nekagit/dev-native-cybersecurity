import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export interface ReportVuln {
  severity: string;
  category: string;
  title: string;
  description: string;
  remediation?: string | null;
}

export async function generateScanReportPdf(params: {
  projectName: string;
  projectUrl: string;
  scanId: string;
  vulnerabilities: ReportVuln[];
}): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page = doc.addPage([595, 842]);
  let y = 800;

  const draw = (text: string, size = 11, useBold = false) => {
    if (y < 60) {
      page = doc.addPage([595, 842]);
      y = 800;
    }
    page.drawText(text.slice(0, 90), {
      x: 50,
      y,
      size,
      font: useBold ? bold : font,
      color: rgb(0.1, 0.1, 0.1),
    });
    y -= size + 6;
  };

  draw("SecureScan Vulnerability Report", 18, true);
  draw(`Project: ${params.projectName}`);
  draw(`URL: ${params.projectUrl}`);
  draw(`Scan ID: ${params.scanId}`);
  draw(`Findings: ${params.vulnerabilities.length}`, 12, true);
  y -= 10;

  for (const v of params.vulnerabilities) {
    draw(`[${v.severity.toUpperCase()}] ${v.title}`, 12, true);
    draw(`Category: ${v.category}`);
    draw(v.description);
    if (v.remediation) draw(`Remediation: ${v.remediation}`);
    y -= 8;
  }

  return doc.save();
}
