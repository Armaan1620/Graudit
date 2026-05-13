import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type StoredUser = {
  id: string;
  email: string;
  passwordHash: string;
};

const DATA_PATH = path.join(process.cwd(), "data", "users.json");

async function readUsers(): Promise<StoredUser[]> {
  try {
    const raw = await readFile(DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

async function writeUsers(users: StoredUser[]): Promise<void> {
  await mkdir(path.dirname(DATA_PATH), { recursive: true });
  await writeFile(DATA_PATH, `${JSON.stringify(users, null, 2)}\n`, "utf-8");
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function findUserByEmail(email: string): Promise<StoredUser | undefined> {
  const normalized = normalizeEmail(email);
  const users = await readUsers();
  return users.find((u) => normalizeEmail(u.email) === normalized);
}

export async function findUserById(id: string): Promise<StoredUser | undefined> {
  const users = await readUsers();
  return users.find((u) => u.id === id);
}

export async function createUser(input: Omit<StoredUser, "id"> & { email: string }): Promise<StoredUser> {
  const users = await readUsers();
  const email = normalizeEmail(input.email);
  if (users.some((u) => normalizeEmail(u.email) === email)) {
    throw new Error("email_taken");
  }
  const user: StoredUser = {
    id: crypto.randomUUID(),
    email,
    passwordHash: input.passwordHash,
  };
  users.push(user);
  await writeUsers(users);
  return user;
}
