import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { postJson } from "@/lib/api";
import { useAuth } from "@/context/useAuth";

export function UrlAuditForm() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [url, setUrl] = useState("");
  const [competitors, setCompetitors] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    if (!user || !token) {
      setBusy(false);
      setError("Please log in to run an audit.");
      return;
    }

    const competitorUrls = competitors
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3);

    const result = await postJson<{
      auditId: string;
      jobId: string;
      reportId: string;
      proposalId: string;
    }>(
      "/api/audits",
      { url, competitors: competitorUrls },
      token,
    );
    setBusy(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    void navigate(`/audit/${result.data.jobId}`);
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="seed-url">Website URL</label>
      <input
        id="seed-url"
        name="url"
        type="url"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
      />
      <div style={{ marginTop: "0.75rem" }}>
        <label htmlFor="competitors">Competitors (optional, 1 per line)</label>
        <textarea
          id="competitors"
          name="competitors"
          rows={3}
          placeholder={"https://competitor1.com\nhttps://competitor2.com"}
          value={competitors}
          onChange={(e) => setCompetitors(e.target.value)}
        />
      </div>
      <div style={{ marginTop: "1rem" }}>
        <button type="submit" disabled={busy}>
          {busy ? "Starting…" : "Run audit"}
        </button>
      </div>
      {error ? (
        <p style={{ marginTop: "0.75rem", color: "rgb(185 28 28)", fontSize: "0.9rem" }}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
