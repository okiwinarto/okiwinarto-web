import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { BiText } from "@/components/providers/LanguageProvider";

export interface NoteMeta {
  slug: string;
  date: string;
  readTimeMinutes: number;
  tags: string[];
  title: BiText;
  summary: BiText;
}

export interface NoteItem extends NoteMeta {
  html: BiText;
}

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

function parseBilingualMarkdown(rawContent: string): { idMd: string; enMd: string } {
  const marker = "<!-- EN -->";
  const idx = rawContent.indexOf(marker);
  if (idx === -1) {
    return { idMd: rawContent.trim(), enMd: rawContent.trim() };
  }
  const idMd = rawContent.slice(0, idx).trim();
  const enMd = rawContent.slice(idx + marker.length).trim();
  return { idMd, enMd };
}

export function getAllNotes(): NoteMeta[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  const files = fs.readdirSync(NOTES_DIR).filter((f) => f.endsWith(".md"));

  const notes = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const { idMd } = parseBilingualMarkdown(content);
    const words = idMd.split(/\s+/).filter(Boolean).length;
    const readTimeMinutes = Math.max(2, Math.ceil(words / 180));

    return {
      slug,
      date: String(data.date ?? "2026-11-29"),
      readTimeMinutes,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      title: {
        id: String(data.title_id ?? data.title ?? slug),
        en: String(data.title_en ?? data.title_id ?? data.title ?? slug),
      },
      summary: {
        id: String(data.summary_id ?? ""),
        en: String(data.summary_en ?? data.summary_id ?? ""),
      },
    } satisfies NoteMeta;
  });

  return notes.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getNoteBySlug(slug: string): NoteItem | null {
  const filePath = path.join(NOTES_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const { idMd, enMd } = parseBilingualMarkdown(content);
  const words = idMd.split(/\s+/).filter(Boolean).length;
  const readTimeMinutes = Math.max(2, Math.ceil(words / 180));

  const idHtml = marked.parse(idMd, { async: false }) as string;
  const enHtml = marked.parse(enMd, { async: false }) as string;

  return {
    slug,
    date: String(data.date ?? "2026-11-29"),
    readTimeMinutes,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    title: {
      id: String(data.title_id ?? data.title ?? slug),
      en: String(data.title_en ?? data.title_id ?? data.title ?? slug),
    },
    summary: {
      id: String(data.summary_id ?? ""),
      en: String(data.summary_en ?? data.summary_id ?? ""),
    },
    html: {
      id: idHtml,
      en: enHtml,
    },
  };
}
