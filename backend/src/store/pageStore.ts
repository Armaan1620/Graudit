import { readJsonFile, writeJsonFile } from "./jsonStore.js";
import type { StoredPage } from "./models.js";

const FILE = "pages.json";

async function readAll(): Promise<StoredPage[]> {
  const data = await readJsonFile<unknown>(FILE, []);
  return Array.isArray(data) ? (data as StoredPage[]) : [];
}

async function writeAll(pages: StoredPage[]): Promise<void> {
  await writeJsonFile(FILE, pages);
}

export async function upsertPages(auditId: string, pagesToUpsert: StoredPage[]): Promise<void> {
  const pages = await readAll();
  const withoutAudit = pages.filter((p) => p.auditId !== auditId);
  await writeAll([...withoutAudit, ...pagesToUpsert]);
}

export async function listPagesByAudit(auditId: string): Promise<StoredPage[]> {
  const pages = await readAll();
  return pages.filter((p) => p.auditId === auditId);
}

