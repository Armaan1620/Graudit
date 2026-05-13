import { Router } from "express";
import {
  loginUser,
  registerUser,
  resolveUserFromToken,
} from "../services/authService.js";

export const authRoutes = Router();

function readBearer(header: string | undefined): string | null {
  if (!header || !header.startsWith("Bearer ")) return null;
  const token = header.slice("Bearer ".length).trim();
  return token.length > 0 ? token : null;
}

function validateEmail(email: unknown): email is string {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateSignupPassword(password: unknown): password is string {
  return typeof password === "string" && password.length >= 8;
}

function validateLoginPassword(password: unknown): password is string {
  return typeof password === "string" && password.length > 0;
}

authRoutes.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body as { email?: unknown; password?: unknown };
    if (!validateEmail(email) || !validateSignupPassword(password)) {
      res.status(400).json({
        message: "Valid email and password (min 8 characters) required",
      });
      return;
    }
    const result = await registerUser(email, password);
    res.status(201).json(result);
  } catch (e) {
    if ((e as Error).message === "email_taken") {
      res.status(409).json({ message: "An account with this email already exists" });
      return;
    }
    if ((e as Error).message.startsWith("JWT_SECRET")) {
      res.status(500).json({
        message:
          "Server auth is not configured: set JWT_SECRET in backend/.env (at least 16 characters). See .env.example.",
      });
      return;
    }
    throw e;
  }
});

authRoutes.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body as { email?: unknown; password?: unknown };
    if (!validateEmail(email) || !validateLoginPassword(password)) {
      res.status(400).json({
        message: "Valid email and password required",
      });
      return;
    }
    const result = await loginUser(email, password);
    if (!result) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }
    res.json(result);
  } catch (e) {
    if ((e as Error).message.startsWith("JWT_SECRET")) {
      res.status(500).json({
        message:
          "Server auth is not configured: set JWT_SECRET in backend/.env (at least 16 characters). See .env.example.",
      });
      return;
    }
    throw e;
  }
});

authRoutes.get("/me", async (req, res) => {
  try {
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
    res.json({ user });
  } catch (e) {
    if ((e as Error).message.startsWith("JWT_SECRET")) {
      res.status(500).json({
        message:
          "Server auth is not configured: set JWT_SECRET in backend/.env (at least 16 characters). See .env.example.",
      });
      return;
    }
    throw e;
  }
});
