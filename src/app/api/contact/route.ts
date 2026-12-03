import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  website?: string; // honeypot
  formLoadedAt?: number;
  turnstileToken?: string;
}

const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const MIN_FILL_MS = 2500;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
const MAX_URLS_ALLOWED = 2;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function pruneRateLimits(now: number) {
  if (ipHits.size <= 500) return;
  for (const [key, timestamps] of ipHits.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      ipHits.delete(key);
    } else {
      ipHits.set(key, active);
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  pruneRateLimits(now);
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function countUrls(text: string): number {
  const matches = text.match(/(https?:\/\/|www\.)/gi);
  return matches ? matches.length : 0;
}

function getAllowedHosts(): Set<string> {
  const hosts = new Set<string>(["okiwinarto.com", "www.okiwinarto.com", "localhost", "127.0.0.1"]);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    try {
      hosts.add(new URL(siteUrl).hostname.toLowerCase());
    } catch {
      // ignore invalid URL
    }
  }
  return hosts;
}

function isAllowedOrigin(req: NextRequest): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  const originHeader = req.headers.get("origin") || req.headers.get("referer");
  if (!originHeader) return false;
  try {
    const hostname = new URL(originHeader).hostname.toLowerCase();
    return getAllowedHosts().has(hostname);
  } catch {
    return false;
  }
}

async function verifyTurnstile(token: string, remoteIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const form = new URLSearchParams();
    form.set("secret", secret);
    form.set("response", token);
    if (remoteIp && remoteIp !== "unknown") {
      form.set("remoteip", remoteIp);
    }

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error("[contact/turnstile] error:", err);
    return false;
  }
}

export async function POST(req: NextRequest) {
  // 1. Origin / Referer Guard in production
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }

  // 2. Payload size cap (16 KB)
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Ukuran permintaan terlalu besar." }, { status: 413 });
  }

  let rawText = "";
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Ukuran permintaan terlalu besar." }, { status: 413 });
  }

  let body: ContactPayload;
  try {
    body = JSON.parse(rawText) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  // 3. Honeypot silent drop
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "filtered", channels: [] });
  }

  // 4. Rate limit per IP
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { ok: false, error: "Terlalu banyak permintaan. Silakan coba beberapa menit lagi." },
      { status: 429 }
    );
  }

  // 5. Time-trap bot detection
  const now = Date.now();
  const loadedAt = Number(body.formLoadedAt);
  if (
    !Number.isFinite(loadedAt) ||
    loadedAt > now + 5000 ||
    now - loadedAt < MIN_FILL_MS ||
    now - loadedAt > MAX_FORM_AGE_MS
  ) {
    return NextResponse.json(
      { ok: false, error: "Pengiriman terlalu cepat atau sesi formulir kedaluwarsa. Muat ulang dan coba lagi." },
      { status: 400 }
    );
  }

  // 6. Strict input validation & header injection sanitization
  const name = sanitizeHeaderValue(body.name || "");
  const email = (body.email || "").trim();
  const topic = sanitizeHeaderValue(body.topic || "Pertanyaan Umum");
  const message = (body.message || "").trim();

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Nama wajib diisi (2–100 karakter)." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email) || email.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Alamat email tidak valid." },
      { status: 400 }
    );
  }

  if (topic.length < 2 || topic.length > 140) {
    return NextResponse.json(
      { ok: false, error: "Topik wajib diisi (2–140 karakter)." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "Pesan wajib diisi minimal 10 karakter." },
      { status: 400 }
    );
  }

  // 7. Spam link filter
  if (countUrls(`${topic} ${message}`) > MAX_URLS_ALLOWED) {
    return NextResponse.json(
      { ok: false, error: "Terlalu banyak tautan dalam pesan (maksimal 2 tautan)." },
      { status: 400 }
    );
  }

  // 8. Cloudflare Turnstile verification (active automatically when TURNSTILE_SECRET_KEY is configured)
  const turnstileOk = await verifyTurnstile((body.turnstileToken || "").trim(), clientIp);
  if (!turnstileOk) {
    return NextResponse.json(
      { ok: false, error: "Verifikasi anti-bot gagal. Silakan muat ulang dan coba lagi." },
      { status: 400 }
    );
  }

  const channels: string[] = [];
  const errors: string[] = [];

  // Hostinger SMTP Delivery
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const contactTo = process.env.CONTACT_TO_EMAIL || smtpUser || "me@okiwinarto.com";

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || "465");
      const secure = process.env.SMTP_SECURE !== "false" && port === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"okiwinarto.com Contact" <${smtpUser}>`,
        to: contactTo,
        replyTo: email,
        subject: `[okiwinarto.com] ${topic} — dari ${name}`,
        text: `Nama: ${name}\nEmail: ${email}\nTopik: ${topic}\n\nPesan:\n${message}`,
      });
      channels.push("smtp");
    } catch (err) {
      console.error("[contact/smtp] error:", err);
      errors.push("smtp");
    }
  }

  // Telegram Bot Notification
  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;

  if (tgToken && tgChatId) {
    try {
      const tgText = [
        "📩 Pesan Baru dari okiwinarto.com",
        `Nama: ${name}`,
        `Email: ${email}`,
        `Topik: ${topic}`,
        "",
        message,
      ].join("\n");

      const tgRes = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChatId,
          text: tgText,
        }),
      });

      if (tgRes.ok) {
        channels.push("telegram");
      } else {
        errors.push("telegram");
      }
    } catch (err) {
      console.error("[contact/telegram] error:", err);
      errors.push("telegram");
    }
  }

  // Local preview fallback when neither SMTP nor Telegram env vars are set
  if (!smtpHost && !tgToken) {
    console.info("[contact/local-preview]", { name, email, topic, length: message.length });
    return NextResponse.json({
      ok: true,
      mode: "local-preview",
      channels: [],
    });
  }

  if (channels.length === 0 && errors.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Pengiriman gagal diproses. Silakan coba beberapa saat lagi." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: "live",
    channels,
  });
}
