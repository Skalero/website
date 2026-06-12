import type { VercelRequest, VercelResponse } from "@vercel/node";
import { signToken, buildCookie } from "./_lib/auth";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    res.status(500).json({ error: "ADMIN_PASSWORD nicht konfiguriert." });
    return;
  }
  const { password } = (req.body ?? {}) as { password?: string };
  if (typeof password !== "string" || !password) {
    res.status(400).json({ error: "Passwort fehlt." });
    return;
  }
  if (password !== expected) {
    res.status(401).json({ error: "Falsches Passwort." });
    return;
  }
  res.setHeader("Set-Cookie", buildCookie(signToken()));
  res.status(200).json({ ok: true });
}
