import type { Request, Response, NextFunction } from "express";
import { resolveUserFromToken } from "../services/authService.js";

function readBearer(header: string | undefined): string | null {
  if (!header || !header.startsWith("Bearer ")) return null;
  const token = header.slice("Bearer ".length).trim();
  return token.length > 0 ? token : null;
}

export type AuthedRequest = Request & { userId: string };

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = readBearer(req.headers.authorization);
  if (!token) {
    res.status(401).json({ message: "Missing or invalid Authorization header" });
    return;
  }
  const user = await resolveUserFromToken(token);
  if (!user) {
    res.status(401).json({ message: "Invalid or expired token" });
    return;
  }
  (req as AuthedRequest).userId = user.id;
  next();
}

