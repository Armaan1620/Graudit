import { useState } from "react";
import { apiUrl } from "@/lib/api";
import { useAuth } from "@/context/useAuth";

export function BrandedExportPreview({ exportId }: { exportId: string }) {
  const [msg, setMsg] = useState<string | null>(null);
  const [exportUrl, setExportUrl] = useState<string | null>(null);
  const { token } = useAuth();

  async function requestExport() {
    setMsg(null);
    setExportUrl(null);
    try {
      const res = await fetch(apiUrl(`/api/export/${encodeURIComponent(exportId)}`), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ format: "html" }),
      });
      const data = (await res.json()) as { message?: string; url?: string };
      if (!res.ok) {
        setMsg(data.message ?? `HTTP ${res.status}`);
        return;
      }
      setExportUrl(data.url ?? null);
      setMsg("Export generated.");
    } catch {
      setMsg("Request failed — is the API running?");
    }
  }

  return (
    <div>
      <div
        className="card"
        style={{
          border: "1px solid var(--border)",
          minHeight: "280px",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.86) 0%, rgba(234,232,236,0.88) 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "1rem",
            paddingBottom: "1rem",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 16,
              background: "var(--accent)",
              opacity: 0.9,
            }}
            aria-hidden
          />
          <div>
            <div style={{ fontWeight: 700 }}>Your agency</div>
            <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              Confidential · {exportId}
            </div>
          </div>
        </div>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
          Cover page / theme placeholder. Wire brand tokens (logo, colors, fonts) from settings
          or tenant config.
        </p>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <button type="button" onClick={() => void requestExport()}>
          Generate export (HTML)
        </button>
      </div>
      {exportUrl ? (
        <p style={{ marginTop: "0.75rem" }}>
          <a href={exportUrl} target="_blank" rel="noreferrer">
            Open export →
          </a>
        </p>
      ) : null}
      {msg && (
        <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: "0.75rem" }}>
          {msg}
        </p>
      )}
    </div>
  );
}
