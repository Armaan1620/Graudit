# How the audit app fits together

This document describes the **intended end-to-end flow** and how the **current skeleton** wires the React frontend to the Express backend. Use it as a map while you implement real crawl, jobs, and report logic.

---

## Big picture

| Piece | Role |
|--------|------|
| **Frontend** (`frontend/`) | Vite + React SPA. React Router drives URLs. The browser calls the API over HTTP (CORS). |
| **Backend** (`backend/`) | Express API. Will eventually orchestrate crawls, background jobs, storage, and PDF/HTML export. |

The frontend and backend are **two separate processes**: typically `http://localhost:3000` (Vite) and `http://localhost:4000` (Express). They only talk through `fetch` to `/api/...` endpoints.

---

## Configuration

- **Frontend API base URL:** `VITE_API_URL` in `.env` / `.env.local` (see `frontend/.env.example`). Used by `src/lib/api.ts` to build absolute URLs like `http://localhost:4000/api/jobs/demo-job`.
- **Backend port:** `PORT` (default **4000**).
- **CORS:** `CLIENT_ORIGIN` should match where the SPA is served (**`http://localhost:3000`** in dev). Set in backend `.env`.

If CORS blocks requests, align `CLIENT_ORIGIN` with your Vite URL.

---

## Frontend routes (user journey)

Defined in `frontend/src/App.tsx`:

| Path | Screen | Purpose (target product) |
|------|--------|---------------------------|
| `/` | Home | Enter seed URL → start audit. |
| `/login` | Auth | Log in or sign up (JWT stored in the browser). |
| `/audit/:jobId` | Audit progress | Show pipeline state; poll or stream job status. |
| `/report/:reportId` | Report | Show findings, scores, narrative. |
| `/report/:reportId/compare` | Compare | Side-by-side vs competitors. |
| `/proposal/:proposalId` | Proposal | Edit client-facing proposal (linked to a report or deal). |
| `/export/:exportId` | Export | Branded PDF/HTML preview and download. |

Unknown paths redirect to `/`.

**IDs today:** The skeleton often reuses the same string (e.g. `demo-job`, `reportId` from the URL) as a stand-in for real database IDs.

---

## Backend API surface (what the UI will call)

Mounted in `backend/src/index.ts`:

| Prefix | Intended use |
|--------|----------------|
| `GET /health` | Liveness check. |
| `/api/auth` | Register, login (`POST`), and current user (`GET /me` with JWT). |
| `/api/audits` | Create audit from URL(s); return job/audit ids. |
| `/api/crawl` | Internal or worker-triggered crawl steps. |
| `/api/jobs/:jobId` | Job status + progress for the progress screen. |
| `/api/reports/:reportId` | Full report payload for the report page. |
| `/api/reports/:reportId/compare` | Competitor comparison payload. |
| `/api/proposals/:proposalId` | Load / save proposal drafts. |
| `/api/export/:exportId` | Generate or fetch branded export artifacts. |

Most route handlers still return **501** with a short message — they are **stubs** until you implement persistence and pipelines. Add orchestration modules under `backend/src/services/` as you build them.

---

## Target end-to-end flow (conceptual)

This is the flow the skeleton is structured around; arrows are HTTP or internal worker calls you will add later.

```mermaid
flowchart LR
  subgraph browser [Browser SPA]
    H[Home URL form]
    A[Audit progress]
    R[Report]
    C[Compare]
    P[Proposal]
    E[Export]
  end

  subgraph api [Express API]
    Audits["/api/audits"]
    Jobs["/api/jobs"]
    Reports["/api/reports"]
    Compare["/api/reports/.../compare"]
    Props["/api/proposals"]
    Exp["/api/export"]
    Crawl["/api/crawl"]
  end

  subgraph workers [To implement]
    Q[Job queue]
    W[Worker: crawl + extract + score]
  end

  H -->|"POST seed URL"| Audits
  Audits --> Q
  H -->|"navigate"| A
  A -->|"GET poll"| Jobs
  Q --> W
  W --> Crawl
  W --> Reports
  A -->|"when done"| R
  R --> C
  R --> P
  R --> E
  R -->|"GET"| Reports
  C -->|"GET"| Compare
  P -->|"GET/PATCH"| Props
  E -->|"POST"| Exp
```

**Typical sequencing:**

1. User submits URL on **`/`** → frontend should **`POST /api/audits`** with `{ url }` (or similar).
2. Backend creates an **audit** record, enqueues **job(s)**, responds with **`jobId`** (and maybe `auditId` / `reportId` placeholders).
3. Frontend navigates to **`/audit/:jobId`** → **`GET /api/jobs/:jobId`** on an interval or via SSE/WebSocket until status is terminal.
4. On success, user opens **`/report/:reportId`** → **`GET /api/reports/:reportId`**.
5. Compare / proposal / export pages call their respective endpoints above.

Today, some UI pieces **simulate** steps (e.g. demo timers) or call the API and show a note when the response is **501** or the server is down.

---

## How to read the code on disk

- **`frontend/src/main.tsx`** — Bootstraps React, `BrowserRouter`, styles.
- **`frontend/src/App.tsx`** — Route table only.
- **`frontend/src/pages/*`** — One file per major screen; compose components and read URL params with `useParams()`.
- **`frontend/src/components/*`** — Reusable UI (nav, forms, progress, panels).
- **`frontend/src/lib/api.ts`** — Single place to fix API base URL logic.
- **`backend/src/index.ts`** — Express app, CORS, JSON body, route mounting.
- **`backend/src/routes/*.ts`** — HTTP handlers (replace 501 stubs with real behavior).
- **`backend/src/services/*.ts`** — Non-HTTP modules you import from routes or workers.

---

## Local development commands

From two terminals:

```bash
# API
cd backend && npm run dev   # or npm start

# SPA
cd frontend && npm run dev
```

Then open the URL Vite prints (usually **http://localhost:3000**).

---

## What to implement next (suggested order)

1. **`POST /api/audits`** — Validate URL, create rows, enqueue job, return ids.
2. **`GET /api/jobs/:jobId`** — Return real status/progress from your queue/store.
3. Worker pipeline — crawl + content extraction → persisted pages/features.
4. **`GET /api/reports/:id`** — Aggregate into the shape your report UI expects.
5. **`GET .../compare`**, **`proposals`**, **`export`** — Layer on once the core report exists.

---

*This file is project documentation only; it is safe to extend as your architecture evolves.*
