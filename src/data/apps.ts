import type { BiText } from "@/components/providers/LanguageProvider";

export type AppCategory = "nodejs-web" | "institutional-case" | "personal-laravel";
export type AppAccessType = "live-demo" | "case-study-sandbox" | "architecture-blueprint";
export type AppStatus = "Live" | "Case Study" | "Architecture Blueprint";

export interface AppItem {
  slug: string;
  title: BiText;
  shortCode: string;
  tagline: BiText;
  summary: BiText;
  category: AppCategory;
  accessType: AppAccessType;
  status: AppStatus;
  version: string;
  year: string;
  stack: string[];
  subdomainUrl?: string;
  repoUrl?: string;
  accentTone: "cobalt" | "teal" | "signal";
  caseStudy: {
    problem: BiText;
    systemAnalysis: BiText;
    architecture: BiText;
    keyModules: {
      id: string[];
      en: string[];
    };
    outcome: BiText;
    privacyNote?: BiText;
  };
}

export const APPS_DATA: AppItem[] = [
  {
    slug: "okiwinarto-ecosystem",
    title: {
      id: "okiwinarto.com — Personal Hub & Lab",
      en: "okiwinarto.com — Personal Hub & Lab",
    },
    shortCode: "APP-01 · NODE.JS",
    tagline: {
      id: "Ekosistem Portofolio, Blueprint Sistem, Devlog & 5 Micro-Tools Next.js 16",
      en: "Personal Hub, Architectural Blueprint UI & 5 Browser Micro-Tools on Next.js 16",
    },
    summary: {
      id: "Rumah digital utama berbasis Node.js 22 dengan sistem desain Architectural Blueprint Studio, Command Palette Ctrl+K, dukungan bilingual ID/EN penuh, dan 5 utilitas klien gratis.",
      en: "Production Node.js 22 platform built with the Architectural Blueprint Studio design system, a Ctrl+K command palette, full ID/EN localization, and 5 free browser utilities.",
    },
    category: "nodejs-web",
    accessType: "live-demo",
    status: "Live",
    version: "v2.0",
    year: "2026",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Node.js 22"],
    subdomainUrl: "https://okiwinarto.com",
    accentTone: "cobalt",
    caseStudy: {
      problem: {
        id: "Web portofolio developer sering kali terasa seperti brosur statis atau template generik tanpa utilitas nyata bagi pengunjung.",
        en: "Most developer portfolios feel like static brochures or generic templates without offering tangible utility to visitors.",
      },
      systemAnalysis: {
        id: "Merancang arsitektur web yang memadukan kredibilitas System Analyst dengan 5 micro-tools lokal (termasuk System Spec & Mermaid ERD Builder) serta form kontak berkeamanan berlapis.",
        en: "Architected a personal hub pairing System Analyst credibility with 5 zero-server browser utilities (including a System Spec & Mermaid ERD Builder) and a hardened contact pipeline.",
      },
      architecture: {
        id: "Next.js 16 App Router + Tailwind CSS v4 dengan palet Alabaster & Deep Blueprint Navy, Markdown Devlog berbasis file, dynamic OG image, dan API Route Node.js untuk SMTP + Telegram + Turnstile.",
        en: "Next.js 16 App Router + Tailwind CSS v4 with Alabaster & Deep Blueprint Navy tokens, file-based Markdown Devlog, dynamic OG image generation, and a hardened Node.js SMTP + Telegram + Turnstile endpoint.",
      },
      keyModules: {
        id: [
          "Topologi Sistem Interaktif & Command Palette (Ctrl+K / Cmd+K)",
          "5 Lab Micro-Tools: System Spec & ERD Builder, Scope Estimator, Invoice PDF, WA QR, Image Compressor",
          "Dukungan Bilingual ID/EN penuh & Light/Dark Mode tanpa flicker",
          "SEO lengkap (JSON-LD Person/WebSite, dynamic OG card, sitemap.xml, robots.txt)",
        ],
        en: [
          "Interactive System Topology & Command Palette (Ctrl+K / Cmd+K)",
          "5 Lab Micro-Tools: System Spec & ERD Builder, Scope Estimator, PDF Invoice, WA QR, Image Compressor",
          "Full ID/EN Bilingual support & flicker-free Light/Dark Mode",
          "Complete SEO (Person/WebSite JSON-LD, dynamic OG card, sitemap.xml, robots.txt)",
        ],
      },
      outcome: {
        id: "Menjembatani keahlian analisis sistem PHP/Laravel ke ekosistem Node.js modern dalam satu aplikasi produksi yang fungsional.",
        en: "Bridges PHP/Laravel systems architecture discipline into modern full-stack Node.js in one working production hub.",
      },
    },
  },
  {
    slug: "sistem-layanan-instansi",
    title: {
      id: "Arsitektur Sistem Layanan & Data Instansi",
      en: "Public-Sector Service & Data Architecture",
    },
    shortCode: "CASE-02 · SYSTEM ARCHITECTURE",
    tagline: {
      id: "Studi Kasus Analisis Sistem & Pengembangan Aplikasi Terstruktur di Lingkungan Pemerintahan",
      en: "System Analysis & Structured Application Case Study in Public-Sector Operations",
    },
    summary: {
      id: "Dokumentasi pendekatan analisis sistem, normalisasi database relasional, pemodelan BPMN, dan tata kelola akses RBAC pada sistem informasi berskala organisasi.",
      en: "Architectural walkthrough covering requirements specification, normalized relational modeling, BPMN mapping, and RBAC governance for institutional systems.",
    },
    category: "institutional-case",
    accessType: "case-study-sandbox",
    status: "Case Study",
    version: "Architecture",
    year: "2024–2026",
    stack: ["System Analysis", "ERD & BPMN", "PHP / Laravel", "MySQL", "RBAC & Audit Log"],
    accentTone: "teal",
    caseStudy: {
      problem: {
        id: "Kebutuhan administrasi lintas unit membutuhkan akurasi data tinggi, jejak audit yang jelas, serta aturan persetujuan bertingkat yang tidak boleh meleset dari regulasi.",
        en: "Cross-unit administrative workflows required strict data accuracy, clear audit trails, and multi-tier approval rules aligned with formal regulations.",
      },
      systemAnalysis: {
        id: "Menerjemahkan regulasi dan SOP menjadi spesifikasi kebutuhan perangkat lunak (SRS), diagram alur proses bisnis, normalisasi ERD, hingga matriks hak akses tiap jabatan.",
        en: "Translated formal SOPs and regulations into clear Software Requirements Specifications (SRS), process flowcharts, normalized ERDs, and role-permission matrices.",
      },
      architecture: {
        id: "Pemisahan lapisan validasi input, logika otorisasi berbasis peran (RBAC), pencatatan log aktivitas setiap mutasi data, dan integrasi pelaporan terstandar.",
        en: "Layered input validation, strict Role-Based Access Control (RBAC), immutable activity logging for state mutations, and standardized reporting pipelines.",
      },
      keyModules: {
        id: [
          "Pemetaan proses bisnis & analisis celah alur kerja (as-is vs to-be)",
          "Normalisasi skema MySQL untuk integritas referensi jangka panjang",
          "Matriks hak akses bertingkat (Operator, Verifikator, Pimpinan)",
          "Log audit transaksi & standardisasi format keluaran laporan",
        ],
        en: [
          "Business process mapping & gap analysis (as-is vs to-be)",
          "Normalized MySQL schema design for long-term referential integrity",
          "Multi-tier permission matrix (Operator, Verifier, Executive)",
          "Transaction audit trail & standardized output templates",
        ],
      },
      outcome: {
        id: "Menjadi fondasi pola pikir System-First saya saat ini: setiap aplikasi yang andal selalu lahir dari kejelasan analisis masalah sebelum menyentuh kode.",
        en: "Shaped my current System-First engineering mindset: reliable software always begins with crystal-clear problem analysis before touching code.",
      },
      privacyNote: {
        id: "Catatan Kepatuhan: Studi kasus ini hanya memaparkan pola arsitektur dan metodologi analisis sistem. Tidak ada kode sumber internal, kredensial, maupun data instansi yang dipublikasikan.",
        en: "Compliance Note: This case study covers architecture patterns and analysis methodology only. No proprietary source code, credentials, or institutional data are exposed.",
      },
    },
  },
  {
    slug: "laravel-app-1",
    title: {
      id: "Blueprint Sistem Operasional & Transaksi Bisnis",
      en: "Business Operations & Transaction Blueprint",
    },
    shortCode: "ARCH-03 · LARAVEL",
    tagline: {
      id: "Cetak Biru Aplikasi Laravel — Pencatatan Transaksi, Kontrol Stok & Laporan Otomatis",
      en: "Laravel Application Blueprint — Transaction Ledger, Stock Control & Automated Reports",
    },
    summary: {
      id: "Rancangan arsitektur monolith Laravel + MySQL untuk mendigitalkan pencatatan transaksi harian, peran operator vs admin, dan rekap laporan PDF/Excel siap audit.",
      en: "Clean Laravel + MySQL monolith architecture digitizing daily transaction records, operator/admin permissions, and audit-ready PDF/spreadsheet reporting.",
    },
    category: "personal-laravel",
    accessType: "architecture-blueprint",
    status: "Architecture Blueprint",
    version: "v1.0",
    year: "2026",
    stack: ["Laravel", "PHP 8.3", "MySQL", "Blade / Tailwind", "RBAC & Exports"],
    accentTone: "cobalt",
    caseStudy: {
      problem: {
        id: "Banyak proses operasional harian masih tersebar di spreadsheet terpisah dan chat WhatsApp, membuat rekap data bulanan lambat dan rawan selisih.",
        en: "Daily operational records are often scattered across spreadsheets and chat threads, making monthly reconciliation slow and error-prone.",
      },
      systemAnalysis: {
        id: "Melakukan pemetaan alur input hingga pelaporan: memisahkan peran admin dan operator, merancang skema relasi transaksi yang audit-friendly, serta memangkas langkah input menjadi 1 layar ringkas.",
        en: "Mapped end-to-end flow from intake to reporting: separated admin vs operator roles, designed an audit-friendly relational schema, and simplified daily entry into one focused screen.",
      },
      architecture: {
        id: "Monolith Laravel MVC dengan MySQL, validasi FormRequest berlapis, serta generator laporan PDF/CSV langsung dari server.",
        en: "Clean Laravel MVC monolith backed by MySQL, layered FormRequest validation, and server-rendered PDF/CSV exports.",
      },
      keyModules: {
        id: [
          "Autentikasi & Role-Based Access Control (Admin / Operator)",
          "Dashboard ringkasan harian & filter periode real-time",
          "Pencatatan transaksi dengan riwayat perubahan (audit trail)",
          "Ekspor laporan PDF & rekap CSV siap cetak",
        ],
        en: [
          "Authentication & Role-Based Access Control (Admin / Operator)",
          "Daily summary dashboard with real-time period filters",
          "Transaction ledger with clean change history",
          "Print-ready PDF & CSV report exports",
        ],
      },
      outcome: {
        id: "Siap diadaptasi dan dideploy cepat ke subdomain khusus (*.okiwinarto.com atau domain klien) untuk kebutuhan bisnis operasional.",
        en: "Ready to adapt and deploy rapidly to a dedicated subdomain or client domain for real operational workflows.",
      },
    },
  },
  {
    slug: "laravel-app-2",
    title: {
      id: "Blueprint Portal Layanan Mandiri & Tracking Tiket",
      en: "Self-Service Portal & Ticket Tracking Blueprint",
    },
    shortCode: "ARCH-04 · LARAVEL",
    tagline: {
      id: "Cetak Biru Portal Laravel — Pengajuan Berkas, Verifikasi Berjenjang & Pelacakan Status",
      en: "Laravel Portal Blueprint — Document Intake, Multi-Step Review & Status Tracking",
    },
    summary: {
      id: "Arsitektur portal layanan berbasis Laravel dengan state-machine status yang tegas, nomor tiket pelacakan publik, antrian verifikator, dan webhook notifikasi.",
      en: "Laravel service portal architecture featuring an explicit status state machine, public ticket tracking, reviewer queues, and notification webhooks.",
    },
    category: "personal-laravel",
    accessType: "architecture-blueprint",
    status: "Architecture Blueprint",
    version: "v1.2",
    year: "2026",
    stack: ["Laravel", "MySQL", "REST API", "Service Pattern", "Notifications"],
    accentTone: "signal",
    caseStudy: {
      problem: {
        id: "Pemohon sering harus menanyakan progres berkas secara manual karena belum ada pelacakan status yang jelas antar tahap verifikasi.",
        en: "Requesters repeatedly follow up manually due to the lack of clear status visibility across verification stages.",
      },
      systemAnalysis: {
        id: "Merancang state machine status pengajuan (Draft → Verifikasi → Revisi/Disetujui → Selesai) lengkap dengan kode pelacakan unik dan notifikasi otomatis.",
        en: "Modeled an explicit request state machine (Draft → Review → Revision/Approved → Completed) paired with unique tracking codes and automated alerts.",
      },
      architecture: {
        id: "Laravel dengan arsitektur Service Class untuk memisahkan logika alur status dari Controller, database MySQL terindeks, dan integrasi webhook notifikasi.",
        en: "Laravel utilizing dedicated Service Classes to keep workflow state transitions decoupled from Controllers, indexed MySQL tables, and notification webhooks.",
      },
      keyModules: {
        id: [
          "Formulir pengajuan dinamis + unggah dokumen tervalidasi",
          "Timeline pelacakan status publik via nomor tiket",
          "Antrian kerja verifikator dengan catatan revisi terstruktur",
          "Notifikasi status otomatis untuk pemohon & petugas",
        ],
        en: [
          "Dynamic submission forms with validated file uploads",
          "Public ticket-based status tracking timeline",
          "Reviewer work queue with structured revision notes",
          "Automated status notifications for applicants and staff",
        ],
      },
      outcome: {
        id: "Memangkas pertanyaan status berulang secara drastis dan siap disesuaikan untuk kebutuhan portal instansi maupun layanan komersial.",
        en: "Eliminates repetitive status inquiries and adapts cleanly for institutional or commercial service portals.",
      },
    },
  },
];

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS_DATA.find((app) => app.slug === slug);
}
