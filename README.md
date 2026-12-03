# okiwinarto.com (`v2.0.0`)

Website pribadi, etalase arsitektur sistem, laboratorium 5 micro-tools, dan devlog untuk **Oki Winarto** (*System Analyst & AI-Native App Builder* · Cirebon, Jawa Barat).

Dibangun dengan sistem desain **Architectural Blueprint Studio**, dukungan penuh **Bilingual `ID / EN`**, dan tema **Drafting Alabaster (Light) / Deep Blueprint Navy (Dark)**.

---

## Tech Stack
- **Framework:** Next.js `16.4.6` (App Router, build produksi via `next build --webpack`)
- **UI Library:** React `19.3.1` + TypeScript `6.0.3`
- **Styling & Animasi:** Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) + Framer Motion `14.14.0` + Lucide React `1.83.0`
- **Tipografi:** `Schibsted Grotesk` (Display), `Hanken Grotesk` (Body), `Fira Code` (Monospace) via `next/font/google`
- **Konten & Utilitas:** `gray-matter`, `marked`, `qrcode`, `nodemailer` `10.6.1`
- **Target Hosting:** Hostinger Node.js `22.x` Web Apps (untuk `okiwinarto.com`) + Subdomain PHP/MySQL (`*.okiwinarto.com`) untuk aplikasi Laravel.

---

## Peta Halaman & Fitur
| Route | Fungsi |
| :--- | :--- |
| `/` | Drafting Hero + **System Topology 4-Tahap Interaktif**, **Deep Blueprint Navy Band** (Dual-Stack Bridge + 5 Lab Tools), Showcase Arsitektur, Devlog & CTA |
| `/apps` & `/apps/[slug]` | Etalase aplikasi (`okiwinarto.com` Live, Studi Kasus Sistem Instansi anonim, dan 2 Cetak Biru Aplikasi Laravel) |
| `/lab` | 5 Micro-Tools gratis berbasis browser: **System Spec & ERD Builder** (baru di v2.0), **App Scope Estimator**, **Invoice & Kwitansi PDF**, **WhatsApp Link & QR**, **Kompresor Gambar Lokal** |
| `/notes` & `/notes/[slug]` | Devlog berbasis file Markdown (`content/notes/*.md`) dengan dukungan bilingual |
| `/about` | Biografi (UNDIP · Pranata Komputer Pemprov Jabar · Cirebon), `#now`, dan `#uses` |
| `/cv` | Curriculum Vitae interaktif siap cetak ke PDF (`Ctrl+P` / tombol Cetak) |
| `/links` | Halaman Link-in-Bio mobile-first |
| `/contact` & `POST /api/contact` | Formulir kolaborasi dengan kirim ke Email SMTP Hostinger + notifikasi Telegram Bot |
| `/opengraph-image`, `/sitemap.xml`, `/robots.txt` | SEO otomatis, JSON-LD `Person` & `WebSite`, serta social preview card dinamis `1200×630` |
| `Ctrl+K` / `⌘K` | **Command Palette + CLI Mode** (pencarian instan rute/tool + perintah `whoami`, `erd`, `apps`, `lab`, `stack`, `theme`, `lang`) |

---

## Lokasi Cepat Edit Konten & Dokumen Arsitektur
- **Dokumen Produk & Sistem Desain:** [PRODUCT.md](PRODUCT.md) & [DESIGN.md](DESIGN.md)
- **Profil, link sosial, nomor WA, `/now`, `/uses`, layanan:** [src/data/site.ts](src/data/site.ts)
- **Daftar aplikasi, studi kasus & cetak biru Laravel:** [src/data/apps.ts](src/data/apps.ts)
- **Data CV:** [src/data/cv.ts](src/data/cv.ts)
- **Teks antarmuka bilingual:** [src/data/i18n.ts](src/data/i18n.ts)
- **Artikel Devlog Markdown:** `content/notes/*.md` *(gunakan pemisah `<!-- EN -->` untuk versi Bahasa Inggris)*

---

## Menjalankan & Memverifikasi Secara Lokal
```bash
npm install
npm run dev
```

Verifikasi kualitas & build produksi:
```bash
npm run lint
npx tsc --noEmit
npm run build
npm audit --omit=dev
npm run start
```

---

## Keamanan & Deploy Hostinger
- **Rahasia & Env:** Jangan pernah commit `.env` atau `.env.*` ke Git (sudah masuk [.gitignore](.gitignore)). Gunakan [.env.example](.env.example) sebagai acuan variabel lingkungan di hPanel Hostinger.
- **Proteksi `/api/contact`:** Dilengkapi validasi input ketat, batas ukuran payload `16 KB`, *Origin/Referer Guard*, *Time-Trap* (`>= 2.5s`), filter tautan spam, field *honeypot*, *rate limiting* per IP, serta dukungan **Cloudflare Turnstile** (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`).
- **Panduan Deploy Lengkap:** Baca [DEPLOY_HOSTINGER.md](DEPLOY_HOSTINGER.md) untuk langkah auto-deploy GitHub ke Hostinger Node.js 22 dan setup email forwarder `me@okiwinarto.com`.
- **Riwayat Perubahan:** Lihat [CHANGELOG.md](CHANGELOG.md).
