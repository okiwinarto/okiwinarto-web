# Changelog — okiwinarto.com

Semua perubahan penting pada proyek **okiwinarto.com** dicatat di sini mengikuti standar [Semantic Versioning](https://semver.org/).

## [2.0.1] — 2026-12-03

### Fixed
- **Overflow Mobile & Desktop pada ERD Builder (`/lab?tool=erd-builder`):** Menambahkan `min-w-0` pada kolom grid utama [src/components/lab/SystemSpecErdBuilder.tsx](src/components/lab/SystemSpecErdBuilder.tsx), menumpuk kontrol relasi pada layar kecil (`grid-cols-1 sm:grid-cols-[minmax(0,1fr)_84px_minmax(0,1fr)]`), dan membatasi scroll horizontal secara terisolasi pada kanvas SVG & panel kode agar layar `375px` bebas geser samping.
- **Aksesibilitas Formulir & Kontrol Interaktif:** Menghubungkan seluruh `<label htmlFor>` dengan `id` pada formulir [src/app/contact/page.tsx](src/app/contact/page.tsx), menambahkan `aria-hidden="true"` langsung pada input honeypot, serta menambahkan `aria-label` dan `aria-pressed` (`PK`/`FK`) pada seluruh kontrol editor ERD Builder.
- **Kontras Dark Mode & Ukuran Tap Target Mobile:** Meningkatkan kontras tombol `Command ⌘K` dan ikon matahari (`text-signal`) di [src/components/layout/Navbar.tsx](src/components/layout/Navbar.tsx), memperbesar tombol header/aksi menjadi `>= 36–40px`, mengubah grid tahapan `SystemFlowBlueprint` menjadi `2×2` di mobile (`grid-cols-2 sm:grid-cols-4`), mencegah badge `Case Study` terlipat dua baris, serta merapikan pemisah `shortCode` & `version` di [src/app/apps/page.tsx](src/app/apps/page.tsx).
- **Detail Lokalisasi `EN`:** Memperbarui subjudul brand menjadi `SYSTEM ANALYST · WIB` dan melokalkan kota serta kredensial hero di [src/components/home/HomeClient.tsx](src/components/home/HomeClient.tsx) saat bahasa `EN` dipilih.

### Changed
- Menambahkan aturan `@media (prefers-reduced-motion: reduce)` yang tetap menjaga transisi fokus di [src/app/globals.css](src/app/globals.css).

## [2.0.0] — 2026-12-03

### Added
- **Identitas Visual Architectural Blueprint Studio:** Desain ulang menyeluruh dengan palet Alabaster (`#F4F6FA`) / Deep Blueprint Navy (`#0A1120` & `#0F1E3D`), aksen Cobalt (`#1D4ED8` / `#4F86FF`), Signal Amber, dan Blueprint Teal, serta tipografi `Schibsted Grotesk`, `Hanken Grotesk`, dan `Fira Code` di [src/app/layout.tsx](src/app/layout.tsx) dan [src/app/globals.css](src/app/globals.css).
- **Lab Tool #5 — System Spec & Mermaid ERD Builder:** Utilitas klien baru di [src/components/lab/SystemSpecErdBuilder.tsx](src/components/lab/SystemSpecErdBuilder.tsx) dengan 3 preset sistem, editor tabel & relasi (`1:N`, `1:1`, `N:M`), kanvas diagram SVG Blueprint langsung, ekspor instan (`Mermaid ERD`, `MySQL DDL`, `System Spec SRS` copy & unduh `.md`/`.sql`), dan handoff langsung ke `/contact`.
- **Hero Interactive System Topology:** Panel topologi sistem 4 tahap interaktif di hero beranda ([src/components/interactive/SystemFlowBlueprint.tsx](src/components/interactive/SystemFlowBlueprint.tsx)) lengkap dengan rail konektor SVG dan artefak output teknis.
- **Command Palette + CLI (`Ctrl+K` / `⌘K`):** Peningkatan [src/components/interactive/CommandTerminal.tsx](src/components/interactive/CommandTerminal.tsx) dengan mode pencarian cepat rute, aplikasi, 5 tools `/lab`, dan aksi tema/bahasa, berdampingan dengan mode CLI klasik.
- **SEO & Metadata Lengkap:** Menambahkan [src/app/opengraph-image.tsx](src/app/opengraph-image.tsx) (`1200×630` PNG), [src/app/sitemap.ts](src/app/sitemap.ts), [src/app/robots.ts](src/app/robots.ts), `twitter: summary_large_image`, canonical URL, dan skema JSON-LD (`Person` + `WebSite`).
- **Dokumen Produk & Desain:** Menambahkan [PRODUCT.md](PRODUCT.md) dan [DESIGN.md](DESIGN.md).

### Changed
- **Etalase `/apps` Lebih Kredibel:** Mengubah `title` di [src/data/apps.ts](src/data/apps.ts) menjadi bilingual `BiText`, memprioritaskan proyek produksi `okiwinarto.com` dan studi kasus arsitektur instansi, serta menghapus tautan demo mati (`app1`/`app2`) dan teks petunjuk template di UI publik.
- **Beranda & Subhalaman Lebih Fokus:** Merombak [src/components/home/HomeClient.tsx](src/components/home/HomeClient.tsx), [src/components/layout/Navbar.tsx](src/components/layout/Navbar.tsx), [src/components/layout/Footer.tsx](src/components/layout/Footer.tsx), [src/app/apps/page.tsx](src/app/apps/page.tsx), [src/app/about/page.tsx](src/app/about/page.tsx), [src/app/cv/page.tsx](src/app/cv/page.tsx), [src/app/contact/page.tsx](src/app/contact/page.tsx), [src/app/links/page.tsx](src/app/links/page.tsx), dan `/notes` mengikuti standar kontras, tata letak tanpa nested card, dan `tabular-nums`.
- **Preset QR WhatsApp & Monogram OW:** Menyelaraskan warna default [src/components/lab/WhatsappQrGenerator.tsx](src/components/lab/WhatsappQrGenerator.tsx), [src/components/layout/MonogramOW.tsx](src/components/layout/MonogramOW.tsx), [src/app/icon.svg](src/app/icon.svg), dan [src/app/apple-icon.tsx](src/app/apple-icon.tsx) ke palet Blueprint Cobalt.
- **Kompatibilitas Tooling Hostinger:** Menyelaraskan `eslint` ke `^9.39.5` di [package.json](package.json) agar cocok penuh dengan `eslint-config-next@16.4.6` tanpa warning `ERESOLVE` saat `npm install`.

### Fixed
- **Lokalisasi Bahasa Inggris (`EN`) 100%:** Melengkapi teks yang sebelumnya tertinggal dalam Bahasa Indonesia pada mode `EN` (kolom `Profil`→`Profile` dan label kota di footer, label interaktif Blueprint, judul aplikasi di `/apps` & `/cv`, teks tombol salin email, dan subtitle modal CLI).
- Menghapus komponen widget beranda yang tidak terpakai (`LiveClockCard.tsx`, `KudosButton.tsx`) untuk menjaga codebase tetap ramping.

### Security
- Memperketat [.gitignore](.gitignore) untuk mengecualikan `.env*` (kecuali `.env.example`), `*.pem`, `*.key`, `id_rsa*`, `*service-account*.json`, dan `.impeccable/`.
- Mempertahankan seluruh proteksi `POST /api/contact` (Origin guard, 16 KB cap, honeypot, rate limit, time-trap, URL spam cap, Cloudflare Turnstile) serta hasil `npm audit --omit=dev`: **0 vulnerabilities**.

## [1.1.1] — 2026-11-30

### Added
- **Favicon Adaptif & Apple Touch Icon (`OW`):** Menambahkan [src/app/icon.svg](src/app/icon.svg) (otomatis beradaptasi antara tab browser Light `#FAF8F5` dan Dark `#161614` dengan monogram `O` tinta + `W` Vermilion) serta [src/app/apple-icon.tsx](src/app/apple-icon.tsx) (`180×180` PNG untuk iOS/Safari bookmark).

## [1.1.0] — 2026-11-29

### Added
- **Integrasi Cloudflare Turnstile Anti-Bot:** Menambahkan komponen klien [src/components/contact/TurnstileWidget.tsx](src/components/contact/TurnstileWidget.tsx) yang menyesuaikan tema Light/Dark secara otomatis di [src/app/contact/page.tsx](src/app/contact/page.tsx), serta verifikasi server `siteverify` di [src/app/api/contact/route.ts](src/app/api/contact/route.ts) saat `NEXT_PUBLIC_TURNSTILE_SITE_KEY` dan `TURNSTILE_SECRET_KEY` diisi.
- **Konfigurasi Env Anti-Bot:** Menambahkan `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` pada [.env.example](.env.example) serta panduan aktivasi Cloudflare Turnstile di [DEPLOY_HOSTINGER.md](DEPLOY_HOSTINGER.md).

### Security
- **Origin / Referer Guard:** Di mode produksi, `POST /api/contact` menolak request lintas-origin dari luar `okiwinarto.com` (`HTTP 403`).
- **Payload Size Cap:** Membatasi ukuran body request maksimal `16 KB` (`HTTP 413`).
- **Time-Trap Anti-Bot:** Memvalidasi durasi pengisian formulir (`>= 2.5 detik` dan `< 24 jam`) untuk memblokir skrip otomatis instan.
- **Spam Link & Header-Injection Filter:** Membatasi maksimal `2` tautan URL dalam pesan/topik dan membersihkan karakter `\r`/`\n` pada nama dan topik sebelum mengirim email SMTP.
- **Rate Limit Cleanup:** Pembersihan otomatis entri lama pada `ipHits` agar memori server tetap ringan.

## [1.0.0] — 2026-11-29

### Added
- **Fondasi Next.js 16 & Tailwind CSS v4:** Inisialisasi proyek dengan Next.js `16.4.6` (App Router), React `19.3.1`, TypeScript `6.0.3`, Tailwind CSS `4.3.5`, dan Framer Motion `14.14.0`.
- **Sistem Desain Warm Editorial Craft:** Tema Light (Warm Paper `#FAF8F5`, Vermilion `#E04F26`, Sage `#1B6B5A`) dan Dark Charcoal (`#121211`) dengan font `Bricolage Grotesque`, `Instrument Serif`, `Plus Jakarta Sans`, dan `JetBrains Mono` di [src/app/globals.css](src/app/globals.css) dan [src/app/layout.tsx](src/app/layout.tsx).
- **Dukungan Bilingual `ID / EN`:** Pengalih bahasa instan tanpa flicker lewat `LanguageProvider` (`useSyncExternalStore`) dan kamus terpusat di [src/data/i18n.ts](src/data/i18n.ts).
- **Beranda Bento Hidup & Elemen Signature:**
  - Monogram SVG `OW` ([src/components/layout/MonogramOW.tsx](src/components/layout/MonogramOW.tsx)).
  - Terminal interaktif `Ctrl+K` / `⌘K` ([src/components/interactive/CommandTerminal.tsx](src/components/interactive/CommandTerminal.tsx)).
  - Blueprint alur kerja 4 tahap ([src/components/interactive/SystemFlowBlueprint.tsx](src/components/interactive/SystemFlowBlueprint.tsx)).
  - Jam lokal Cirebon WIB real-time dan tombol Kudos dengan efek confetti.
- **Etalase Aplikasi (`/apps` & `/apps/[slug]`):** 2 slot aplikasi pribadi Laravel (`*.okiwinarto.com`), 1 studi kasus arsitektur sistem instansi (anonim), dan 1 entri `okiwinarto.com` di [src/data/apps.ts](src/data/apps.ts).
- **Laboratorium 4 Micro-Tools (`/lab`):** `AppScopeEstimator`, `InvoiceGenerator`, `WhatsappQrGenerator`, dan `ImageCompressor`.
- **Devlog Markdown (`/notes` & `/notes/[slug]`):** Loader `gray-matter` + `marked` ([src/lib/notes.ts](src/lib/notes.ts)) dengan 2 artikel bilingual awal di `content/notes/`.
- **Halaman Profil Lengkap:** `/about` (`#now` & `#uses`), `/cv` (siap cetak PDF), `/links`, dan `/contact`.
- **Contact API (`/api/contact`):** Integrasi Nodemailer (`SMTP_HOST` Hostinger) dan Telegram Bot API (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`) dengan fallback *local preview* ([src/app/api/contact/route.ts](src/app/api/contact/route.ts)).
- **Dokumentasi & Panduan Deploy:** [README.md](README.md), [DEPLOY_HOSTINGER.md](DEPLOY_HOSTINGER.md), dan [.env.example](.env.example).
