"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { NoteMeta } from "@/lib/notes";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function NotesListClient({ notes }: { notes: NoteMeta[] }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {lang === "id" ? "Catatan Sistem & Eksplorasi" : "System Notes & Build Logs"}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {lang === "id"
            ? "Tulisan pendek seputar analisis sistem, transisi dari Laravel ke Node.js, dan cara menjaga kualitas aplikasi di era AI."
            : "Short field notes on systems analysis, moving between Laravel and Node.js, and shipping high-craft software in the AI era."}
        </p>

        <div className="mt-10 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface shadow-editorial">
          {notes.map((note) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="group block p-6 transition hover:bg-elevated/45"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted tabular-nums">
                <span>{note.date}</span>
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-cobalt" />
                  {note.readTimeMinutes} {lang === "id" ? "menit baca" : "min read"}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold text-ink group-hover:text-cobalt sm:text-2xl">
                {t(note.title)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {t(note.summary)}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cobalt">
                  <span>{lang === "id" ? "Baca" : "Read"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
