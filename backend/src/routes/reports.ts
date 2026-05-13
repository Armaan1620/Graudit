import { Router } from "express";
import { getReportById } from "../store/reportStore.js";

export const reportRoutes = Router();

reportRoutes.get("/:reportId", async (req, res) => {
  const reportId = req.params.reportId;
  const report = await getReportById(reportId);
  if (!report) {
    res.status(404).json({ message: "Report not found" });
    return;
  }
  res.json(report);
});

reportRoutes.get("/:reportId/compare", (_req, res) => {
  // MVP: compare payload is embedded in the main report response (competitorSummaries).
  // Keep a dedicated endpoint for forward compatibility.
  res.status(501).json({
    message: "Use GET /api/reports/:reportId (includes competitorSummaries) for MVP",
  });
});
