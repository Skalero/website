import { put } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 200 * 1024 * 1024;

const IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "image/gif",
  "image/avif",
]);

const VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/mpeg",
  "video/x-msvideo",
]);

const ALLOWED = new Set([...IMAGE_TYPES, ...VIDEO_TYPES]);

export interface UploadInput {
  filename: string;
  contentType: string;
  buffer: Buffer;
}

export interface UploadResult {
  url: string;
  size: number;
  storage: "blob" | "local";
}

export async function uploadFile(input: UploadInput): Promise<UploadResult> {
  if (!ALLOWED.has(input.contentType)) {
    throw new Error(`Dateityp ${input.contentType || "unbekannt"} nicht erlaubt.`);
  }
  const isVideo = VIDEO_TYPES.has(input.contentType);
  const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (input.buffer.byteLength > maxBytes) {
    throw new Error(`Datei zu groß (max ${maxBytes / 1024 / 1024} MB).`);
  }

  const safeName = input.filename.replace(/[^a-zA-Z0-9._-]+/g, "-").slice(0, 80);
  const key = `${Date.now()}-${safeName}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`skalero/${key}`, input.buffer, {
      access: "public",
      contentType: input.contentType,
      addRandomSuffix: false,
    });
    return { url: blob.url, size: input.buffer.byteLength, storage: "blob" };
  }

  // dev fallback: local filesystem
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, key), input.buffer);
  return { url: `/uploads/${key}`, size: input.buffer.byteLength, storage: "local" };
}
