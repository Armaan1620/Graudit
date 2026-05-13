import { Link, useParams } from "react-router-dom";
import { ProposalEditor } from "@/components/ProposalEditor";

export function ProposalPage() {
  const { proposalId = "" } = useParams<{ proposalId: string }>();

  return (
    <>
      <h1 style={{ fontSize: "1.5rem", marginTop: 0 }}>Proposal</h1>
      <p style={{ color: "var(--muted)" }}>
        Autosave to <code>PATCH /api/proposals/:id</code> from the client.
      </p>
      <div className="card">
        <ProposalEditor proposalId={proposalId} />
      </div>
      <p>
        <Link to={`/export/${proposalId}`}>Preview export →</Link>
      </p>
    </>
  );
}
