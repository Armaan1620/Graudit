import { readJsonFile, writeJsonFile } from "./jsonStore.js";
import type { StoredJob } from "./models.js";

const FILE = "jobs.json";

async function readAll(): Promise<StoredJob[]> {
  const data = await readJsonFile<unknown>(FILE, []);
  return Array.isArray(data) ? (data as StoredJob[]) : [];
}

async function writeAll(jobs: StoredJob[]): Promise<void> {
  await writeJsonFile(FILE, jobs);
}

export async function createJob(job: StoredJob): Promise<void> {
  const jobs = await readAll();
  jobs.push(job);
  await writeAll(jobs);
}

export async function getJobById(id: string): Promise<StoredJob | null> {
  const jobs = await readAll();
  return jobs.find((j) => j.id === id) ?? null;
}

export async function updateJob(id: string, patch: Partial<StoredJob>): Promise<StoredJob | null> {
  const jobs = await readAll();
  const idx = jobs.findIndex((j) => j.id === id);
  if (idx < 0) return null;
  jobs[idx] = { ...jobs[idx], ...patch };
  await writeAll(jobs);
  return jobs[idx];
}

