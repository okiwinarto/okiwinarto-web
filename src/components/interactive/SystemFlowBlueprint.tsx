"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Database, Layers, Rocket } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { UI_COPY } from "@/data/i18n";

const STAGES = [
  {
    id: "problem",
    num: "01",
    icon: Layers,
    label: { id: "Friksi & Scope", en: "Problem & Scope" },
    heading: {
      id: "Menyaring masalah nyata sebelum menyentuh kode",
      en: "Isolating the real operational bottleneck first",
    },
    detail: {
      id: "Menangkap alur kerja manual dan memisahkan fitur inti dari kebutuhan sekunder agar sistem langsung memecahkan akar masalah.",
      en: "Mapping manual friction and separating core domain requirements from noise before a single file is scaffolded.",
    },
    artifactCode: "SCOPE -> actors[3] · rules[5] · mvp_boundary",
    output: { id: "Problem Statement & MVP Boundary", en: "Problem Statement & MVP Boundary" },
  },
  {
    id: "analysis",
    num: "02",
    icon: Database,
    label: { id: "ERD & Spec", en: "ERD & Spec" },
    heading: {
      id: "Skema relasi database & kontrak alur status",
      en: "Relational schema & explicit state contracts",
    },
    detail: {
      id: "Merancang normalisasi tabel, matriks hak akses (RBAC), state machine pengajuan, dan edge case agar arsitektur tahan lama.",
      en: "Modeling normalized tables, RBAC permission matrices, workflow state transitions, and boundary guards.",
    },
    artifactCode: "users(1)──(N)tickets──(N)audit_logs [FK strict]",
    output: { id: "ERD, SRS & Permission Matrix", en: "ERD, SRS & Permission Matrix" },
  },
  {
    id: "ai",
    num: "03",
    icon: Cpu,
    label: { id: "AI Orchestration", en: "AI Orchestration" },
    heading: {
      id: "Eksekusi cepat di Antigravity dengan audit manusia",
      en: "Disciplined AI build loops under architectural review",
    },
    detail: {
      id: "Menggerakkan agent coding memakai spesifikasi jernih untuk membangun modul Laravel maupun Next.js tanpa bloat.",
      en: "Directing coding agents with exact specs to build lean Laravel or Next.js modules with zero over-engineering.",
    },
    artifactCode: "spec.md -> laravel/next -> lint + tsc + audit",
    output: { id: "Kode Teruji & Bebas Slop", en: "Audited, Minimal Production Code" },
  },
  {
    id: "shipped",
    num: "04",
    icon: Rocket,
    label: { id: "Live Ship", en: "Live Ship" },
    heading: {
      id: "Deploy rapi & berdampak di produksi",
      en: "Deployed cleanly with measurable reliability",
    },
    detail: {
      id: "Aplikasi bisnis Laravel maupun hub Next.js 16 berjalan stabil di Node.js/PHP runtime dengan keamanan endpoint terjaga.",
      en: "Production Laravel apps and Next.js 16 hubs running smoothly with hardened endpoints and clear documentation.",
    },
    artifactCode: "HTTP 200 · TLS · Turnstile + SMTP + Telegram",
    output: { id: "Sistem Produksi Siap Pakai", en: "Production System in Active Use" },
  },
];

export function SystemFlowBlueprint() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(1);
  const current = STAGES[activeIdx];
  const ActiveIcon = current.icon;

  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-surface shadow-blueprint">
      {/* Top Blueprint Header Strip */}
      <div className="flex items-center justify-between border-b border-hairline bg-elevated/70 px-4 py-2.5">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-ink">
          {t(UI_COPY.blueprint.panelTitle)}
        </span>
        <span className="font-mono text-[11px] text-cobalt">
          {t(UI_COPY.blueprint.interactiveHint)}
        </span>
      </div>

      {/* Interactive SVG Topology Connector */}
      <div className="border-b border-hairline bg-paper/70 px-4 py-4">
        <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-4">
          {/* Background horizontal connector rail on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 8"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-5 left-[12%] hidden h-2 w-[76%] sm:block"
          >
            <line
              x1="0"
              y1="4"
              x2="400"
              y2="4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              className="text-hairline"
            />
            <line
              x1="0"
              y1="4"
              x2={activeIdx === 0 ? 0 : activeIdx === 1 ? 133 : activeIdx === 2 ? 266 : 400}
              y2="4"
              stroke="currentColor"
              strokeWidth="2"
              className="text-cobalt transition-all duration-300"
            />
          </svg>

          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const active = idx === activeIdx;
            const passed = idx <= activeIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative z-10 flex flex-col items-center rounded-lg border px-2 py-2.5 text-center transition ${
                  active
                    ? "border-cobalt bg-surface text-ink shadow-xs"
                    : passed
                      ? "border-cobalt/35 bg-surface/80 text-ink hover:border-cobalt"
                      : "border-hairline bg-surface/60 text-muted hover:border-ink/30 hover:text-ink"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-md border font-mono text-[10px] font-bold tabular-nums transition ${
                    active
                      ? "border-cobalt bg-cobalt text-white"
                      : passed
                        ? "border-cobalt/40 bg-cobalt-soft text-cobalt"
                        : "border-hairline bg-elevated text-muted"
                  }`}
                >
                  {stage.num}
                </span>
                <Icon
                  className={`mt-2 h-3.5 w-3.5 ${active ? "text-cobalt" : "text-muted"}`}
                />
                <span className="mt-1 font-display text-[11px] font-semibold leading-tight text-ink">
                  {t(stage.label)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Spec Readout */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0.4, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="space-y-3 p-4 sm:p-5"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-cobalt/30 bg-cobalt-soft text-cobalt">
            <ActiveIcon className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-sm font-bold leading-snug text-ink sm:text-base">
              {t(current.heading)}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
              {t(current.detail)}
            </p>
          </div>
        </div>

        <div className="rounded-md border border-hairline bg-paper px-3 py-2 font-mono text-[11px] text-ink">
          <span className="text-cobalt">$ </span>
          {current.artifactCode}
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-2.5 font-mono text-[11px]">
          <span className="text-muted">{t(UI_COPY.blueprint.activeOutputLabel)}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-teal">
            <ArrowRight className="h-3 w-3" />
            {t(current.output)}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
