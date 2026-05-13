import { Link, useParams } from "react-router-dom";
import { BrandedExportPreview } from "@/components/BrandedExportPreview";

export function ExportPage() {
  const { exportId = "" } = useParams<{ exportId: string }>();

  return (
    <>
      <h1 style={{ fontSize: "1.5rem", marginTop: 0 }}>Branded export</h1>
      <p style={{ color: "var(--muted)" }}>
        Trigger <code>POST /api/export/:id</code> for PDF/HTML; preview layout below.
      </p>
      <BrandedExportPreview exportId={exportId} />
      <p style={{ marginTop: "1rem" }}>
        <Link to="/">← New audit</Link>
      </p>
    </>
  );
}
