"use client";

import React from "react";
import { Mail, MapPin, Printer } from "lucide-react";
import { CV_DATA } from "@/data/cv";
import { SITE_DATA } from "@/data/site";
import { APPS_DATA } from "@/data/apps";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function CvPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-blueprint-grid py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Action Bar (Hidden when printing) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-surface p-4 shadow-editorial">
          <div>
            <span className="font-mono text-xs font-semibold text-cobalt">/cv</span>
            <p className="text-xs text-muted">
              {lang === "id"
                ? "Dioptimalkan untuk cetak / Save as PDF (Ctrl+P)."
                : "Formatted for clean Print / Save as PDF (Ctrl+P)."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-cobalt px-4 py-2.5 font-display text-xs font-bold text-white transition hover:bg-cobalt-hover"
          >
            <Printer className="h-4 w-4" />
            <span>{lang === "id" ? "Cetak / Simpan PDF" : "Print / Save PDF"}</span>
          </button>
        </div>

        {/* Printable Resume Sheet */}
        <article className="print-surface rounded-xl border border-hairline bg-surface p-6 shadow-editorial sm:p-10">
          {/* Header */}
          <header className="border-b border-hairline pb-6">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {SITE_DATA.owner.name}
            </h1>
            <p className="mt-1 font-display text-base font-semibold text-cobalt">
              {t(CV_DATA.headline)}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cobalt" />
                {SITE_DATA.owner.city}, {SITE_DATA.owner.country} ({SITE_DATA.owner.timezoneLabel})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-cobalt" />
                {SITE_DATA.owner.email}
              </span>
              <span>https://okiwinarto.com</span>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6 print-keep">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
              {lang === "id" ? "Ringkasan Profil" : "Profile Summary"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/90">
              {t(CV_DATA.summary)}
            </p>
          </section>

          {/* Experience */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
              {lang === "id" ? "Pengalaman & Peran" : "Experience & Roles"}
            </h2>
            <div className="mt-3 space-y-5">
              {CV_DATA.experiences.map((exp, idx) => {
                const list = lang === "id" ? exp.highlights.id : exp.highlights.en;
                return (
                  <div key={idx} className="print-keep border-l-2 border-hairline pl-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-ink">
                        {t(exp.role)}
                      </h3>
                      <span className="font-mono text-xs text-muted tabular-nums">{exp.period}</span>
                    </div>
                    <div className="text-xs font-semibold text-teal">
                      {t(exp.org)} · {exp.location}
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted sm:text-sm">
                      {list.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Education */}
          <section className="mt-7 print-keep">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
              {lang === "id" ? "Pendidikan" : "Education"}
            </h2>
            <div className="mt-3 space-y-3">
              {CV_DATA.education.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-hairline pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {t(edu.degree)} — {edu.school}
                    </h3>
                    <span className="font-mono text-xs text-muted tabular-nums">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {t(edu.notes)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mt-7 print-keep">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
              {lang === "id" ? "Kompetensi Teknis" : "Technical Competencies"}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {CV_DATA.skillGroups.map((group, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-hairline bg-paper p-3.5"
                >
                  <div className="font-display text-xs font-bold text-ink">
                    {t(group.title)}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Apps */}
          <section className="mt-7 print-keep">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
              {lang === "id" ? "Karya & Studi Kasus Pilihan" : "Selected Systems & Projects"}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {APPS_DATA.map((app) => (
                <div key={app.slug} className="rounded-lg border border-hairline bg-paper p-3.5">
                  <div className="font-display text-sm font-bold text-ink">{t(app.title)}</div>
                  <p className="mt-1 text-xs text-muted">{t(app.tagline)}</p>
                  <div className="mt-2 font-mono text-[10px] text-teal">
                    {app.stack.slice(0, 4).join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
