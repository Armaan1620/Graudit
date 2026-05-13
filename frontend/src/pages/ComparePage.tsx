import { Link, useParams } from "react-router-dom";
import { CompetitorPanels } from "@/components/CompetitorPanels";

export function ComparePage() {
  const { reportId = "" } = useParams<{ reportId: string }>();

  return (
    <>
      <h1 style={{ fontSize: "1.5rem", marginTop: 0 }}>Competitor comparison</h1>
      <p style={{ color: "var(--muted)" }}>
        Data from <code>GET /api/reports/:id/compare</code> — primary vs. competitors.
      </p>
      <CompetitorPanels reportId={reportId} />
      <p style={{ marginTop: "1rem" }}>
        <Link to={`/report/${reportId}`}>← Back to report</Link>
      </p>
    </>
  );
}
