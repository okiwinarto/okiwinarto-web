"use client";

import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Calculator, FileSpreadsheet, GitBranch, ImageDown, QrCode } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SystemSpecErdBuilder } from "@/components/lab/SystemSpecErdBuilder";
import { AppScopeEstimator } from "@/components/lab/AppScopeEstimator";
import { InvoiceGenerator } from "@/components/lab/InvoiceGenerator";
import { WhatsappQrGenerator } from "@/components/lab/WhatsappQrGenerator";
import { ImageCompressor } from "@/components/lab/ImageCompressor";

type ToolId = "erd-builder" | "estimator" | "invoice" | "whatsapp-qr" | "image-compressor";

const TOOLS = [
  {
    id: "erd-builder" as ToolId,
    icon: GitBranch,
    isNew: true,
    name: { id: "System Spec & ERD Builder", en: "System Spec & ERD Builder" },
    desc: {
      id: "Susun tabel, relasi 1:N/N:M, diagram SVG, ekspor Mermaid ERD, SQL DDL & SRS.",
      en: "Design entities & relations, SVG diagram, export Mermaid ERD, SQL DDL & SRS.",
    },
  },
  {
    id: "estimator" as ToolId,
    icon: Calculator,
    name: { id: "App Scope Estimator", en: "App Scope Estimator" },
    desc: {
      id: "Simulasi modul, rekomendasi stack & perkiraan timeline proyek.",
      en: "Simulate modules, stack recommendation & project timeline.",
    },
  },
  {
    id: "invoice" as ToolId,
    icon: FileSpreadsheet,
    name: { id: "Invoice & Kwitansi PDF", en: "PDF Invoice & Receipt" },
    desc: {
      id: "Buat dokumen tagihan/kwitansi rapi dan simpan langsung ke PDF.",
      en: "Build clean invoices or receipts and print straight to PDF.",
    },
  },
  {
    id: "whatsapp-qr" as ToolId,
    icon: QrCode,
    name: { id: "WhatsApp Link & QR", en: "WhatsApp Link & QR" },
    desc: {
      id: "Ubah nomor WA + pesan pembuka menjadi link wa.me & QR PNG/SVG.",
      en: "Turn a WA number + greeting into a wa.me link & PNG/SVG QR.",
    },
  },
  {
    id: "image-compressor" as ToolId,
    icon: ImageDown,
    name: { id: "Kompresor Gambar Lokal", en: "Local Image Compressor" },
    desc: {
      id: "Kompres & konversi ke WebP/JPEG/PNG langsung di browser.",
      en: "Compress & convert to WebP/JPEG/PNG 100% locally in browser.",
    },
  },
];

function isValidTool(value: string | null): value is ToolId {
  return (
    value === "erd-builder" ||
    value === "estimator" ||
    value === "invoice" ||
    value === "whatsapp-qr" ||
    value === "image-compressor"
  );
}

function LabWorkspace() {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramTool = searchParams.get("tool");
  const activeTool: ToolId = isValidTool(paramTool) ? paramTool : "erd-builder";

  const selectTool = (id: ToolId) => {
    router.replace(`/lab?tool=${id}`, { scroll: false });
  };

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="no-print max-w-3xl">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {lang === "id"
              ? "Laboratorium Alat Sistem & Utilitas Klien"
              : "System Blueprint Lab & Client Utilities"}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {lang === "id"
              ? "Lima alat bantu gratis yang berjalan 100% di browser Anda — dari menyusun ERD & spesifikasi sistem hingga invoice PDF dan kompresi media."
              : "Five free utilities running 100% in your browser — from database ERD & system specs to PDF invoicing and local media tools."}
          </p>
        </div>

        {/* Tool Selector Tabs */}
        <div className="no-print mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const active = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => selectTool(tool.id)}
                className={`flex flex-col items-start rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-cobalt bg-surface shadow-editorial ring-1 ring-cobalt/25"
                    : "border-hairline bg-surface/80 hover:border-cobalt/45"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                      active
                        ? "border-cobalt/30 bg-cobalt-soft text-cobalt"
                        : "border-hairline bg-paper text-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  {tool.isNew && (
                    <span className="rounded bg-signal-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-signal">
                      {lang === "id" ? "BARU" : "NEW"}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-sm font-bold text-ink">
                  {t(tool.name)}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">{t(tool.desc)}</p>
              </button>
            );
          })}
        </div>

        {/* Active Tool Panel */}
        <div className="mt-8">
          {activeTool === "erd-builder" && <SystemSpecErdBuilder />}
          {activeTool === "estimator" && <AppScopeEstimator />}
          {activeTool === "invoice" && <InvoiceGenerator />}
          {activeTool === "whatsapp-qr" && <WhatsappQrGenerator />}
          {activeTool === "image-compressor" && <ImageCompressor />}
        </div>
      </div>
    </div>
  );
}

export default function LabPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 font-mono text-sm text-muted sm:px-6">
          Loading Lab...
        </div>
      }
    >
      <LabWorkspace />
    </Suspense>
  );
}
