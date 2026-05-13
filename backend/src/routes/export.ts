import { Router } from "express";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireAuth } from "../middleware/requireAuth.js";
import { getReportById } from "../store/reportStore.js";
import { getProposalById } from "../store/proposalStore.js";
import { getExportById, upsertExport } from "../store/exportStore.js";
import type { StoredExport } from "../store/models.js";
import { renderExportHtml } from "../services/exportHtml.js";

export const exportRoutes = Router();

/** Start or fetch branded PDF/HTML export for a report or proposal. */
exportRoutes.post("/:exportId", requireAuth, async (req, res) => {
  const exportId = req.params.exportId;

  const report = await getReportById(exportId);
  const proposal = await getProposalById(exportId);
  if (!report || !proposal) {
    res.status(404).json({ message: "Export source not found (report/proposal)" });
    return;
  }

  const html = renderExportHtml({ report, proposal });
  const outDir = path.join(process.cwd(), "data", "exports");
  await mkdir(outDir, { recursive: true });
  const htmlPath = path.join(outDir, `${exportId}.html`);
  await writeFile(htmlPath, html, "utf-8");

  const stored: StoredExport = {
    id: exportId,
    auditId: report.auditId,
    reportId: report.id,
    proposalId: proposal.id,
    createdAt: new Date().toISOString(),
    htmlPath,
  };
  await upsertExport(stored);

  res.json({ ok: true, url: `/api/export/${encodeURIComponent(exportId)}` });
});

exportRoutes.get("/:exportId", requireAuth, async (req, res) => {
  const exportId = req.params.exportId;
  const exp = await getExportById(exportId);
  if (!exp) {
    res.status(404).json({ message: "Export not found" });
    return;
  }
  // Send the static HTML file we generated
  res.sendFile(exp.htmlPath);
});
