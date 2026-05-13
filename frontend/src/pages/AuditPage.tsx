import { useNavigate, useParams } from "react-router-dom";
import { AuditProgress } from "@/components/AuditProgress";

export function AuditPage() {
  const { jobId = "" } = useParams<{ jobId: string }>();
  const navigate = useNavigate();

  return (
    <>
      <h1 style={{ fontSize: "1.5rem", marginTop: 0 }}>Audit in progress</h1>
      <p style={{ color: "var(--muted)" }}>
        Job <code>{jobId}</code> — poll <code>GET /api/jobs/:jobId</code> or use SSE.
      </p>
      <div className="card">
        <AuditProgress
          jobId={jobId}
          onDone={(reportId) => {
            void navigate(`/report/${reportId}`);
          }}
        />
      </div>
    </>
  );
}
