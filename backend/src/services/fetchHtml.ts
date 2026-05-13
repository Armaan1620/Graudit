export type FetchHtmlResult = {
  url: string;
  status: number;
  html: string;
};

export async function fetchHtml(url: string, timeoutMs = 25_000): Promise<FetchHtmlResult> {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    // #region agent log
    fetch("http://127.0.0.1:7690/ingest/e789dce8-0bad-4526-89b1-9b05e99e8338", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "05f3e1",
      },
      body: JSON.stringify({
        sessionId: "05f3e1",
        runId: "pre-fix",
        hypothesisId: "H1",
        location: "fetchHtml.ts:beforeFetch",
        message: "fetchHtml start",
        data: { url, timeoutMs },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion agent log

    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "GrauditBot/0.1 (+https://graudit.local)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("text/html")) {
      throw new Error(`unsupported_content_type:${contentType || "unknown"}`);
    }
    const text = await res.text();
    // Basic cap to avoid runaway (2MB)
    const html = text.length > 2_000_000 ? text.slice(0, 2_000_000) : text;
    // #region agent log
    fetch("http://127.0.0.1:7690/ingest/e789dce8-0bad-4526-89b1-9b05e99e8338", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "05f3e1",
      },
      body: JSON.stringify({
        sessionId: "05f3e1",
        runId: "pre-fix",
        hypothesisId: "H1-H2",
        location: "fetchHtml.ts:afterFetch",
        message: "fetchHtml success",
        data: { url: res.url, status: res.status, contentType, length: html.length },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion agent log
    return { url: res.url, status: res.status, html };
  } finally {
    clearTimeout(t);
  }
}

