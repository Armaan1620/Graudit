import type { StoredFinding, StoredProposal, StoredReport } from "../store/models.js";

function pickTop(findings: StoredFinding[], severity: "high" | "medium" | "low", n: number) {
  return findings.filter((f) => f.severity === severity).slice(0, n);
}

export function buildDefaultProposal(params: {
  proposalId: string;
  auditId: string;
  reportId: string;
  clientWebsite: string;
  report: StoredReport;
}): StoredProposal {
  const now = new Date().toISOString();
  const highs = pickTop(params.report.topFindings, "high", 3);
  const meds = pickTop(params.report.topFindings, "medium", 3);

  const problemBullets = [...highs, ...meds]
    .slice(0, 5)
    .map((f) => `- ${f.title}: ${f.description}`);

  const scopeBullets = [
    "- Clarify above-the-fold offer + primary CTA (call / booking / quote).",
    "- Add trust blocks (reviews, testimonials, badges) adjacent to CTAs.",
    "- Improve contact paths (header/footer phone, click-to-call on mobile, simple form).",
    "- Technical hygiene pass (titles/meta, headings, canonical, image alts).",
  ];

  const timeline = [
    "- Week 1: Messaging + CTA hierarchy, quick wins on homepage.",
    "- Week 2: Trust + proof sections, contact flow improvements.",
    "- Week 3: Technical cleanup + key service pages.",
    "- Week 4: QA + launch + measurement baseline.",
  ];

  return {
    id: params.proposalId,
    auditId: params.auditId,
    reportId: params.reportId,
    createdAt: now,
    updatedAt: now,
    title: `Growth plan for ${new URL(params.clientWebsite).hostname}`,
    clientWebsite: params.clientWebsite,
    sections: [
      {
        id: crypto.randomUUID(),
        heading: "Overview",
        body:
          "This proposal is generated from an evidence-backed growth audit focused on lead capture, trust, and messaging clarity for local-service businesses.",
      },
      {
        id: crypto.randomUUID(),
        heading: "What’s likely costing leads today",
        body: problemBullets.join("\n") || "- We found several opportunities to improve conversion and trust.",
      },
      {
        id: crypto.randomUUID(),
        heading: "Recommended scope (MVP)",
        body: scopeBullets.join("\n"),
      },
      {
        id: crypto.randomUUID(),
        heading: "Timeline",
        body: timeline.join("\n"),
      },
      {
        id: crypto.randomUUID(),
        heading: "Next step",
        body: "Reply with 2–3 times that work for a 20-minute walkthrough of the audit and implementation plan.",
      },
    ],
  };
}

