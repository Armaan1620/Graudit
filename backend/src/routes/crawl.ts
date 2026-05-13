import { Router } from "express";

export const crawlRoutes = Router();

/** Orchestrate crawl for a seed URL (typically called by job worker). */
crawlRoutes.post("/run", (_req, res) => {
  res.status(501).json({
    message: "TODO: orchestrate crawl — fetch, queue links, persist pages",
  });
});
