import fs from "fs";
import path from "path";
import type { LandingDocument, LandingMeta } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getAllSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(".json", ""));
}

export function getAllLandings(): LandingMeta[] {
  return getAllSlugs().map((slug) => {
    const doc = getLanding(slug);
    return { ...doc.meta, slug };
  });
}

export function getLanding(slug: string): LandingDocument {
  const filePath = path.join(CONTENT_DIR, `${slug}.json`);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as LandingDocument;
}
