import { readJsonFile, writeJsonFile } from "./jsonStore.js";
import type { StoredExport } from "./models.js";

const FILE = "exports.json";

async function readAll(): Promise<StoredExport[]> {
  const data = await readJsonFile<unknown>(FILE, []);
  return Array.isArray(data) ? (data as StoredExport[]) : [];
}

async function writeAll(exportsList: StoredExport[]): Promise<void> {
  await writeJsonFile(FILE, exportsList);
}

export async function upsertExport(exp: StoredExport): Promise<void> {
  const exportsList = await readAll();
  const idx = exportsList.findIndex((e) => e.id === exp.id);
  if (idx >= 0) exportsList[idx] = exp;
  else exportsList.push(exp);
  await writeAll(exportsList);
}

export async function getExportById(id: string): Promise<StoredExport | null> {
  const exportsList = await readAll();
  return exportsList.find((e) => e.id === id) ?? null;
}

