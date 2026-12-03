"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { MonogramOW } from "./MonogramOW";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { UI_COPY } from "@/data/i18n";

export function openCommandTerminal() {
  window.dispatchEvent(new CustomEvent("ow:open-terminal"));
}

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/apps", label: t(UI_COPY.nav.apps) },
    { href: "/lab", label: t(UI_COPY.nav.lab) },
    { href: "/notes", label: t(UI_COPY.nav.notes) },
    { href: "/about", label: t(UI_COPY.nav.about) },
    { href: "/cv", label: t(UI_COPY.nav.cv) },
    { href: "/contact", label: t(UI_COPY.nav.contact) },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-hairline bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg"
          onClick={() => setMobileOpen(false)}
        >
          <MonogramOW className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-base">
              okiwinarto<span className="text-cobalt">.com</span>
            </span>
            <span className="font-mono text-[10px] tracking-wide text-muted">
              SYSTEM ANALYST · WIB
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-cobalt-soft text-cobalt font-semibold"
                    : "text-muted hover:bg-elevated/80 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCommandTerminal}
            className="hidden min-h-[36px] items-center gap-1.5 rounded-md border border-hairline bg-surface px-2.5 py-1.5 font-mono text-xs text-ink/90 transition hover:border-cobalt/50 hover:text-ink sm:inline-flex"
            title="Open Command Palette & CLI (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5 text-cobalt" />
            <span>{t(UI_COPY.nav.terminalBtn)}</span>
            <kbd className="rounded border border-hairline bg-elevated px-1.5 py-0.5 text-[10px] font-semibold text-ink/85">
              ⌘K
            </kbd>
          </button>

          {/* Language Switcher */}
          <div
            className="inline-flex items-center rounded-md border border-hairline bg-surface p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`min-h-[34px] rounded px-2.5 py-1 font-semibold transition ${
                lang === "id"
                  ? "bg-ink text-paper"
                  : "text-muted hover:text-ink"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`min-h-[34px] rounded px-2.5 py-1 font-semibold transition ${
                lang === "en"
                  ? "bg-ink text-paper"
                  : "text-muted hover:text-ink"
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-surface text-ink transition hover:border-cobalt/50 hover:text-cobalt"
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={theme === "dark" ? "Light Mode" : "Dark Mode"}
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-signal" />
            ) : (
              <Moon className="h-4 w-4 text-ink" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-surface text-ink md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-paper px-4 py-3 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md border px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "border-cobalt/40 bg-cobalt-soft text-cobalt font-semibold"
                    : "border-hairline bg-surface text-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openCommandTerminal();
            }}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-3 py-2 font-mono text-xs text-ink"
          >
            <Command className="h-3.5 w-3.5 text-cobalt" />
            <span>{t(UI_COPY.nav.terminalBtn)} (Ctrl+K)</span>
          </button>
        </div>
      )}
    </header>
  );
}
