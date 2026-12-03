# Panduan Deploy & Pengelolaan `okiwinarto.com` di Hostinger (Node.js 22)

Proyek ini sudah dikonfigurasi khusus agar lancar saat di-build di **Hostinger Node.js Web Apps** dengan versi stack terbaru:
- **Next.js 16** (`package.json` sudah memakai `next build --webpack` untuk mencegah kendala container Turbopack/glibc)
- **Konfigurasi JS murni** (`next.config.mjs`) dan `.npmrc` (`include=dev`) agar `@tailwindcss/postcss` & `typescript` tidak ter-prune saat build produksi di Hostinger.

---

## 1. Push Proyek ke GitHub
Jalankan di terminal folder `e:\website oki`:
```bash
git init
git add .
git commit -m "Initial release: okiwinarto.com v1.0"
git branch -M main
git remote add origin https://github.com/<username-github-anda>/okiwinarto-web.git
git push -u origin main
```

---

## 2. Deploy ke Hostinger hPanel (Auto-Deploy GitHub)
1. Login ke **Hostinger hPanel** → menu **Websites**.
2. Klik **Add Website / Create site** → pilih **Web App** (Node.js).
3. Pilih domain **`okiwinarto.com`**.
4. Hubungkan akun **GitHub**, pilih repository `okiwinarto-web` dan branch `main`.
5. Pastikan pengaturan build berikut sesuai:
   - **Node.js Version:** Pilih **22.x (LTS)**
   - **Build Command:** `npm run build`
   - **Start Command:** `npm run start`
   - **Output Directory:** `.next`
6. Klik **Deploy**. Setelah selesai, setiap kali Anda melakukan `git push` ke branch `main`, Hostinger otomatis membangun dan memperbarui web live.

---

## 3. Mengaktifkan Email `me@okiwinarto.com` & Form Kontak
### A. Buat Email Domain & Forwarder ke Gmail
1. Di hPanel, buka **Emails** → pilih **`okiwinarto.com`**.
2. Buat akun email baru: **`me@okiwinarto.com`** dan catat password-nya.
3. Buka menu **Forwarders** di hPanel, lalu arahkan email masuk **`me@okiwinarto.com`** → **`okiwinarto@gmail.com`** agar semua email klien bisa langsung dibaca dari Gmail utama Anda.

### B. Pasang Environment Variables di hPanel (Node.js Web App)
Masuk ke pengaturan **Environment Variables** pada Web App `okiwinarto.com` di hPanel, lalu isi:
```env
NEXT_PUBLIC_SITE_URL=https://okiwinarto.com

SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=me@okiwinarto.com
SMTP_PASS=password_email_hostinger_anda
CONTACT_TO_EMAIL=me@okiwinarto.com

# Opsional: Notifikasi instan ke HP via Telegram Bot
TELEGRAM_BOT_TOKEN=123456789:ABCDEF...
TELEGRAM_CHAT_ID=987654321

# Opsional namun Sangat Direkomendasikan: Cloudflare Turnstile Anti-Bot (Gratis)
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAA...
TURNSTILE_SECRET_KEY=0x4AAAAAAA...
```
*(Cara cepat mendapatkan `TELEGRAM_BOT_TOKEN`: chat `@BotFather` di Telegram → `/newbot`. Untuk `TELEGRAM_CHAT_ID`: chat `@userinfobot`.)*

### C. Mengaktifkan Cloudflare Turnstile Anti-Bot (Gratis, 2 Menit)
1. Daftar/login gratis ke [dash.cloudflare.com](https://dash.cloudflare.com/) → menu **Turnstile** → **Add widget**.
2. Isi nama widget (`okiwinarto.com`) dan tambahkan hostname **`okiwinarto.com`** serta **`www.okiwinarto.com`**.
3. Pilih mode **Managed**, lalu klik **Create** untuk menyalin **Site Key** (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`) dan **Secret Key** (`TURNSTILE_SECRET_KEY`).
4. Tempel keduanya ke **Environment Variables** aplikasi Node.js di hPanel Hostinger, lalu klik **Rebuild / Deploy ulang** di hPanel (karena `NEXT_PUBLIC_TURNSTILE_SITE_KEY` ditanam saat `next build`).

---

## 4. Menghubungkan Subdomain Aplikasi Laravel (`*.okiwinarto.com`)
Karena paket Anda mendukung multi-subdomain sekaligus PHP + MySQL tanpa memakan kuota slot Node.js:
1. Di hPanel → **Domains** → **Subdomains**, buat subdomain misalnya `app1.okiwinarto.com` dan `app2.okiwinarto.com`.
2. Deploy aplikasi **Laravel** beserta database MySQL-nya ke subdomain tersebut.
3. Update URL & nama aplikasinya di `src/data/apps.ts`.

---

## 5. Cara Cepat Edit Konten Website
Semua konten dipusatkan agar mudah diubah tanpa mengutak-atik komponen UI:
- **Profil, link GitHub/LinkedIn/IG, nomor WhatsApp, `/now`, `/uses`, layanan:** edit `src/data/site.ts`
- **Daftar 2 aplikasi pribadi Laravel & studi kasus:** edit `src/data/apps.ts`
- **Data CV (Pengalaman, Pendidikan, Skill):** edit `src/data/cv.ts`
- **Artikel Devlog / Notes (`/notes`):** tambah atau edit file `.md` di folder `content/notes/` (gunakan pemisah `<!-- EN -->` untuk versi Bahasa Inggris).
