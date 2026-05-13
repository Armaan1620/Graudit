import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail, findUserById } from "../store/userStore.js";

const SALT_ROUNDS = 10;

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("JWT_SECRET must be set and at least 16 characters");
  }
  return secret;
}

/** Call at startup so misconfiguration is obvious before any signup writes a user. */
export function warnIfJwtSecretMissing(): void {
  try {
    getJwtSecret();
  } catch {
    console.warn(
      "[auth] JWT_SECRET is missing or shorter than 16 characters. Set it in backend/.env (see .env.example). Sign-up/login will return errors until it is set.",
    );
  }
}

function getJwtExpiresIn(): jwt.SignOptions["expiresIn"] {
  const raw = process.env.JWT_EXPIRES_IN;
  return (raw ?? "7d") as jwt.SignOptions["expiresIn"];
}

export type AuthUserPublic = {
  id: string;
  email: string;
};

export type LoginRegisterResult = {
  token: string;
  user: AuthUserPublic;
};

function toPublic(user: { id: string; email: string }): AuthUserPublic {
  return { id: user.id, email: user.email };
}

export async function registerUser(email: string, password: string): Promise<LoginRegisterResult> {
  getJwtSecret();
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const stored = await createUser({ email, passwordHash });
  const token = signAccessToken(stored.id);
  return { token, user: toPublic(stored) };
}

export async function loginUser(email: string, password: string): Promise<LoginRegisterResult | null> {
  getJwtSecret();
  const stored = await findUserByEmail(email);
  if (!stored) return null;
  const ok = await bcrypt.compare(password, stored.passwordHash);
  if (!ok) return null;
  const token = signAccessToken(stored.id);
  return { token, user: toPublic(stored) };
}

export async function resolveUserFromToken(token: string): Promise<AuthUserPublic | null> {
  try {
    const payload = jwt.verify(token, getJwtSecret()) as { userId?: string };
    const userId = payload.userId;
    if (!userId || typeof userId !== "string") return null;
    const stored = await findUserById(userId);
    return stored ? toPublic(stored) : null;
  } catch {
    return null;
  }
}

function signAccessToken(userId: string): string {
  return jwt.sign({ userId }, getJwtSecret(), { expiresIn: getJwtExpiresIn() });
}
