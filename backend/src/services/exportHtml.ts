import type { StoredProposal, StoredReport } from "../store/models.js";

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}

export function renderExportHtml(params: {
  report: StoredReport;
  proposal: StoredProposal;
}): string {
  const { report, proposal } = params;

  const bullets = (report.summary.bullets ?? [])
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join("");

  const findings = (report.topFindings ?? [])
    .map(
      (f) => `
        <div class="card">
          <div class="meta">${escapeHtml(f.category)} · ${escapeHtml(f.severity)}</div>
          <div class="title">${escapeHtml(f.title)}</div>
          <div class="desc">${escapeHtml(f.description)}</div>
          ${f.evidence?.url ? `<div class="link">${escapeHtml(f.evidence.url)}</div>` : ""}
        </div>
      `,
    )
    .join("");

  const proposalSections = proposal.sections
    .map(
      (s) => `
        <section class="card">
          <h2>${escapeHtml(s.heading)}</h2>
          <div class="pre">${escapeHtml(s.body)}</div>
        </section>
      `,
    )
    .join("");

  const scoreRows = Object.entries(report.scores)
    .map(([k, v]) => `<div class="score"><div class="k">${escapeHtml(k)}</div><div class="v">${v}/100</div></div>`)
    .join("");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(proposal.title)}</title>
    <style>
      :root { --cream:#faf4e3; --sage:#a5a68f; --rose:#d9b2a9; --blush:#f2dbd5; --shell:#ffffff; --text:#454238; --border:#d4d2c6; }
      body { margin: 0; font-family: system-ui, sans-serif; background: var(--cream); color: var(--text); }
      .wrap { max-width: 960px; margin: 0 auto; padding: 28px 18px; }
      .brand { display:flex; align-items:center; gap:12px; margin-bottom: 18px; }
      .brand img { width: 40px; height: 40px; object-fit: contain; }
      .brand .name { font-weight: 700; letter-spacing: -0.01em; font-size: 18px; }
      .sub { color: var(--sage); font-size: 13px; margin-top: 2px; }
      h1 { margin: 10px 0 6px; font-size: 26px; letter-spacing: -0.02em; }
      h2 { margin: 0 0 8px; font-size: 16px; }
      .card { background: var(--shell); border: 1px solid var(--border); border-radius: 12px; padding: 16px 18px; margin: 12px 0; }
      .muted { color: var(--sage); }
      .grid { display:grid; gap:12px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .score { border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; background: #fdfbf7; }
      .score .k { font-size: 12px; color: var(--sage); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
      .score .v { font-size: 14px; font-weight: 700; }
      .meta { font-size: 12px; color: var(--sage); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
      .title { font-weight: 700; margin-top: 4px; }
      .desc { color: var(--sage); margin-top: 6px; }
      .link { margin-top: 10px; font-size: 12px; color: var(--text); }
      ul { margin: 8px 0 0; padding-left: 20px; color: var(--sage); }
      .pre { white-space: pre-wrap; color: var(--text); }
      @media print { body { background: white; } .wrap { padding: 0; } }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="brand">
        <img src="/graudit-logo.png" alt="" />
        <div>
          <div class="name">Graudit</div>
          <div class="sub">Growth audit + proposal export</div>
        </div>
      </div>
      <h1>${escapeHtml(proposal.title)}</h1>
      <div class="muted">${escapeHtml(proposal.clientWebsite)}</div>

      <div class="card">
        <h2>${escapeHtml(report.summary.headline)}</h2>
        <ul>${bullets}</ul>
      </div>

      <div class="card">
        <h2>Scores</h2>
        <div class="grid">${scoreRows}</div>
      </div>

      <div class="card">
        <h2>Top findings</h2>
        ${findings || `<div class="muted">No findings recorded.</div>`}
      </div>

      <div class="card">
        <h2>Proposal</h2>
        ${proposalSections}
      </div>
    </div>
  </body>
</html>`;
}

