import { readJsonFile, writeJsonFile } from "./jsonStore.js";
import type { StoredAudit } from "./models.js";

const FILE = "audits.json";

async function readAll(): Promise<StoredAudit[]> {
  const data = await readJsonFile<unknown>(FILE, []);
  return Array.isArray(data) ? (data as StoredAudit[]) : [];
}

async function writeAll(audits: StoredAudit[]): Promise<void> {
  await writeJsonFile(FILE, audits);
}

export async function createAudit(audit: StoredAudit): Promise<void> {
  const audits = await readAll();
  audits.push(audit);
  await writeAll(audits);
}

export async function getAuditById(id: string): Promise<StoredAudit | null> {
  const audits = await readAll();
  return audits.find((a) => a.id === id) ?? null;
}

export async function listAuditsByOwner(ownerUserId: string): Promise<StoredAudit[]> {
  const audits = await readAll();
  return audits
    .filter((a) => a.ownerUserId === ownerUserId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

