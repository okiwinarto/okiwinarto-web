"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Command, Search, Terminal, X } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SITE_DATA } from "@/data/site";
import { APPS_DATA } from "@/data/apps";

interface TerminalLine {
  id: number;
  type: "input" | "output";
  text: string;
}

interface PaletteEntry {
  id: string;
  labelId: string;
  labelEn: string;
  hint: string;
  keywords: string;
  action: () => void;
}

const QUICK_COMMANDS = [
  "whoami",
  "apps",
  "lab",
  "erd",
  "stack",
  "cirebon",
  "theme",
  "lang",
  "cv",
  "contact",
  "help",
];

export function CommandTerminal() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"palette" | "cli">("palette");
  const [query, setQuery] = useState("");
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: "output",
      text: "okiwinarto.com CLI v2.0 — help | whoami | apps | lab | erd | stack | theme | lang",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineIdRef = useRef(2);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("ow:open-terminal", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("ow:open-terminal", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open, mode]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [lines]);

  const filteredEntries = useMemo(() => {
    const navigateTo = (href: string) => {
      setOpen(false);
      router.push(href);
    };

    const paletteEntries: PaletteEntry[] = [
      {
        id: "lab-erd",
        labelId: "Lab: System Spec & Mermaid ERD Builder",
        labelEn: "Lab: System Spec & Mermaid ERD Builder",
        hint: "/lab?tool=erd-builder",
        keywords: "erd sql mermaid spec database blueprint diagram srs",
        action: () => navigateTo("/lab?tool=erd-builder"),
      },
      {
        id: "lab-estimator",
        labelId: "Lab: App Scope Estimator",
        labelEn: "Lab: App Scope Estimator",
        hint: "/lab?tool=estimator",
        keywords: "estimator scope timeline budget modul",
        action: () => navigateTo("/lab?tool=estimator"),
      },
      {
        id: "lab-invoice",
        labelId: "Lab: Invoice & Kwitansi PDF",
        labelEn: "Lab: PDF Invoice & Receipt",
        hint: "/lab?tool=invoice",
        keywords: "invoice kwitansi pdf tagihan receipt",
        action: () => navigateTo("/lab?tool=invoice"),
      },
      {
        id: "lab-wa",
        labelId: "Lab: WhatsApp Link & QR Generator",
        labelEn: "Lab: WhatsApp Link & QR Generator",
        hint: "/lab?tool=whatsapp-qr",
        keywords: "whatsapp qr link wa",
        action: () => navigateTo("/lab?tool=whatsapp-qr"),
      },
      {
        id: "lab-img",
        labelId: "Lab: Kompresor Gambar Lokal",
        labelEn: "Lab: Local Image Compressor",
        hint: "/lab?tool=image-compressor",
        keywords: "image compressor webp jpeg png foto",
        action: () => navigateTo("/lab?tool=image-compressor"),
      },
      ...APPS_DATA.map((app) => ({
        id: `app-${app.slug}`,
        labelId: `Aplikasi: ${app.title.id}`,
        labelEn: `App: ${app.title.en}`,
        hint: `/apps/${app.slug}`,
        keywords: `${app.shortCode} ${app.slug} ${app.stack.join(" ")}`,
        action: () => navigateTo(`/apps/${app.slug}`),
      })),
      {
        id: "nav-notes",
        labelId: "Catatan Sistem & Devlog",
        labelEn: "System Notes & Devlog",
        hint: "/notes",
        keywords: "notes blog artikel devlog laravel nodejs",
        action: () => navigateTo("/notes"),
      },
      {
        id: "nav-cv",
        labelId: "CV Interaktif (Cetak PDF)",
        labelEn: "Interactive CV (Print PDF)",
        hint: "/cv",
        keywords: "cv resume undip pemprov jabar pengalaman",
        action: () => navigateTo("/cv"),
      },
      {
        id: "nav-about",
        labelId: "Tentang Oki, /now & /uses",
        labelEn: "About Oki, /now & /uses",
        hint: "/about",
        keywords: "about tentang now uses stack",
        action: () => navigateTo("/about"),
      },
      {
        id: "nav-contact",
        labelId: "Hubungi Oki / Diskusi Proyek",
        labelEn: "Contact Oki / Project Inquiry",
        hint: "/contact",
        keywords: "contact kontak email whatsapp telegram",
        action: () => navigateTo("/contact"),
      },
      {
        id: "action-theme",
        labelId: `Ganti Tema (${theme === "light" ? "Ke Blueprint Navy Dark" : "Ke Alabaster Light"})`,
        labelEn: `Switch Theme (${theme === "light" ? "To Blueprint Navy Dark" : "To Alabaster Light"})`,
        hint: "theme",
        keywords: "theme tema dark light mode",
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "action-lang",
        labelId: `Ganti Bahasa (${lang === "id" ? "Ke English" : "Ke Indonesia"})`,
        labelEn: `Switch Language (${lang === "id" ? "To English" : "To Indonesian"})`,
        hint: "lang",
        keywords: "lang language bahasa indonesia english",
        action: () => {
          toggleLang();
          setOpen(false);
        },
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return paletteEntries.slice(0, 8);
    return paletteEntries.filter((entry) => {
      const hay = `${entry.labelId} ${entry.labelEn} ${entry.hint} ${entry.keywords}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, router, theme, toggleTheme, lang, toggleLang]);

  const appendOutput = (cmd: string, text: string) => {
    const id1 = lineIdRef.current++;
    const id2 = lineIdRef.current++;
    setLines((prev) => [
      ...prev,
      { id: id1, type: "input", text: cmd },
      { id: id2, type: "output", text },
    ]);
  };

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      const nextId = lineIdRef.current++;
      setLines([
        {
          id: nextId,
          type: "output",
          text:
            lang === "id"
              ? "Terminal dibersihkan. Ketik `help` untuk daftar perintah."
              : "Terminal cleared. Type `help` for commands.",
        },
      ]);
      return;
    }

    if (cmd === "help") {
      appendOutput(
        cmd,
        lang === "id"
          ? "Perintah: whoami | apps | lab | erd | notes | about | cv | contact | stack | cirebon | theme | lang | clear"
          : "Commands: whoami | apps | lab | erd | notes | about | cv | contact | stack | cirebon | theme | lang | clear"
      );
      return;
    }

    if (cmd === "whoami") {
      appendOutput(
        cmd,
        lang === "id"
          ? "Oki Winarto — S1 Teknik Komputer UNDIP, ASN Pranata Komputer Pemprov Jabar, System Analyst & AI-Native App Builder di Cirebon."
          : "Oki Winarto — B.Eng. Computer Engineering (UNDIP), Civil Servant Systems Analyst (West Java), & AI-Native App Builder in Cirebon."
      );
      return;
    }

    if (cmd === "stack") {
      appendOutput(
        cmd,
        "Main Hub: Next.js 16 + React 19 + TypeScript + Tailwind v4 (Node.js 22) | Business Apps: PHP 8.3 + Laravel + MySQL | Design: Architectural Blueprint Studio."
      );
      return;
    }

    if (cmd === "cirebon") {
      const nowWib = new Intl.DateTimeFormat("id-ID", {
        timeZone: SITE_DATA.owner.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      appendOutput(
        cmd,
        lang === "id"
          ? `Cirebon, Jawa Barat — pukul ${nowWib} WIB (UTC+7). Siap diskusi arsitektur sistem.`
          : `Cirebon, Indonesia — local time is ${nowWib} WIB (UTC+7). Open for system architecture discussions.`
      );
      return;
    }

    if (cmd === "theme") {
      const next = theme === "light" ? "dark" : "light";
      toggleTheme();
      appendOutput(
        cmd,
        lang === "id"
          ? `Tema diganti ke ${next === "dark" ? "Blueprint Navy (Dark)" : "Drafting Alabaster (Light)"}.`
          : `Switched theme to ${next === "dark" ? "Blueprint Navy (Dark)" : "Drafting Alabaster (Light)"}.`
      );
      return;
    }

    if (cmd === "lang") {
      const next = lang === "id" ? "EN" : "ID";
      toggleLang();
      appendOutput(cmd, `Language switched to ${next}.`);
      return;
    }

    const routes: Record<string, string> = {
      home: "/",
      apps: "/apps",
      lab: "/lab",
      erd: "/lab?tool=erd-builder",
      estimator: "/lab?tool=estimator",
      notes: "/notes",
      about: "/about",
      cv: "/cv",
      links: "/links",
      contact: "/contact",
    };

    if (routes[cmd]) {
      appendOutput(
        cmd,
        lang === "id" ? `Membuka ${routes[cmd]}...` : `Navigating to ${routes[cmd]}...`
      );
      setTimeout(() => {
        setOpen(false);
        router.push(routes[cmd]);
      }, 180);
      return;
    }

    appendOutput(
      cmd,
      lang === "id"
        ? `Perintah "${cmd}" tidak dikenali. Ketik \`help\` untuk melihat daftar perintah.`
        : `Unknown command "${cmd}". Type \`help\` to list available commands.`
    );
  };

  const handleCliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/45 px-4 pt-16 backdrop-blur-xs sm:pt-24"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-hairline bg-surface shadow-2xl"
          >
            {/* Header & Mode Switch */}
            <div className="flex items-center justify-between border-b border-hairline bg-elevated px-4 py-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMode("palette")}
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-xs font-medium transition ${
                    mode === "palette"
                      ? "bg-cobalt text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <Command className="h-3.5 w-3.5" />
                  <span>{lang === "id" ? "Navigasi Cepat" : "Command Palette"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("cli")}
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-xs font-medium transition ${
                    mode === "cli"
                      ? "bg-cobalt text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>CLI</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-1 text-muted hover:bg-surface hover:text-ink"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mode === "palette" ? (
              <div>
                <div className="flex items-center gap-2.5 border-b border-hairline bg-surface px-4 py-3">
                  <Search className="h-4 w-4 shrink-0 text-cobalt" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && filteredEntries[0]) {
                        e.preventDefault();
                        filteredEntries[0].action();
                      }
                    }}
                    placeholder={
                      lang === "id"
                        ? "Cari rute, tool /lab (erd, invoice, qr), aplikasi, atau aksi..."
                        : "Search routes, /lab tools (erd, invoice, qr), apps, or actions..."
                    }
                    className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
                  />
                </div>

                <div className="max-h-80 divide-y divide-hairline overflow-y-auto bg-paper/50">
                  {filteredEntries.length === 0 ? (
                    <div className="px-4 py-6 text-center font-mono text-xs text-muted">
                      {lang === "id"
                        ? "Tidak ada hasil yang cocok. Coba mode CLI untuk perintah manual."
                        : "No matching results. Try CLI mode for direct commands."}
                    </div>
                  ) : (
                    filteredEntries.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={entry.action}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-elevated/70"
                      >
                        <span className="text-sm font-medium text-ink">
                          {lang === "id" ? entry.labelId : entry.labelEn}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-muted">
                          {entry.hint}
                          <ArrowRight className="h-3 w-3 text-cobalt" />
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div
                  ref={scrollRef}
                  className="max-h-60 space-y-2 overflow-y-auto bg-paper/70 px-4 py-3 font-mono text-xs leading-relaxed"
                >
                  {lines.map((line) => (
                    <div key={line.id}>
                      {line.type === "input" ? (
                        <div className="text-cobalt">
                          <span className="mr-2 text-muted">$</span>
                          {line.text}
                        </div>
                      ) : (
                        <div className="text-ink/90">{line.text}</div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-hairline bg-elevated/60 px-4 py-2.5">
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => executeCommand(cmd)}
                      className="rounded border border-hairline bg-surface px-2 py-1 font-mono text-[11px] text-muted transition hover:border-cobalt/60 hover:text-cobalt"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={handleCliSubmit}
                  className="flex items-center gap-2 border-t border-hairline bg-surface px-4 py-3"
                >
                  <span className="font-mono text-sm font-bold text-cobalt">&gt;</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Ketik perintah (misal: whoami, erd, apps, theme)..."
                        : "Type a command (e.g. whoami, erd, apps, theme)..."
                    }
                    className="w-full bg-transparent font-mono text-xs text-ink placeholder:text-muted/70 focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded bg-ink px-2.5 py-1 font-mono text-xs font-medium text-paper transition hover:bg-cobalt"
                  >
                    Run
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
