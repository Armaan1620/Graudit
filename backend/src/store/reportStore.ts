import { readJsonFile, writeJsonFile } from "./jsonStore.js";
import type { StoredReport } from "./models.js";

const FILE = "reports.json";

async function readAll(): Promise<StoredReport[]> {
  const data = await readJsonFile<unknown>(FILE, []);
  return Array.isArray(data) ? (data as StoredReport[]) : [];
}

async function writeAll(reports: StoredReport[]): Promise<void> {
  await writeJsonFile(FILE, reports);
}

export async function upsertReport(report: StoredReport): Promise<void> {
  const reports = await readAll();
  const idx = reports.findIndex((r) => r.id === report.id);
  if (idx >= 0) reports[idx] = report;
  else reports.push(report);
  await writeAll(reports);
}

export async function getReportById(id: string): Promise<StoredReport | null> {
  const reports = await readAll();
  return reports.find((r) => r.id === id) ?? null;
}

