import { promises as fs } from "fs";
import path from "path";

const isProd =
  process.env.VERCEL === "1" || process.env.NODE_ENV === "production";

const TMP_PATH = "/tmp/skalero-v2-content.json";
const REPO_PATH = path.join(process.cwd(), "content.runtime.json");

export async function readStoredContent(): Promise<unknown | null> {
  const target = isProd ? TMP_PATH : REPO_PATH;
  try {
    const raw = await fs.readFile(target, "utf-8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function writeStoredContent(content: unknown): Promise<{ persistent: boolean }> {
  const target = isProd ? TMP_PATH : REPO_PATH;
  await fs.writeFile(target, JSON.stringify(content, null, 2), "utf-8");
  return { persistent: !isProd };
}
