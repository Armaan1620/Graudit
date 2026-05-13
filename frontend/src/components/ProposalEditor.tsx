import { useEffect, useState } from "react";
import { getJson, postJson } from "@/lib/api";
import { useAuth } from "@/context/useAuth";

type ProposalSection = { id: string; heading: string; body: string };
type ProposalPayload = { id: string; title: string; sections: ProposalSection[] };
type ProposalPatchPayload = { id: string; title: string; sections: ProposalSection[] };

export function ProposalEditor({ proposalId }: { proposalId: string }) {
  const { token } = useAuth();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!token) return;
    void (async () => {
      const result = await getJson<ProposalPayload>(`/api/proposals/${encodeURIComponent(proposalId)}`, token);
      if (cancelled) return;
      if (!result.ok) {
        setStatus(result.message);
        return;
      }
      setTitle(result.data.title ?? "");
      const md = (result.data.sections ?? [])
        .map((s) => `## ${s.heading}\n\n${s.body ?? ""}\n`)
        .join("\n")
        .trim();
      setBody(md);
      setStatus(null);
    })();
    return () => {
      cancelled = true;
    };
  }, [proposalId, token]);

  useEffect(() => {
    if (!token) return;
    const t = setTimeout(() => {
      void (async () => {
        const sections = body
          .split(/\n## /g)
          .map((chunk, idx) => (idx === 0 ? chunk : `## ${chunk}`))
          .map((chunk) => chunk.trim())
          .filter(Boolean)
          .map((chunk): ProposalSection => {
            const m = chunk.match(/^##\s+(.+?)\n+/);
            const heading = m?.[1]?.trim() ?? "Section";
            const sectionBody = chunk.replace(/^##\s+(.+?)\n+/, "").trim();
            return { id: crypto.randomUUID(), heading, body: sectionBody };
          });
        const result = await postJson<ProposalPatchPayload>(
          `/api/proposals/${encodeURIComponent(proposalId)}`,
          { title: title || `Proposal ${proposalId}`, sections },
          token,
        );
        setStatus(result.ok ? "Saved" : result.message);
      })();
    }, 700);
    return () => clearTimeout(t);
  }, [body, title, proposalId, token]);

  return (
    <div>
      <div style={{ marginBottom: "0.75rem" }}>
        <label htmlFor="proposal-title">Title</label>
        <input
          id="proposal-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Proposal title"
        />
      </div>
      <label htmlFor="proposal-md">Executive summary & next steps</label>
      <textarea
        id="proposal-md"
        rows={14}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        spellCheck
      />
      <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: 0 }}>
        {status ?? "Autosaving…"}
      </p>
    </div>
  );
}
