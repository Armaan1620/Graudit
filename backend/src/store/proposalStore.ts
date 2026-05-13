import { readJsonFile, writeJsonFile } from "./jsonStore.js";
import type { StoredProposal } from "./models.js";

const FILE = "proposals.json";

async function readAll(): Promise<StoredProposal[]> {
  const data = await readJsonFile<unknown>(FILE, []);
  return Array.isArray(data) ? (data as StoredProposal[]) : [];
}

async function writeAll(proposals: StoredProposal[]): Promise<void> {
  await writeJsonFile(FILE, proposals);
}

export async function upsertProposal(proposal: StoredProposal): Promise<void> {
  const proposals = await readAll();
  const idx = proposals.findIndex((p) => p.id === proposal.id);
  if (idx >= 0) proposals[idx] = proposal;
  else proposals.push(proposal);
  await writeAll(proposals);
}

export async function getProposalById(id: string): Promise<StoredProposal | null> {
  const proposals = await readAll();
  return proposals.find((p) => p.id === id) ?? null;
}

export async function patchProposal(
  id: string,
  patch: Pick<StoredProposal, "title" | "sections" | "updatedAt">,
): Promise<StoredProposal | null> {
  const proposals = await readAll();
  const idx = proposals.findIndex((p) => p.id === id);
  if (idx < 0) return null;
  proposals[idx] = { ...proposals[idx], ...patch };
  await writeAll(proposals);
  return proposals[idx];
}

