import { useEffect, useState } from "react";
import { apiUrl, getJson } from "@/lib/api";
import { useAuth } from "@/context/useAuth";

type JobStatus = "pending" | "running" | "completed" | "failed";
type JobStage =
  | "queued"
  | "crawl_primary"
  | "crawl_competitors"
  | "extract"
  | "score"
  | "assemble_report"
  | "assemble_proposal"
  | "done";

type JobPayload = {
  id: string;
  status: JobStatus;
  stage: JobStage;
  progressPct: number;
  error: string | null;
  reportId: string;
};

const stageLabels: Record<JobStage, string> = {
  queued: "Queued",
  crawl_primary: "Crawling primary site",
  crawl_competitors: "Crawling competitors",
  extract: "Extracting signals",
  score: "Scoring findings",
  assemble_report: "Assembling report",
  assemble_proposal: "Generating proposal",
  done: "Done",
};

export function AuditProgress({
  jobId,
  onDone,
}: {
  jobId: string;
  onDone: (reportId: string) => void;
}) {
  const { token } = useAuth();
  const [job, setJob] = useState<JobPayload | null>(null);
  const [apiNote, setApiNote] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const url = apiUrl(`/api/jobs/${encodeURIComponent(jobId)}`);

    async function poll() {
      if (!token) return;
      const result = await getJson<JobPayload>(url.replace(apiUrl(""), ""), token);
      if (cancelled) return;
      if (!result.ok) {
        setApiNote(result.message);
        return;
      }
      setJob(result.data);
      setApiNote(null);
      if (result.data.status === "completed") {
        onDone(result.data.reportId);
      }
    }

    void poll();
    const t = setInterval(() => void poll(), 1200);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, [jobId, token, onDone]);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">{job ? stageLabels[job.stage] : "Starting…"}</div>
          <div className="text-sm" style={{ color: "var(--muted)" }}>
            {job ? `${job.progressPct}%` : "—"}
          </div>
        </div>
        <div className="h-2 w-40 overflow-hidden rounded bg-[color:var(--border)]">
          <div
            className="h-full bg-[color:var(--accent)] transition-[width]"
            style={{ width: `${job?.progressPct ?? 5}%` }}
          />
        </div>
      </div>

      {job?.status === "failed" ? (
        <p style={{ marginTop: "1rem", color: "rgb(185 28 28)", fontSize: "0.9rem" }}>
          {job.error ?? "Job failed"}
        </p>
      ) : null}

      {apiNote && (
        <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: "1rem" }}>
          {apiNote}
        </p>
      )}
    </div>
  );
}
