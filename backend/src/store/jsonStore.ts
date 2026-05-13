import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export function dataPath(filename: string): string {
  return path.join(process.cwd(), "data", filename);
}

export async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  const p = dataPath(filename);
  try {
    const raw = await readFile(p, "utf-8");
    return JSON.parse(raw) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw e;
  }
}

export async function writeJsonFile<T>(filename: string, value: T): Promise<void> {
  const p = dataPath(filename);
  await mkdir(path.dirname(p), { recursive: true });
  await writeFile(p, `${JSON.stringify(value, null, 2)}\n`, "utf-8");
}

