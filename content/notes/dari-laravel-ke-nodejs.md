---
date: "2026-11-29"
tags: ["Laravel", "Node.js", "Next.js", "Hostinger"]
title_id: "Dari Laravel ke Node.js: Kenapa Saya Membangun okiwinarto.com dengan Next.js"
title_en: "From Laravel to Node.js: Why I Built okiwinarto.com with Next.js"
summary_id: "Catatan transisi seorang developer PHP/Laravel yang mulai menjembatani pola pikir sistem ke ekosistem full-stack Node.js di shared hosting."
summary_en: "Transition notes from a PHP/Laravel builder bridging backend system thinking into modern full-stack Node.js on shared hosting."
---

Selama ini zona nyaman saya ada di **PHP dan Laravel**. Mulai dari merancang skema MySQL, memisahkan logika bisnis di Controller atau Service class, sampai merender tampilan dengan Blade—semuanya terasa terstruktur dan bisa diprediksi.

Namun saat mulai merancang **okiwinarto.com** sebagai rumah digital pribadi, saya memutuskan untuk tidak membangunnya dengan stack yang sudah paling saya hafal. Saya ingin menjadikan web utama ini sebagai jembatan untuk mengeksplorasi dunia **Node.js modern**.

## Mengapa Next.js Terasa Akrab bagi Anak Laravel?

Awalnya saya mengira ekosistem JavaScript penuh dengan konfigurasi rumit. Ternyata, begitu masuk ke **Next.js (App Router)**, pola pikir Laravel langsung nyambung:

- **Folder-based Routing** terasa seperti melihat `routes/web.php` yang langsung dipetakan menjadi struktur folder rapi di `src/app/`.
- **API Routes (`route.ts`)** bekerja persis seperti Controller API di Laravel—bisa menerima request JSON, memvalidasi input, lalu mengirim email SMTP Hostinger maupun notifikasi Telegram Bot secara aman di server.
- **TypeScript** memberi rasa aman mirip *strict typing* di PHP modern, bahkan lebih membantu saat bekerja bersama AI di IDE.

## Strategi Subdomain: Tidak Meninggalkan Laravel

Keputusan paling praktis justru ada di arsitektur hosting. Di paket Unlimited Hostinger, saya tidak memaksakan semua hal masuk ke satu runtime:

1. **Web utama (`okiwinarto.com`)** berjalan di **Node.js 22 (Next.js)** sebagai etalase, laboratorium micro-tools interaktif, dan catatan devlog.
2. **Aplikasi bisnis (`*.okiwinarto.com`)** tetap berjalan di **Laravel + PHP + MySQL** pada subdomain terpisah.

Hasilnya? Slot Node.js tetap ringan, setiap aplikasi Laravel tidak kehilangan keandalannya, dan saya punya ruang eksperimen nyata untuk terus belajar di kedua ekosistem.

<!-- EN -->

For years my comfort zone has lived inside **PHP and Laravel**. Designing MySQL schemas, isolating business logic in Services, and rendering Blade views always felt structured and dependable.

When I started planning **okiwinarto.com** as my personal home on the web, I intentionally avoided defaulting to what I already knew best. I wanted the main site to serve as an honest playground for exploring **modern Node.js**.

## Why Next.js Clicks Quickly for Laravel Developers

I used to assume the JavaScript ecosystem meant endless configuration fatigue. Stepping into **Next.js (App Router)** proved surprisingly intuitive from a Laravel background:

- **File-system Routing** mirrors the mental clarity of `routes/web.php`, mapped directly into clean folders under `src/app/`.
- **API Routes (`route.ts`)** behave just like Laravel API Controllers—validating JSON payloads and safely calling Hostinger SMTP or Telegram webhooks server-side.
- **TypeScript** brings the same confidence as strict PHP typing, making collaboration with AI tooling noticeably sharper.

## The Subdomain Strategy: Best of Both Worlds

The smartest architectural decision wasn't replacing Laravel—it was separating responsibilities across my hosting plan:

1. **Main hub (`okiwinarto.com`)** runs on **Node.js 22 (Next.js)** for personal branding, browser-native micro-tools, and devlog notes.
2. **Business applications (`*.okiwinarto.com`)** continue running cleanly on **Laravel + PHP + MySQL** across dedicated subdomains.

The result keeps Node.js resource usage lean while letting me grow as a truly dual-stack builder.
