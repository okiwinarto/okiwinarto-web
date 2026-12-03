"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { MonogramOW } from "./MonogramOW";
import { SITE_DATA } from "@/data/site";
import { UI_COPY } from "@/data/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_DATA.owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <footer className="no-print border-t border-hairline bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <MonogramOW className="h-8 w-8" />
              <span className="font-display text-base font-bold text-ink">
                okiwinarto<span className="text-cobalt">.com</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {t(UI_COPY.footer.tagline)}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-ink transition hover:border-cobalt/50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal" />
                    <span>{t(UI_COPY.footer.copiedEmail)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-cobalt" />
                    <span>{SITE_DATA.owner.email}</span>
                  </>
                )}
              </button>
              <Link
                href="/links"
                className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-muted transition hover:text-ink"
              >
                <span>/links</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                {t(UI_COPY.footer.quickLinks)}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/apps" className="text-ink/85 hover:text-cobalt">
                    {t(UI_COPY.nav.apps)}
                  </Link>
                </li>
                <li>
                  <Link href="/lab" className="text-ink/85 hover:text-cobalt">
                    {t(UI_COPY.nav.lab)}
                  </Link>
                </li>
                <li>
                  <Link href="/notes" className="text-ink/85 hover:text-cobalt">
                    {t(UI_COPY.nav.notes)}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                {t(UI_COPY.footer.profileCol)}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-ink/85 hover:text-cobalt">
                    {t(UI_COPY.nav.about)} &amp; /now
                  </Link>
                </li>
                <li>
                  <Link href="/cv" className="text-ink/85 hover:text-cobalt">
                    {t(UI_COPY.nav.cv)} (PDF)
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-ink/85 hover:text-cobalt">
                    {t(UI_COPY.nav.contact)}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                {t(UI_COPY.footer.ecosystem)}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {SITE_DATA.socials.slice(0, 3).map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink/85 hover:text-cobalt"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-hairline pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <span className="tabular-nums">
            © {new Date().getFullYear()} {SITE_DATA.owner.name} · {t(UI_COPY.footer.cityLine)}
          </span>
          <span>Next.js 16 · Tailwind v4 · Architectural Blueprint Studio</span>
        </div>
      </div>
    </footer>
  );
}
