export type JobStatus = "pending" | "running" | "completed" | "failed";

export type JobStage =
  | "queued"
  | "crawl_primary"
  | "crawl_competitors"
  | "extract"
  | "score"
  | "assemble_report"
  | "assemble_proposal"
  | "done";

export type StoredAudit = {
  id: string;
  ownerUserId: string;
  url: string;
  competitorUrls: string[];
  createdAt: string;
  jobId: string;
  reportId: string;
  proposalId: string;
};

export type StoredJob = {
  id: string;
  auditId: string;
  status: JobStatus;
  stage: JobStage;
  progressPct: number;
  createdAt: string;
  startedAt?: string;
  finishedAt?: string;
  error?: string;
  reportId: string;
  proposalId: string;
};

export type PageKind = "primary" | "competitor";

export type StoredPage = {
  id: string;
  auditId: string;
  kind: PageKind;
  sourceUrl: string; // site root submitted (primary url or competitor url)
  url: string;
  fetchedAt: string;
  statusCode?: number;
  title?: string;
  metaDescription?: string;
  canonical?: string | null;
  h1Count?: number;
  headings?: { h1: number; h2: number; h3: number };
  imageCount?: number;
  imagesMissingAlt?: number;
  internalLinkCount?: number;
  hasContactInfo?: boolean;
  hasForms?: boolean;
  ctaCount?: number;
  trustSignalCount?: number;
};

export type FindingCategory = "Traffic" | "Conversion" | "Trust" | "Messaging" | "Technical";
export type FindingSeverity = "high" | "medium" | "low";

export type StoredFinding = {
  id: string;
  auditId: string;
  category: FindingCategory;
  severity: FindingSeverity;
  title: string;
  description: string;
  evidence?: { url?: string; note?: string };
};

export type StoredReport = {
  id: string;
  auditId: string;
  createdAt: string;
  summary: {
    headline: string;
    bullets: string[];
  };
  scores: Record<
    "trafficReadiness" | "conversionReadiness" | "trust" | "messagingClarity" | "technicalHygiene",
    number
  >;
  topFindings: StoredFinding[];
  pages: StoredPage[];
  competitorSummaries: Array<{
    url: string;
    notes: string[];
    scores: Pick<StoredReport["scores"], "conversionReadiness" | "trust" | "messagingClarity">;
  }>;
  nextActions: string[];
};

export type StoredProposal = {
  id: string;
  auditId: string;
  reportId: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  clientWebsite: string;
  sections: Array<{
    id: string;
    heading: string;
    body: string;
  }>;
};

export type StoredExport = {
  id: string;
  auditId: string;
  reportId: string;
  proposalId: string;
  createdAt: string;
  htmlPath: string;
};

