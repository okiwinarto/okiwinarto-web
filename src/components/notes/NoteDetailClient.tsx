"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { NoteItem } from "@/lib/notes";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function NoteDetailClient({ note }: { note: NoteItem }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/notes"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted hover:text-cobalt"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "id" ? "Kembali ke /notes" : "Back to /notes"}</span>
        </Link>

        <header className="mt-6 rounded-xl border border-hairline bg-surface p-6 shadow-editorial sm:p-8">
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-cobalt" />
              {note.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-teal" />
              {note.readTimeMinutes} {lang === "id" ? "menit baca" : "min read"}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            {t(note.title)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">{t(note.summary)}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-xs text-muted"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <div
          className="prose-editorial mt-6 rounded-xl border border-hairline bg-surface p-6 shadow-editorial sm:p-10"
          dangerouslySetInnerHTML={{ __html: t(note.html) }}
        />
      </article>
    </div>
  );
}
