import type { VercelRequest, VercelResponse } from "@vercel/node";
import Busboy from "busboy";
import { isAuthed } from "./_lib/auth";
import { uploadFile } from "./_lib/upload";

export const config = {
  api: { bodyParser: false },
};

interface ParsedFile {
  filename: string;
  contentType: string;
  buffer: Buffer;
}

function parseMultipart(req: VercelRequest): Promise<ParsedFile | null> {
  return new Promise((resolve, reject) => {
    const bb = Busboy({ headers: req.headers, limits: { files: 1, fileSize: 200 * 1024 * 1024 } });
    let result: ParsedFile | null = null;
    let oversized = false;

    bb.on("file", (_name, file, info) => {
      const chunks: Buffer[] = [];
      file.on("data", (c: Buffer) => chunks.push(c));
      file.on("limit", () => {
        oversized = true;
      });
      file.on("end", () => {
        if (oversized) return;
        result = {
          filename: info.filename || "upload",
          contentType: info.mimeType || "application/octet-stream",
          buffer: Buffer.concat(chunks),
        };
      });
    });
    bb.on("error", reject);
    bb.on("close", () => {
      if (oversized) reject(new Error("Datei zu groß (max 8 MB)."));
      else resolve(result);
    });

    req.pipe(bb);
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (!isAuthed(req.headers.cookie)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  try {
    const file = await parseMultipart(req);
    if (!file) {
      res.status(400).json({ error: "Keine Datei übermittelt." });
      return;
    }
    const result = await uploadFile(file);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Upload fehlgeschlagen." });
  }
}
