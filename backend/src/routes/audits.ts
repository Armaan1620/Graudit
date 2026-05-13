import { Router } from "express";
import { requireAuth, type AuthedRequest } from "../middleware/requireAuth.js";
import { createAudit, listAuditsByOwner } from "../store/auditStore.js";
import { createJob } from "../store/jobStore.js";
import type { StoredAudit, StoredJob } from "../store/models.js";
import { runAuditJob } from "../worker/runAuditJob.js";

export const auditRoutes = Router();

/** Submit URL(s) to start an audit (returns job id). */
function isValidPublicUrl(u: URL): boolean {
  if (!(u.protocol === "http:" || u.protocol === "https:")) return false;
  const host = u.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost")) return false;
  if (host === "127.0.0.1" || host === "::1") return false;
  // Block common RFC1918 and link-local ranges (simple string checks; good enough for MVP)
  if (host.startsWith("10.")) return false;
  if (host.startsWith("192.168.")) return false;
  if (host.startsWith("169.254.")) return false;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return false;
  return true;
}

function normalizeUrl(input: string): URL {
  const trimmed = input.trim();
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const u = new URL(withScheme);
  // normalize: drop hash; keep pathname at least /
  u.hash = "";
  if (!u.pathname) u.pathname = "/";
  return u;
}

auditRoutes.post("/", requireAuth, async (req, res) => {
  const { url, competitors } = req.body as {
    url?: unknown;
    competitors?: unknown;
  };

  if (typeof url !== "string" || url.trim().length === 0) {
    res.status(400).json({ message: "url is required" });
    return;
  }

  let primary: URL;
  try {
    primary = normalizeUrl(url);
  } catch {
    res.status(400).json({ message: "url must be a valid http(s) URL" });
    return;
  }
  if (!isValidPublicUrl(primary)) {
    res.status(400).json({ message: "url must be a public http(s) URL" });
    return;
  }

  const competitorUrls: string[] = Array.isArray(competitors)
    ? competitors
        .slice(0, 3)
        .filter((c) => typeof c === "string")
        .map((c) => c.trim())
        .filter((c) => c.length > 0)
    : [];

  const normalizedCompetitors: string[] = [];
  for (const c of competitorUrls) {
    try {
      const cu = normalizeUrl(c);
      if (!isValidPublicUrl(cu)) continue;
      normalizedCompetitors.push(cu.toString());
    } catch {
      // skip invalid competitor url
    }
  }

  const now = new Date().toISOString();
  const auditId = crypto.randomUUID();
  const jobId = crypto.randomUUID();
  const reportId = crypto.randomUUID();
  const proposalId = crypto.randomUUID();

  const ownerUserId = (req as AuthedRequest).userId;

  const audit: StoredAudit = {
    id: auditId,
    ownerUserId,
    url: primary.toString(),
    competitorUrls: normalizedCompetitors,
    createdAt: now,
    jobId,
    reportId,
    proposalId,
  };

  const job: StoredJob = {
    id: jobId,
    auditId,
    status: "pending",
    stage: "queued",
    progressPct: 0,
    createdAt: now,
    reportId,
    proposalId,
  };

  await createAudit(audit);
  await createJob(job);

  // In-process worker (MVP). Fire-and-forget.
  void runAuditJob(jobId);

  res.status(201).json({
    auditId,
    jobId,
    reportId,
    proposalId,
  });
});

auditRoutes.get("/", requireAuth, async (req, res) => {
  const ownerUserId = (req as AuthedRequest).userId;
  const audits = await listAuditsByOwner(ownerUserId);
  res.json({ audits });
});

auditRoutes.get("/:auditId", (_req, res) => {
  res.status(501).json({
    message: "TODO: return audit metadata and linked job/report ids",
  });
});
