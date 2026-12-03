"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Boxes, Check, Copy, FileText, Mail, MapPin, Wrench } from "lucide-react";
import { MonogramOW } from "@/components/layout/MonogramOW";
import { SITE_DATA } from "@/data/site";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function LinksPage() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_DATA.owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const primaryLinks = [
    {
      href: "/apps",
      icon: Boxes,
      title: { id: "Etalase Aplikasi & Arsitektur", en: "App Showcase & Architecture" },
      sub: { id: "Next.js, studi kasus & cetak biru Laravel", en: "Next.js, case study & Laravel blueprints" },
    },
    {
      href: "/lab",
      icon: Wrench,
      title: { id: "5 Micro-Tools Gratis (/lab)", en: "5 Free Micro-Tools (/lab)" },
      sub: {
        id: "ERD Builder, Scope Estimator, Invoice PDF, WA QR, Image Tool",
        en: "ERD Builder, Scope Estimator, PDF Invoice, WA QR, Image Tool",
      },
    },
    {
      href: "/cv",
      icon: FileText,
      title: { id: "CV Interaktif (Siap Cetak PDF)", en: "Interactive CV (Print-to-PDF)" },
      sub: { id: "UNDIP · Pranata Komputer · Builder", en: "UNDIP · Systems Analyst · Builder" },
    },
    {
      href: "/contact",
      icon: Mail,
      title: { id: "Ajak Diskusi atau Kolaborasi", en: "Start a Project or Say Hello" },
      sub: { id: "Kirim pesan langsung via form", en: "Send a direct message" },
    },
  ];

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-xl border border-hairline bg-surface p-6 text-center shadow-editorial">
          <div className="flex justify-center">
            <MonogramOW className="h-16 w-16" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">
            {SITE_DATA.owner.name}
          </h1>
          <p className="mt-1 font-mono text-xs font-medium text-cobalt">
            {t(SITE_DATA.owner.role)}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-muted">
            <MapPin className="h-3 w-3 text-cobalt" />
            <span>
              {SITE_DATA.owner.city} · {SITE_DATA.owner.timezoneLabel}
            </span>
          </p>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-hairline bg-elevated/80 px-4 py-2.5 font-mono text-xs font-semibold text-ink transition hover:border-cobalt/50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-teal" /> : <Copy className="h-3.5 w-3.5 text-cobalt" />}
            <span>
              {copied
                ? lang === "id"
                  ? "Email Tersalin!"
                  : "Email Copied!"
                : SITE_DATA.owner.email}
            </span>
          </button>

          <div className="mt-6 space-y-2.5 text-left">
            {primaryLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg border border-hairline bg-paper p-3.5 transition hover:border-cobalt/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-cobalt">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-sm font-bold text-ink">
                      {t(item.title)}
                    </div>
                    <div className="truncate text-xs text-muted">{t(item.sub)}</div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 border-t border-hairline pt-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {lang === "id" ? "Kanal Lainnya" : "Elsewhere"}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {SITE_DATA.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-xs font-medium text-ink transition hover:border-cobalt/60"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
