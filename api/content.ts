import type { VercelRequest, VercelResponse } from "@vercel/node";
import { isAuthed } from "./_lib/auth";
import { readStoredContent, writeStoredContent } from "./_lib/store";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "GET" || req.method === "HEAD") {
    const stored = await readStoredContent();
    res.status(200).json({ content: stored });
    return;
  }

  if (req.method === "PUT") {
    if (!isAuthed(req.headers.cookie)) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    const { content } = (req.body ?? {}) as { content?: unknown };
    if (!content || typeof content !== "object") {
      res.status(400).json({ error: "Ungültiger Body." });
      return;
    }
    try {
      const result = await writeStoredContent(content);
      res.status(200).json({ ok: true, ...result });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : "Fehler" });
    }
    return;
  }

  res.status(405).json({ error: "Method not allowed" });
}
