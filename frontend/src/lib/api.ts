const raw = import.meta.env.VITE_API_URL;
const base = typeof raw === "string" && raw.length > 0 ? raw.replace(/\/$/, "") : "http://localhost:4000";

export function apiUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export type ApiJsonResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string };

function parseJsonBody(text: string): unknown {
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

function messageFromBody(body: unknown, fallback: string): string {
  if (
    typeof body === "object" &&
    body !== null &&
    "message" in body &&
    typeof (body as { message: unknown }).message === "string"
  ) {
    return (body as { message: string }).message;
  }
  return fallback;
}

export async function getJson<T>(path: string, token?: string | null): Promise<ApiJsonResult<T>> {
  const headers = new Headers();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const res = await fetch(apiUrl(path), { headers });
  const text = await res.text();
  const body = parseJsonBody(text);
  if (!res.ok) {
    return { ok: false, status: res.status, message: messageFromBody(body, res.statusText) };
  }
  return { ok: true, data: body as T };
}

export async function postJson<T>(path: string, json: unknown, token?: string | null): Promise<ApiJsonResult<T>> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(apiUrl(path), {
    method: "POST",
    headers,
    body: JSON.stringify(json),
  });
  const text = await res.text();
  const body = parseJsonBody(text);
  if (!res.ok) {
    return { ok: false, status: res.status, message: messageFromBody(body, res.statusText) };
  }
  return { ok: true, data: body as T };
}
