"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Calculator,
  Clock,
  FileSpreadsheet,
  FileText,
  GitBranch,
  ImageDown,
  Layers,
  MapPin,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { UI_COPY } from "@/data/i18n";
import { SITE_DATA } from "@/data/site";
import { APPS_DATA } from "@/data/apps";
import type { NoteMeta } from "@/lib/notes";
import { SystemFlowBlueprint } from "@/components/interactive/SystemFlowBlueprint";

function useCirebonClock(): string {
  const [timeStr, setTimeStr] = useState("--:--");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("id-ID", {
        timeZone: SITE_DATA.owner.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setTimeStr(formatted);
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeStr;
}

const LAB_HIGHLIGHTS = [
  {
    tool: "erd-builder",
    icon: GitBranch,
    name: { id: "System Spec & ERD Builder", en: "System Spec & ERD Builder" },
    tag: { id: "BARU", en: "NEW" },
    desc: {
      id: "Susun tabel, relasi 1:N/N:M, ekspor Mermaid ERD, SQL DDL & SRS.",
      en: "Design entities & relations, export Mermaid ERD, SQL DDL & SRS.",
    },
  },
  {
    tool: "estimator",
    icon: Calculator,
    name: { id: "Scope Estimator", en: "Scope Estimator" },
    desc: {
      id: "Simulasi modul, rekomendasi stack & estimasi minggu pengerjaan.",
      en: "Simulate modules, stack recommendation & build timeline.",
    },
  },
  {
    tool: "invoice",
    icon: FileSpreadsheet,
    name: { id: "Invoice & Kwitansi PDF", en: "PDF Invoice & Receipt" },
    desc: {
      id: "Cetak tagihan atau kwitansi resmi IDR/USD langsung ke PDF.",
      en: "Generate clean IDR/USD invoices & receipts straight to PDF.",
    },
  },
  {
    tool: "whatsapp-qr",
    icon: QrCode,
    name: { id: "WhatsApp Link & QR", en: "WhatsApp Link & QR" },
    desc: {
      id: "Auto-format 628... + unduh kode QR siap cetak SVG/PNG.",
      en: "Auto-format 628... + export print-ready SVG/PNG QR codes.",
    },
  },
  {
    tool: "image-compressor",
    icon: ImageDown,
    name: { id: "Kompresor Gambar Lokal", en: "Local Image Compressor" },
    desc: {
      id: "Konversi & perkecil foto ke WebP/JPEG/PNG 100% di browser.",
      en: "Compress & convert images to WebP/JPEG/PNG locally.",
    },
  },
];

export function HomeClient({ notes }: { notes: NoteMeta[] }) {
  const { lang, t } = useLanguage();
  const timeStr = useCirebonClock();

  const [leadApp, ...otherApps] = APPS_DATA;

  return (
    <div>
      {/* BAND 1: ARCHITECTURAL DRAFTING HERO */}
      <section className="bg-blueprint-grid border-b border-hairline">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0.3, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-7"
            >
              {/* Inline status & metadata strip (not a heading eyebrow) */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-hairline pb-4 font-mono text-xs text-muted">
                <span className="inline-flex items-center gap-1.5 text-ink font-medium">
                  <span className="h-2 w-2 rounded-full bg-teal" />
                  {t(UI_COPY.hero.availabilityOn)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-cobalt" />
                  {t(UI_COPY.footer.cityLine)}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-cobalt" />
                  {timeStr} WIB
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.35rem]">
                {t(UI_COPY.hero.headlineStart)}{" "}
                <span className="text-cobalt">{t(UI_COPY.hero.headlineHighlight)}</span>{" "}
                {t(UI_COPY.hero.headlineEnd)}
              </h1>

              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
                {t(UI_COPY.hero.lead)}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/apps"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cobalt px-5 py-2.5 font-display text-sm font-bold text-white shadow-xs transition hover:bg-cobalt-hover"
                >
                  <span>{t(UI_COPY.hero.ctaPrimary)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:border-cobalt/50 hover:text-cobalt"
                >
                  <span>{t(UI_COPY.hero.ctaSecondary)}</span>
                </Link>
                <Link
                  href="/lab?tool=erd-builder"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-hairline bg-elevated/70 px-3.5 py-2 font-mono text-xs font-medium text-ink transition hover:border-cobalt/50"
                >
                  <GitBranch className="h-3.5 w-3.5 text-cobalt" />
                  <span>{t(UI_COPY.hero.ctaLabShortcut)}</span>
                </Link>
              </div>

              {/* Compact Credentials Strip */}
              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-6">
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {lang === "id" ? "Latar Belakang" : "Credentials"}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-ink">
                      {lang === "id" ? "S1 Teknik Komputer UNDIP" : "B.Eng. Computer Eng · UNDIP"}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {lang === "id" ? "Peran Utama" : "Primary Role"}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-ink">
                      {lang === "id" ? "Pranata Komputer Jabar" : "Systems Analyst · West Java"}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href="/cv"
                    className="inline-flex min-h-[38px] items-center whitespace-nowrap rounded-md border border-hairline bg-surface px-3.5 py-2 font-mono text-xs font-semibold text-ink transition hover:border-cobalt"
                  >
                    {t(UI_COPY.hero.viewCv)}
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex min-h-[38px] items-center whitespace-nowrap rounded-md border border-hairline bg-surface px-3.5 py-2 font-mono text-xs font-medium text-muted transition hover:text-ink"
                  >
                    {t(UI_COPY.hero.viewAbout)}
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Live Interactive System Topology */}
            <motion.div
              initial={{ opacity: 0.4, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="lg:col-span-5"
            >
              <SystemFlowBlueprint />
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 2: COMMITTED DEEP BLUEPRINT NAVY BAND (DUAL-STACK + 5 LAB TOOLS) */}
      <section className="border-b border-hairline bg-blueprint text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Dual-Stack Bridge */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                  <Layers className="h-4 w-4" />
                  <span>{t(UI_COPY.band.bridgeTitle)}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                  PHP · Laravel × Next.js 16
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {t(UI_COPY.band.bridgeDesc)}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200">
                  PHP 8.3 · Laravel
                </span>
                <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200">
                  MySQL / MariaDB
                </span>
                <span className="rounded border border-[#4F86FF]/40 bg-[#4F86FF]/15 px-2.5 py-1 text-[#BFDBFE]">
                  Next.js 16 · Node.js 22
                </span>
              </div>
            </div>

            {/* 5 Browser Micro-Tools Index */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/15 pb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {t(UI_COPY.band.labTitle)}
                  </h2>
                  <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                    {t(UI_COPY.band.labDesc)}
                  </p>
                </div>
                <Link
                  href="/lab"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#93C5FD] hover:text-white"
                >
                  <span>{t(UI_COPY.band.openLab)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {LAB_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.tool}
                      href={`/lab?tool=${item.tool}`}
                      className="group flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.04] p-4 transition hover:border-[#4F86FF]/70 hover:bg-white/[0.08]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Icon className="h-4 w-4 text-[#93C5FD]" />
                          {item.tag && (
                            <span className="rounded bg-[#F59E0B]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FCD34D]">
                              {t(item.tag)}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-display text-sm font-bold text-white group-hover:text-[#93C5FD]">
                          {t(item.name)}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {t(item.desc)}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-[#93C5FD]">
                        <span>{lang === "id" ? "Buka tool" : "Launch"}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: FEATURED APPS & ARCHITECTURE SHOWCASE */}
      <section className="border-b border-hairline bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t(UI_COPY.sections.featuredAppsTitle)}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                {t(UI_COPY.sections.featuredAppsSub)}
              </p>
            </div>
            <Link
              href="/apps"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-cobalt hover:underline"
            >
              <span>{t(UI_COPY.sections.viewAllApps)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Lead Flagship Showcase */}
          {leadApp && (
            <div className="mt-8 rounded-xl border border-cobalt/35 bg-paper p-6 shadow-editorial sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold tracking-wider text-cobalt">
                  {leadApp.shortCode} · {leadApp.version}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-teal/30 bg-teal-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal">
                  <Boxes className="h-3 w-3" />
                  {leadApp.status}
                </span>
              </div>

              <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <h3 className="font-display text-2xl font-bold text-ink">
                    <Link href={`/apps/${leadApp.slug}`} className="hover:text-cobalt">
                      {t(leadApp.title)}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-ink/85">{t(leadApp.tagline)}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {t(leadApp.summary)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {leadApp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
                  <Link
                    href={`/apps/${leadApp.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-cobalt px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-cobalt-hover"
                  >
                    <span>{lang === "id" ? "Bedah Arsitektur" : "Read Architecture"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {leadApp.subdomainUrl && (
                    <a
                      href={leadApp.subdomainUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-hairline bg-surface px-3.5 py-2 font-mono text-xs font-medium text-ink transition hover:border-cobalt"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Secondary Ruled Showcase Grid */}
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {otherApps.map((app) => (
              <div
                key={app.slug}
                className="group flex flex-col justify-between rounded-xl border border-hairline bg-paper p-5 transition hover:border-cobalt/50 hover:shadow-editorial"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-muted">
                      {app.shortCode}
                    </span>
                    {app.accessType === "case-study-sandbox" ? (
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-teal/30 bg-teal-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-teal">
                        <ShieldCheck className="h-3 w-3" />
                        Case Study
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-hairline bg-elevated px-2 py-0.5 font-mono text-[10px] font-medium text-ink">
                        Blueprint
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink group-hover:text-cobalt">
                    <Link href={`/apps/${app.slug}`}>{t(app.title)}</Link>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {t(app.summary)}
                  </p>
                </div>

                <div className="mt-5 border-t border-hairline pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {app.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/apps/${app.slug}`}
                    className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt hover:underline"
                  >
                    <span>{lang === "id" ? "Lihat Detail" : "View Details"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 4: LATEST NOTES / DEVLOG */}
      <section className="border-b border-hairline bg-paper py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t(UI_COPY.sections.notesTitle)}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted">
                {t(UI_COPY.sections.notesSub)}
              </p>
            </div>
            <Link
              href="/notes"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-cobalt hover:underline"
            >
              <span>{t(UI_COPY.sections.viewAllNotes)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface">
            {notes.map((note) => (
              <Link
                key={note.slug}
                href={`/notes/${note.slug}`}
                className="group flex flex-col justify-between gap-4 p-6 transition hover:bg-elevated/45 md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted tabular-nums">
                    <span>{note.date}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5 text-cobalt" />
                      {note.readTimeMinutes} min
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink group-hover:text-cobalt sm:text-xl">
                    {t(note.title)}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                    {t(note.summary)}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5 md:max-w-xs md:justify-end">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 5: ARCHITECTURAL CTA BAND */}
      <section className="bg-blueprint-grid py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-hairline bg-surface p-6 shadow-editorial sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                {t(UI_COPY.sections.ctaBandTitle)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(UI_COPY.sections.ctaBandDesc)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/lab?tool=erd-builder"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-hairline bg-elevated px-4 py-2 font-mono text-xs font-semibold text-ink transition hover:border-cobalt/50"
              >
                <GitBranch className="h-3.5 w-3.5 text-cobalt" />
                <span>{t(UI_COPY.sections.ctaBandBtnErd)}</span>
              </Link>
              <Link
                href="/lab?tool=estimator"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-hairline bg-paper px-4 py-2 font-mono text-xs font-semibold text-ink transition hover:border-cobalt/50"
              >
                <span>{t(UI_COPY.sections.ctaBandBtnEstimator)}</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cobalt px-5 py-2 font-display text-sm font-bold text-white transition hover:bg-cobalt-hover"
              >
                <span>{t(UI_COPY.sections.ctaBandBtnContact)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
