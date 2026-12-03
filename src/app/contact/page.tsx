"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, ExternalLink, Mail, MessageSquare, Send, ShieldCheck } from "lucide-react";
import { SITE_DATA } from "@/data/site";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { TurnstileWidget } from "@/components/contact/TurnstileWidget";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

function ContactFormInner({
  initialTopic,
  initialMessage,
}: {
  initialTopic: string;
  initialMessage: string;
}) {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const formLoadedAtRef = useRef<number>(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState(initialMessage);
  const [website, setWebsite] = useState(""); // Honeypot anti-spam
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken("");
  }, []);

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken("");
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_DATA.owner.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus({
        type: "error",
        text:
          lang === "id"
            ? "Silakan selesaikan verifikasi anti-bot terlebih dahulu."
            : "Please complete the anti-bot verification first.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          website,
          formLoadedAt: formLoadedAtRef.current,
          turnstileToken,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        mode?: string;
        channels?: string[];
      };

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            (lang === "id"
              ? "Gagal mengirim pesan. Periksa kembali isian Anda."
              : "Failed to send message. Please check your input."),
        });
      } else {
        const channelNote =
          data.mode === "local-preview"
            ? lang === "id"
              ? "Pesan berhasil divalidasi (Mode Preview Lokal — aktifkan SMTP/Telegram di .env untuk pengiriman live)."
              : "Message validated (Local Preview Mode — set SMTP/Telegram env vars for live delivery)."
            : lang === "id"
              ? "Pesan terkirim! Terima kasih, Oki akan segera merespons."
              : "Message sent! Thanks, Oki will get back to you soon.";

        setStatus({ type: "success", text: channelNote });
        setName("");
        setEmail("");
        setMessage("");
        formLoadedAtRef.current = Date.now();
      }
    } catch {
      setStatus({
        type: "error",
        text:
          lang === "id"
            ? "Terjadi gangguan koneksi. Coba lagi atau kirim langsung ke email."
            : "Network error. Please retry or email directly.",
      });
    } finally {
      setSubmitting(false);
      if (TURNSTILE_SITE_KEY) {
        setTurnstileToken("");
        setTurnstileResetSignal((prev) => prev + 1);
      }
    }
  };

  const waShortcutUrl = `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(
    `Halo Oki, saya ingin berdiskusi mengenai ${topic}.`
  )}`;

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {lang === "id"
              ? "Mari Diskusikan Sistem atau Ide Aplikasimu"
              : "Let's Discuss Your System or App Idea"}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {lang === "id"
              ? "Terbuka untuk perancangan sistem, pembuatan web app independen (Laravel / Next.js), atau diskusi teknis santai."
              : "Open for system blueprinting, custom web app builds (Laravel / Next.js), or technical collaboration."}
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SITE_DATA.services.map((srv) => (
            <div
              key={srv.id}
              className="rounded-xl border border-hairline bg-surface p-5 shadow-editorial"
            >
              <span className="font-mono text-[11px] font-semibold text-cobalt">
                {t(srv.badge)}
              </span>
              <h2 className="mt-2 font-display text-base font-bold text-ink">
                {t(srv.title)}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {t(srv.description)}
              </p>
              <p className="mt-3 border-t border-hairline pt-2.5 text-[11px] font-medium text-teal">
                {t(srv.idealFor)}
              </p>
            </div>
          ))}
        </div>

        {/* Form + Direct Channels */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-hairline bg-surface p-6 shadow-editorial sm:p-8 lg:col-span-7"
          >
            {/* Hidden Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="font-mono text-xs font-semibold text-ink">
                  {lang === "id" ? "Nama Anda" : "Your Name"}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Budi Santoso"
                  className="mt-1.5 w-full rounded-lg border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="font-mono text-xs font-semibold text-ink">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@domain.com"
                  className="mt-1.5 w-full rounded-lg border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="font-mono text-xs font-semibold text-ink">
                {lang === "id" ? "Topik / Kebutuhan" : "Topic / Inquiry"}
              </label>
              <input
                id="contact-topic"
                type="text"
                required
                minLength={2}
                maxLength={140}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="font-mono text-xs font-semibold text-ink">
                {lang === "id" ? "Detail Pesan / Konteks Sistem" : "Message / System Context"}
              </label>
              <textarea
                id="contact-message"
                rows={6}
                required
                minLength={10}
                maxLength={4000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Ceritakan singkat masalah yang ingin diselesaikan, target pengguna, atau timeline yang diharapkan..."
                    : "Share the problem you want to solve, target users, or expected timeline..."
                }
                className="mt-1.5 w-full rounded-lg border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
              />
            </div>

            {TURNSTILE_SITE_KEY && (
              <div className="pt-1">
                <TurnstileWidget
                  siteKey={TURNSTILE_SITE_KEY}
                  theme={theme}
                  resetSignal={turnstileResetSignal}
                  onVerify={handleTurnstileVerify}
                  onExpire={handleTurnstileExpire}
                  onError={handleTurnstileError}
                />
              </div>
            )}

            {status.type !== "idle" && (
              <div
                className={`rounded-lg border p-3.5 text-xs font-medium ${
                  status.type === "success"
                    ? "border-teal/40 bg-teal-soft text-ink"
                    : "border-signal/40 bg-signal-soft text-ink"
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || (Boolean(TURNSTILE_SITE_KEY) && !turnstileToken)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-cobalt px-5 py-3 font-display text-sm font-bold text-white transition hover:bg-cobalt-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>
                {submitting
                  ? lang === "id"
                    ? "Mengirim..."
                    : "Sending..."
                  : lang === "id"
                    ? "Kirim Pesan (Email + Telegram)"
                    : "Send Message (Email + Telegram)"}
              </span>
            </button>

            <div className="flex items-center gap-2 pt-1 font-mono text-[11px] text-muted">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal" />
              <span>
                {lang === "id"
                  ? "Dilindungi proteksi anti-bot, pembatasan laju, dan validasi server."
                  : "Protected by anti-bot verification, rate limiting, and server validation."}
              </span>
            </div>
          </form>

          {/* Direct Channels */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-hairline bg-surface p-6 shadow-editorial">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                <Mail className="h-4 w-4" />
                <span>{lang === "id" ? "Email Resmi Domain" : "Direct Domain Email"}</span>
              </div>
              <div className="mt-3 font-display text-xl font-bold text-ink">
                {SITE_DATA.owner.email}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {t(SITE_DATA.owner.personalEmailNote)}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-hairline bg-elevated px-3.5 py-2 font-mono text-xs font-semibold text-ink hover:border-cobalt/50"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-teal" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-cobalt" />
                )}
                <span>
                  {copiedEmail
                    ? lang === "id"
                      ? "Email Tersalin!"
                      : "Email Copied!"
                    : lang === "id"
                      ? "Salin Alamat Email"
                      : "Copy Email Address"}
                </span>
              </button>
            </div>

            <div className="rounded-xl border border-hairline bg-surface p-6 shadow-editorial">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal">
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp Shortcut</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {lang === "id"
                  ? "Ingin respons cepat untuk diskusi awal? Klik tombol di bawah untuk membuka chat WhatsApp dengan topik yang sudah terisi."
                  : "Prefer a quick chat? Jump straight to WhatsApp with your selected topic pre-filled."}
              </p>
              <a
                href={waShortcutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-teal/40 bg-teal-soft px-4 py-2.5 font-mono text-xs font-bold text-teal transition hover:bg-teal hover:text-white"
              >
                <span>{lang === "id" ? "Buka WhatsApp" : "Open WhatsApp"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 font-mono text-sm text-muted sm:px-6">
          Loading...
        </div>
      }
    >
      <ContactFormWorkspace />
    </Suspense>
  );
}

function ContactFormWorkspace() {
  const searchParams = useSearchParams();
  const initialTopic = searchParams.get("subject") || "Proyek Web App";
  const initialMessage = searchParams.get("message") || "";
  return (
    <ContactFormInner
      key={`${initialTopic}::${initialMessage}`}
      initialTopic={initialTopic}
      initialMessage={initialMessage}
    />
  );
}
