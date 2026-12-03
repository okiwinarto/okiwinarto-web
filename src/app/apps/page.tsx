"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Boxes, Layers, ShieldCheck } from "lucide-react";
import { APPS_DATA, type AppCategory } from "@/data/apps";
import { useLanguage } from "@/components/providers/LanguageProvider";

type FilterKey = "all" | AppCategory;

export default function AppsPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>("all");

  const filters: { key: FilterKey; label: { id: string; en: string } }[] = [
    { key: "all", label: { id: "Semua", en: "All" } },
    { key: "nodejs-web", label: { id: "Live · Node.js", en: "Live · Node.js" } },
    { key: "institutional-case", label: { id: "Case Study", en: "Case Study" } },
    { key: "personal-laravel", label: { id: "Blueprint · Laravel", en: "Blueprint · Laravel" } },
  ];

  const visibleApps =
    filter === "all" ? APPS_DATA : APPS_DATA.filter((app) => app.category === filter);

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {lang === "id"
              ? "Etalase Aplikasi & Arsitektur Sistem"
              : "App Showcase & System Architecture"}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {lang === "id"
              ? "Aplikasi produksi Node.js, studi kasus arsitektur sistem instansi (anonim), serta cetak biru sistem Laravel yang siap diterapkan."
              : "Production Node.js platform, anonymized institutional system architecture case study, and deployment-ready Laravel blueprints."}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`min-h-[40px] rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition ${
                  active
                    ? "border-cobalt bg-cobalt text-white"
                    : "border-hairline bg-surface text-muted hover:border-cobalt/50 hover:text-ink"
                }`}
              >
                {t(f.label)}
              </button>
            );
          })}
        </div>

        {/* App Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleApps.map((app) => (
            <article
              key={app.slug}
              className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 shadow-editorial transition hover:border-cobalt/50"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] font-semibold tracking-wider text-muted tabular-nums">
                    <span>{app.shortCode}</span>
                    <span>{app.version}</span>
                  </div>
                  {app.accessType === "case-study-sandbox" ? (
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-teal/30 bg-teal-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal">
                      <ShieldCheck className="h-3 w-3" />
                      Case Study
                    </span>
                  ) : app.accessType === "live-demo" ? (
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-teal/30 bg-teal-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal">
                      <Boxes className="h-3 w-3" />
                      {app.status}
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                      <Layers className="h-3 w-3 text-cobalt" />
                      {app.status}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                  <Link href={`/apps/${app.slug}`} className="hover:text-cobalt">
                    {t(app.title)}
                  </Link>
                </h2>
                <p className="mt-1 text-xs font-semibold text-cobalt">
                  {t(app.tagline)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {t(app.summary)}
                </p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {app.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/apps/${app.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-ink px-4 py-2 font-mono text-xs font-semibold text-paper transition hover:bg-cobalt"
                  >
                    <span>{lang === "id" ? "Buka Detail & Arsitektur" : "Open Case Study"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {app.subdomainUrl && (
                    <a
                      href={app.subdomainUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-hairline bg-paper px-3.5 py-2 font-mono text-xs font-medium text-ink transition hover:border-cobalt/60 hover:text-cobalt"
                    >
                      <span>{lang === "id" ? "Buka Live" : "Open Live"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
