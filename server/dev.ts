import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

import express from "express";
import multer from "multer";
import { signToken, isAuthed, buildCookie, clearCookie } from "../api/_lib/auth";
import { readStoredContent, writeStoredContent } from "../api/_lib/store";
import { uploadFile } from "../api/_lib/upload";

const app = express();
const PORT = Number(process.env.API_PORT) || 3030;
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 200 * 1024 * 1024 },
});

app.use(express.json({ limit: "1mb" }));

const requireAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (!isAuthed(req.headers.cookie)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
};

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, env: "dev" });
});

app.get("/api/me", (req, res) => {
  res.json({ authed: isAuthed(req.headers.cookie) });
});

app.post("/api/login", (req, res) => {
  const { password } = req.body ?? {};
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    res.status(500).json({ error: "ADMIN_PASSWORD nicht konfiguriert (.env.local)." });
    return;
  }
  if (typeof password !== "string" || password.length === 0) {
    res.status(400).json({ error: "Passwort fehlt." });
    return;
  }
  if (password !== expected) {
    res.status(401).json({ error: "Falsches Passwort." });
    return;
  }
  res.setHeader("Set-Cookie", buildCookie(signToken()));
  res.json({ ok: true });
});

app.post("/api/logout", (_req, res) => {
  res.setHeader("Set-Cookie", clearCookie());
  res.json({ ok: true });
});

app.get("/api/content", async (_req, res) => {
  const stored = await readStoredContent();
  res.json({ content: stored });
});

app.put("/api/content", requireAuth, async (req, res) => {
  try {
    const { content } = req.body ?? {};
    if (!content || typeof content !== "object") {
      res.status(400).json({ error: "Ungültiger Body." });
      return;
    }
    const result = await writeStoredContent(content);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Fehler" });
  }
});

app.post("/api/upload", requireAuth, upload.single("file"), async (req, res) => {
  try {
    const file = (req as express.Request & { file?: Express.Multer.File }).file;
    if (!file) {
      res.status(400).json({ error: "Keine Datei übermittelt." });
      return;
    }
    const result = await uploadFile({
      filename: file.originalname,
      contentType: file.mimetype,
      buffer: file.buffer,
    });
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Upload fehlgeschlagen." });
  }
});

app.listen(PORT, () => {
  console.log(`[api] dev server on http://localhost:${PORT}`);
});
