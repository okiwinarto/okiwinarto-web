"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import type { AppItem } from "@/data/apps";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function AppCaseStudyClient({ app }: { app: AppItem }) {
  const { lang, t } = useLanguage();
  const modules = lang === "id" ? app.caseStudy.keyModules.id : app.caseStudy.keyModules.en;

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/apps"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted hover:text-cobalt"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "id" ? "Kembali ke /apps" : "Back to /apps"}</span>
        </Link>

        {/* Header Card */}
        <div className="mt-5 rounded-xl border border-hairline bg-surface p-6 shadow-editorial sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-cobalt tabular-nums">
              {app.shortCode} · {app.version} · {app.year}
            </span>
            <span className="rounded border border-hairline bg-elevated px-3 py-1 font-mono text-xs text-ink">
              {app.accessType === "case-study-sandbox" ? "Case Study" : app.status}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {t(app.title)}
          </h1>
          <p className="mt-2 text-base font-medium text-ink/85">{t(app.tagline)}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {t(app.summary)}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {app.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          {app.caseStudy.privacyNote && (
            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-teal/30 bg-teal-soft p-3.5 text-xs text-ink">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <span>{t(app.caseStudy.privacyNote)}</span>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3 border-t border-hairline pt-5">
            {app.subdomainUrl && (
              <a
                href={app.subdomainUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-cobalt px-4 py-2.5 font-display text-sm font-bold text-white transition hover:bg-cobalt-hover"
              >
                <span>{lang === "id" ? "Buka Live Site" : "Open Live Site"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <Link
              href={`/contact?subject=${encodeURIComponent(
                lang === "id"
                  ? `Diskusi Proyek Mirip: ${t(app.title)}`
                  : `Similar System Inquiry: ${t(app.title)}`
              )}`}
              className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-elevated px-4 py-2.5 font-display text-sm font-semibold text-ink transition hover:border-cobalt/50"
            >
              <span>
                {lang === "id" ? "Diskusikan Sistem Serupa" : "Discuss a Similar System"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="mt-6 space-y-4">
          <section className="rounded-xl border border-hairline bg-surface p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              {lang === "id" ? "Masalah Lapangan" : "Problem Context"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {t(app.caseStudy.problem)}
            </p>
          </section>

          <section className="rounded-xl border border-hairline bg-surface p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              {lang === "id" ? "Analisis Sistem" : "System Analysis"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {t(app.caseStudy.systemAnalysis)}
            </p>
          </section>

          <section className="rounded-xl border border-hairline bg-surface p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              {lang === "id" ? "Arsitektur & Solusi" : "Architecture & Solution"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {t(app.caseStudy.architecture)}
            </p>
          </section>

          <section className="rounded-xl border border-hairline bg-surface p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              {lang === "id" ? "Modul Utama" : "Key Modules"}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {modules.map((mod) => (
                <li key={mod} className="flex items-start gap-2.5 text-sm text-ink sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-hairline bg-elevated/70 p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              {lang === "id" ? "Hasil & Pembelajaran" : "Outcome & Takeaway"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink/90 sm:text-base">
              {t(app.caseStudy.outcome)}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
