"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Layers, Send } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const APP_TYPES = [
  { id: "ops", label: { id: "Dashboard / Operasional Bisnis", en: "Operations / Internal Dashboard" }, baseWeeks: 2 },
  { id: "portal", label: { id: "Portal Layanan & Tracking", en: "Self-Service & Tracking Portal" }, baseWeeks: 3 },
  { id: "saas", label: { id: "Micro-SaaS / Produk Publik", en: "Micro-SaaS / Public Web App" }, baseWeeks: 4 },
  { id: "landing", label: { id: "Web Branding & Etalase Cepat", en: "Interactive Branding & Showcase" }, baseWeeks: 1 },
];

const USER_SCALES = [
  { id: "small", label: { id: "Tim Kecil (< 50 user)", en: "Small Team (< 50 users)" }, extraWeeks: 0 },
  { id: "medium", label: { id: "Organisasi / UMKM (50–500 user)", en: "Growing Org (50–500 users)" }, extraWeeks: 1 },
  { id: "public", label: { id: "Publik Luas (500+ user)", en: "Public Scale (500+ users)" }, extraWeeks: 2 },
];

const MODULES = [
  { id: "rbac", label: { id: "Login & Hak Akses Bertingkat (RBAC)", en: "Auth & Role-Based Access (RBAC)" }, weeks: 1 },
  { id: "pdf", label: { id: "Cetak Laporan PDF / Ekspor Excel", en: "PDF Reports & Spreadsheet Export" }, weeks: 1 },
  { id: "notif", label: { id: "Notifikasi WhatsApp / Telegram / Email", en: "WhatsApp / Telegram / Email Alerts" }, weeks: 1 },
  { id: "payment", label: { id: "Payment Gateway / Checkout", en: "Payment Gateway / Checkout" }, weeks: 1.5 },
  { id: "api", label: { id: "Integrasi API Pihak Ketiga", en: "Third-Party API Integration" }, weeks: 1 },
  { id: "ai", label: { id: "Asisten AI / Otomatisasi Cerdas", en: "AI Assistant / Smart Automation" }, weeks: 1.5 },
];

export function AppScopeEstimator() {
  const { lang, t } = useLanguage();
  const router = useRouter();

  const [appType, setAppType] = useState("ops");
  const [scale, setScale] = useState("small");
  const [selectedModules, setSelectedModules] = useState<string[]>(["rbac", "pdf"]);
  const [notes, setNotes] = useState("");

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const typeObj = APP_TYPES.find((a) => a.id === appType) ?? APP_TYPES[0];
    const scaleObj = USER_SCALES.find((s) => s.id === scale) ?? USER_SCALES[0];
    const modWeeks = MODULES.filter((m) => selectedModules.includes(m.id)).reduce(
      (sum, m) => sum + m.weeks,
      0
    );

    const minWeeks = Math.max(1, Math.round(typeObj.baseWeeks + scaleObj.extraWeeks + modWeeks));
    const maxWeeks = Math.max(minWeeks + 1, Math.ceil(minWeeks * 1.35));

    const stack =
      appType === "landing" || selectedModules.includes("ai")
        ? "Next.js 16 + TypeScript + Tailwind CSS (+ MySQL/API)"
        : "Laravel (PHP 8) + MySQL (+ Next.js Frontend opsional)";

    return { typeObj, scaleObj, minWeeks, maxWeeks, stack };
  }, [appType, scale, selectedModules]);

  const handleSendToContact = () => {
    const modLabels = MODULES.filter((m) => selectedModules.includes(m.id))
      .map((m) => `- ${t(m.label)}`)
      .join("\n");

    const subject =
      lang === "id"
        ? `Estimasi Sistem: ${t(estimate.typeObj.label)}`
        : `System Scope: ${t(estimate.typeObj.label)}`;

    const body =
      lang === "id"
        ? `Halo Oki, saya baru saja menyusun rancangan awal di Scope Estimator:\n\nJenis Aplikasi: ${t(estimate.typeObj.label)}\nSkala Pengguna: ${t(estimate.scaleObj.label)}\nRekomendasi Stack: ${estimate.stack}\nEstimasi Durasi: ${estimate.minWeeks}–${estimate.maxWeeks} minggu\n\nModul dipilih:\n${modLabels || "- Belum ada modul tambahan"}\n\nCatatan tambahan:\n${notes || "-"}`
        : `Hi Oki, I drafted an initial scope in your Scope Estimator:\n\nApp Type: ${t(estimate.typeObj.label)}\nUser Scale: ${t(estimate.scaleObj.label)}\nRecommended Stack: ${estimate.stack}\nEstimated Timeline: ${estimate.minWeeks}–${estimate.maxWeeks} weeks\n\nSelected Modules:\n${modLabels || "- None"}\n\nAdditional notes:\n${notes || "-"}`;

    router.push(`/contact?subject=${encodeURIComponent(subject)}&message=${encodeURIComponent(body)}`);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Configurator */}
      <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-6 shadow-editorial lg:col-span-7">
        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion">
            1. {lang === "id" ? "Jenis Aplikasi" : "Application Type"}
          </label>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {APP_TYPES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAppType(item.id)}
                className={`rounded-xl border p-3 text-left text-sm font-medium transition ${
                  appType === item.id
                    ? "border-vermilion bg-vermilion-soft text-ink font-semibold"
                    : "border-hairline bg-paper text-muted hover:text-ink"
                }`}
              >
                {t(item.label)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion">
            2. {lang === "id" ? "Skala Pengguna" : "User Scale"}
          </label>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {USER_SCALES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScale(item.id)}
                className={`rounded-xl border p-3 text-left text-xs font-medium transition sm:text-sm ${
                  scale === item.id
                    ? "border-vermilion bg-vermilion-soft text-ink font-semibold"
                    : "border-hairline bg-paper text-muted hover:text-ink"
                }`}
              >
                {t(item.label)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion">
            3. {lang === "id" ? "Modul Sistem yang Dibutuhkan" : "Required System Modules"}
          </label>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {MODULES.map((mod) => {
              const checked = selectedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-left text-xs font-medium transition sm:text-sm ${
                    checked
                      ? "border-sage bg-sage-soft text-ink font-semibold"
                      : "border-hairline bg-paper text-muted hover:text-ink"
                  }`}
                >
                  <span>{t(mod.label)}</span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      checked
                        ? "border-sage bg-sage text-white"
                        : "border-hairline bg-surface"
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
            4. {lang === "id" ? "Catatan Singkat (Opsional)" : "Brief Context (Optional)"}
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              lang === "id"
                ? "Contoh: butuh migrasi dari data Excel harian..."
                : "Example: migrating daily Excel sheets into one dashboard..."
            }
            className="mt-2 w-full rounded-xl border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-vermilion focus:outline-none"
          />
        </div>
      </div>

      {/* Live Blueprint Summary */}
      <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-elevated/60 p-6 lg:col-span-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sage">
            <Layers className="h-4 w-4" />
            <span>{lang === "id" ? "Ringkasan Rancangan" : "Architecture Preview"}</span>
          </div>

          <div className="mt-4 rounded-xl border border-hairline bg-surface p-4">
            <div className="font-mono text-[11px] uppercase text-muted">
              {lang === "id" ? "Rekomendasi Tech Stack" : "Recommended Stack"}
            </div>
            <div className="mt-1 font-display text-base font-bold text-ink">
              {estimate.stack}
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-hairline bg-surface p-4">
            <div className="font-mono text-[11px] uppercase text-muted">
              {lang === "id" ? "Perkiraan Timeline MVP" : "Rough MVP Timeline"}
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold text-vermilion">
              {estimate.minWeeks}–{estimate.maxWeeks}{" "}
              <span className="text-base font-semibold text-ink">
                {lang === "id" ? "Minggu" : "Weeks"}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              {lang === "id"
                ? "Dengan alur analisis sistem terstruktur + eksekusi AI-Native."
                : "Using structured system analysis + AI-Native build execution."}
            </p>
          </div>

          <div className="mt-4">
            <div className="font-mono text-[11px] uppercase text-muted">
              {lang === "id" ? "Cakupan Modul" : "Included Modules"} ({selectedModules.length})
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-ink">
              {selectedModules.length === 0 ? (
                <li className="text-muted">
                  {lang === "id" ? "Belum ada modul tambahan dipilih." : "No extra modules selected."}
                </li>
              ) : (
                MODULES.filter((m) => selectedModules.includes(m.id)).map((m) => (
                  <li key={m.id} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                    <span>{t(m.label)}</span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSendToContact}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-vermilion px-4 py-3 font-display text-sm font-bold text-white shadow-tactile transition hover:bg-vermilion-hover"
        >
          <Send className="h-4 w-4" />
          <span>
            {lang === "id"
              ? "Kirim Rancangan ke Form Kontak"
              : "Send Blueprint to Contact Form"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
