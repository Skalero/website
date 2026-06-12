import type { VercelRequest, VercelResponse } from "@vercel/node";
import { clearCookie } from "./_lib/auth";

export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader("Set-Cookie", clearCookie());
  res.status(200).json({ ok: true });
}
