export function CompetitorPanels({ reportId }: { reportId: string }) {
  const columns = [
    { label: "Your site", id: reportId },
    { label: "Competitor A", id: "—" },
    { label: "Competitor B", id: "—" },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1rem",
      }}
    >
      {columns.map((c) => (
        <div key={c.label} className="card" style={{ marginBottom: 0 }}>
          <h2 style={{ marginTop: 0, fontSize: "1rem" }}>{c.label}</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem", margin: 0 }}>
            Metrics placeholder · {c.id}
          </p>
        </div>
      ))}
    </div>
  );
}
