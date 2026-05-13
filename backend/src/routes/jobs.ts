import { Router } from "express";
import { getJobById } from "../store/jobStore.js";

export const jobRoutes = Router();

jobRoutes.get("/:jobId", async (req, res) => {
  const jobId = req.params.jobId;
  const job = await getJobById(jobId);
  if (!job) {
    res.status(404).json({ message: "Job not found" });
    return;
  }
  res.json({
    id: job.id,
    auditId: job.auditId,
    status: job.status,
    stage: job.stage,
    progressPct: job.progressPct,
    createdAt: job.createdAt,
    startedAt: job.startedAt ?? null,
    finishedAt: job.finishedAt ?? null,
    error: job.error ?? null,
    reportId: job.reportId,
    proposalId: job.proposalId,
  });
});
