import "dotenv/config";
import cors from "cors";
import express from "express";
import { warnIfJwtSecretMissing } from "./services/authService.js";
import { authRoutes } from "./routes/auth.js";
import { auditRoutes } from "./routes/audits.js";
import { crawlRoutes } from "./routes/crawl.js";
import { exportRoutes } from "./routes/export.js";
import { jobRoutes } from "./routes/jobs.js";
import { proposalRoutes } from "./routes/proposals.js";
import { reportRoutes } from "./routes/reports.js";

const app = express();
const port = Number(process.env.PORT) || 4000;
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:3000";

app.use(
  cors({ origin: clientOrigin, credentials: true }),
);
app.use(express.json({ limit: "2mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRoutes);
app.use("/api/audits", auditRoutes);
app.use("/api/crawl", crawlRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/proposals", proposalRoutes);
app.use("/api/export", exportRoutes);

warnIfJwtSecretMissing();

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
