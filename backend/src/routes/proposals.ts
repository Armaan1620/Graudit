import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { getProposalById, patchProposal } from "../store/proposalStore.js";

export const proposalRoutes = Router();

proposalRoutes.get("/:proposalId", requireAuth, async (req, res) => {
  const proposalId = req.params.proposalId;
  const proposal = await getProposalById(proposalId);
  if (!proposal) {
    res.status(404).json({ message: "Proposal not found" });
    return;
  }
  res.json(proposal);
});

proposalRoutes.patch("/:proposalId", requireAuth, async (req, res) => {
  const proposalId = req.params.proposalId;
  const { title, sections } = req.body as {
    title?: unknown;
    sections?: unknown;
  };
  if (typeof title !== "string" || !Array.isArray(sections)) {
    res.status(400).json({ message: "title (string) and sections (array) required" });
    return;
  }

  const updated = await patchProposal(proposalId, {
    title,
    sections: sections as any,
    updatedAt: new Date().toISOString(),
  });
  if (!updated) {
    res.status(404).json({ message: "Proposal not found" });
    return;
  }
  res.json(updated);
});
