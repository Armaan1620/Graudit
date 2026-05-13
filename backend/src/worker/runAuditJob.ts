import { getAuditById } from "../store/auditStore.js";
import { getJobById, updateJob } from "../store/jobStore.js";
import { upsertPages } from "../store/pageStore.js";
import { upsertReport } from "../store/reportStore.js";
import { upsertProposal } from "../store/proposalStore.js";
import type { StoredPage, StoredReport } from "../store/models.js";
import { fetchHtml } from "../services/fetchHtml.js";
import { extractSignals } from "../services/extractSignals.js";
import { generateFindings, scoreReport } from "../services/auditScoring.js";
import { buildDefaultProposal } from "../services/proposalTemplate.js";

function pickKeyPages(links: string[], rootHost: string): string[] {
  const seen = new Set<string>();
  const scored = links
    .filter((u) => {
      try {
        const uu = new URL(u);
        return uu.hostname === rootHost;
      } catch {
        return false;
      }
    })
    .map((u) => {
      const path = new URL(u).pathname.toLowerCase();
      const score =
        (path.includes("contact") ? 5 : 0) +
        (path.includes("about") ? 3 : 0) +
        (path.includes("service") ? 3 : 0) +
        (path.includes("pricing") ? 2 : 0) +
        (path === "/" ? 4 : 0);
      return { u, score };
    })
    .sort((a, b) => b.score - a.score);

  const out: string[] = [];
  for (const { u } of scored) {
    if (seen.has(u)) continue;
    seen.add(u);
    out.push(u);
    if (out.length >= 5) break;
  }
  return out;
}

async function crawlSite(auditId: string, sourceUrl: string, kind: "primary" | "competitor"): Promise<StoredPage[]> {
  const homeRes = await fetchHtml(sourceUrl, 25_000);
  const homeSignals = extractSignals(homeRes.html, homeRes.url);
  const host = new URL(homeRes.url).hostname;

  const keyPages = pickKeyPages([homeRes.url, ...homeSignals.internalLinks], host);
  const pages: StoredPage[] = [];

  for (const url of keyPages) {
    try {
      const res = url === homeRes.url ? homeRes : await fetchHtml(url, 15_000);
      const sig = url === homeRes.url ? homeSignals : extractSignals(res.html, res.url);
      pages.push({
        id: crypto.randomUUID(),
        auditId,
        kind,
        sourceUrl,
        url: res.url,
        fetchedAt: new Date().toISOString(),
        statusCode: res.status,
        title: sig.title,
        metaDescription: sig.metaDescription,
        canonical: sig.canonical,
        h1Count: sig.headings.h1,
        headings: sig.headings,
        imageCount: sig.imageCount,
        imagesMissingAlt: sig.imagesMissingAlt,
        internalLinkCount: sig.internalLinks.length,
        hasContactInfo: sig.hasContactInfo,
        hasForms: sig.hasForms,
        ctaCount: sig.ctaCount,
        trustSignalCount: sig.trustSignalCount,
      });
    } catch {
      // ignore page failures (MVP)
    }
  }

  return pages;
}

export async function runAuditJob(jobId: string): Promise<void> {
  const job = await getJobById(jobId);
  if (!job) return;

  const audit = await getAuditById(job.auditId);
  if (!audit) return;

  // #region agent log
  fetch("http://127.0.0.1:7690/ingest/e789dce8-0bad-4526-89b1-9b05e99e8338", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "05f3e1",
    },
    body: JSON.stringify({
      sessionId: "05f3e1",
      runId: "pre-fix",
      hypothesisId: "H1-H4",
      location: "runAuditJob.ts:entry",
      message: "runAuditJob start",
      data: { jobId, auditId: audit.id, url: audit.url, competitorCount: audit.competitorUrls.length },
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  // #endregion agent log

  await updateJob(jobId, { status: "running", stage: "crawl_primary", progressPct: 5, startedAt: new Date().toISOString() });

  try {
    const primaryPages = await crawlSite(audit.id, audit.url, "primary");

    // #region agent log
    fetch("http://127.0.0.1:7690/ingest/e789dce8-0bad-4526-89b1-9b05e99e8338", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "05f3e1",
      },
      body: JSON.stringify({
        sessionId: "05f3e1",
        runId: "pre-fix",
        hypothesisId: "H1-H3",
        location: "runAuditJob.ts:afterPrimaryCrawl",
        message: "Primary crawl finished",
        data: { jobId, pageCount: primaryPages.length },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion agent log
    await updateJob(jobId, { stage: "crawl_competitors", progressPct: 35 });

    const competitorPages: StoredPage[] = [];
    for (const c of audit.competitorUrls.slice(0, 3)) {
      const pages = await crawlSite(audit.id, c, "competitor");
      competitorPages.push(...pages);
    }

    await updateJob(jobId, { stage: "score", progressPct: 60 });

    const allPages = [...primaryPages, ...competitorPages];
    await upsertPages(audit.id, allPages);

    const findings = generateFindings(primaryPages);
    const scores = scoreReport(primaryPages, findings);

    await updateJob(jobId, { stage: "assemble_report", progressPct: 78 });

    const competitorSummaries: StoredReport["competitorSummaries"] = audit.competitorUrls.slice(0, 3).map((url) => {
      const pages = competitorPages.filter((p) => p.sourceUrl === url);
      const home = pages[0];
      const s = scoreReport(pages, []);
      return {
        url,
        notes: [
          home?.hasContactInfo ? "Contact info visible" : "Contact info unclear",
          (home?.trustSignalCount ?? 0) > 0 ? "Trust signals present" : "Trust signals minimal",
        ],
        scores: {
          conversionReadiness: s.conversionReadiness,
          trust: s.trust,
          messagingClarity: s.messagingClarity,
        },
      };
    });

    const report: StoredReport = {
      id: job.reportId,
      auditId: audit.id,
      createdAt: new Date().toISOString(),
      summary: {
        headline: "Growth audit complete",
        bullets: [
          "Prioritized conversion + trust fixes for a local-service website.",
          "Quick wins identified for messaging clarity and contact paths.",
        ],
      },
      scores,
      topFindings: findings.slice(0, 10),
      pages: primaryPages,
      competitorSummaries,
      nextActions: [
        "Fix the highest-severity conversion blockers first (CTA + contact visibility).",
        "Add trust proof near CTAs (reviews, testimonials, certifications).",
        "Clean up technical hygiene (meta, headings, image alts).",
      ],
    };

    await upsertReport(report);

    await updateJob(jobId, { stage: "assemble_proposal", progressPct: 92 });

    const proposal = buildDefaultProposal({
      proposalId: job.proposalId,
      auditId: audit.id,
      reportId: job.reportId,
      clientWebsite: audit.url,
      report,
    });
    await upsertProposal(proposal);

    await updateJob(jobId, { status: "completed", stage: "done", progressPct: 100, finishedAt: new Date().toISOString() });
  } catch (e) {
    // #region agent log
    fetch("http://127.0.0.1:7690/ingest/e789dce8-0bad-4526-89b1-9b05e99e8338", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "05f3e1",
      },
      body: JSON.stringify({
        sessionId: "05f3e1",
        runId: "pre-fix",
        hypothesisId: "H1-H4",
        location: "runAuditJob.ts:catch",
        message: "runAuditJob failed",
        data: { jobId, error: (e as Error).message },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion agent log

    await updateJob(jobId, {
      status: "failed",
      stage: job.stage,
      progressPct: job.progressPct,
      finishedAt: new Date().toISOString(),
      error: (e as Error).message || "job_failed",
    });
  }
}

