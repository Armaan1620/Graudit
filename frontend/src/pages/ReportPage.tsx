import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getJson } from "@/lib/api";
import { useAuth } from "@/context/useAuth";

type Finding = {
  id: string;
  category: string;
  severity: string;
  title: string;
  description: string;
  evidence?: { url?: string; note?: string };
};

type ReportPayload = {
  id: string;
  summary: { headline: string; bullets: string[] };
  scores: Record<string, number>;
  topFindings: Finding[];
  competitorSummaries?: Array<{ url: string; notes: string[] }>;
};

export function ReportPage() {
  const { reportId = "" } = useParams<{ reportId: string }>();
  const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<ReportPayload | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!token) return;
    void (async () => {
      setLoading(true);
      const result = await getJson<ReportPayload>(`/api/reports/${encodeURIComponent(reportId)}`, token);
      if (cancelled) return;
      if (!result.ok) {
        setError(result.message);
        setReport(null);
      } else {
        setError(null);
        setReport(result.data);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [reportId, token]);

  return (
    <>
      <h1 style={{ fontSize: "1.5rem", marginTop: 0 }}>Report</h1>
      {loading ? (
        <p style={{ color: "var(--muted)" }}>Loading…</p>
      ) : error ? (
        <p style={{ color: "rgb(185 28 28)" }}>{error}</p>
      ) : report ? (
        <>
          <div className="card">
            <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>{report.summary?.headline ?? "Summary"}</h2>
            <ul style={{ margin: 0, paddingLeft: "1.25rem", color: "var(--muted)" }}>
              {(report.summary?.bullets ?? []).map((b: string) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Scores</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(report.scores ?? {}).map(([k, v]) => (
                <div key={k} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--input-bg)] p-3">
                  <div className="text-sm font-semibold">{k}</div>
                  <div className="text-sm" style={{ color: "var(--muted)" }}>
                    {String(v)} / 100
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Top findings</h2>
            <div className="space-y-3">
              {(report.topFindings ?? []).map((f) => (
                <div key={f.id} className="rounded-lg border border-[color:var(--border)] bg-white p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted)" }}>
                      {f.category}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted)" }}>
                      {f.severity}
                    </span>
                  </div>
                  <div className="mt-1 font-semibold">{f.title}</div>
                  <p className="m-0 mt-1 text-sm" style={{ color: "var(--muted)" }}>
                    {f.description}
                  </p>
                  {f.evidence?.url ? (
                    <p className="m-0 mt-2 text-sm">
                      <a href={f.evidence.url} target="_blank" rel="noreferrer">
                        Evidence page
                      </a>
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {Array.isArray(report.competitorSummaries) && report.competitorSummaries.length > 0 ? (
            <div className="card">
              <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Competitor snapshot</h2>
              <div className="space-y-3">
                {report.competitorSummaries.map((c) => (
                  <div key={c.url} className="rounded-lg border border-[color:var(--border)] bg-white p-3">
                    <div className="font-semibold">
                      <a href={c.url} target="_blank" rel="noreferrer">
                        {c.url}
                      </a>
                    </div>
                    <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.25rem", color: "var(--muted)" }}>
                      {(c.notes ?? []).map((n: string) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </>
      ) : null}
      <p>
        <Link to={`/report/${reportId}/compare`}>Competitor comparison →</Link>
        {" · "}
        <Link to={`/proposal/${reportId}`}>Edit proposal →</Link>
        {" · "}
        <Link to={`/export/${reportId}`}>Branded export →</Link>
      </p>
    </>
  );
}
