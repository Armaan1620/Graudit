import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJson } from "@/lib/api";
import { useAuth } from "@/context/useAuth";

type AuditListItem = {
  id: string;
  url: string;
  createdAt: string;
  jobId: string;
  reportId: string;
  proposalId: string;
};

export function MyAuditsPage() {
  const { token, user, loading } = useAuth();
  const [audits, setAudits] = useState<AuditListItem[]>([]);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!token) return;
    void (async () => {
      const result = await getJson<{ audits: AuditListItem[] }>("/api/audits", token);
      if (cancelled) return;
      if (!result.ok) {
        setErr(result.message);
        return;
      }
      setErr(null);
      setAudits(result.data.audits ?? []);
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  if (loading) return <p style={{ color: "var(--muted)" }}>Loading…</p>;
  if (!user) {
    return (
      <p style={{ color: "var(--muted)" }}>
        Please <Link to="/login">log in</Link> to view saved audits.
      </p>
    );
  }

  return (
    <>
      <h1 style={{ fontSize: "1.5rem", marginTop: 0 }}>My audits</h1>
      {err ? <p style={{ color: "rgb(185 28 28)" }}>{err}</p> : null}
      {audits.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>No audits yet.</p>
      ) : (
        <div className="space-y-3">
          {audits.map((a) => (
            <div key={a.id} className="card">
              <div className="font-semibold">{a.url}</div>
              <div className="text-sm" style={{ color: "var(--muted)" }}>
                {new Date(a.createdAt).toLocaleString()}
              </div>
              <p className="m-0 mt-2 text-sm">
                <Link to={`/audit/${a.jobId}`}>Job</Link>
                {" · "}
                <Link to={`/report/${a.reportId}`}>Report</Link>
                {" · "}
                <Link to={`/proposal/${a.proposalId}`}>Proposal</Link>
                {" · "}
                <Link to={`/export/${a.reportId}`}>Export</Link>
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

