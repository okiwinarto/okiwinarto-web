import type { BiText } from "@/components/providers/LanguageProvider";

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder?: boolean;
}

export interface NowItem {
  tag: BiText;
  title: BiText;
  detail: BiText;
}

export interface UsesGroup {
  category: BiText;
  items: {
    name: string;
    role: BiText;
    note: BiText;
  }[];
}

export interface ServiceOffer {
  id: string;
  badge: BiText;
  title: BiText;
  description: BiText;
  idealFor: BiText;
}

export const SITE_DATA = {
  brand: "okiwinarto.com",
  monogram: "OW",
  owner: {
    name: "Oki Winarto",
    shortName: "Oki",
    role: {
      id: "System Analyst & AI-Native App Builder",
      en: "System Analyst & AI-Native App Builder",
    } satisfies BiText,
    subtitle: {
      id: "S1 Teknik Komputer UNDIP · Pranata Komputer Pemprov Jawa Barat",
      en: "B.Eng. Computer Engineering (UNDIP) · Government Systems Analyst (West Java)",
    } satisfies BiText,
    city: "Cirebon, Jawa Barat",
    country: "Indonesia",
    timezone: "Asia/Jakarta",
    timezoneLabel: "WIB (UTC+7)",
    email: "me@okiwinarto.com",
    personalEmailNote: {
      id: "Terhubung ke Gmail pribadi (okiwinarto@gmail.com) via forwarder.",
      en: "Forwarded directly to personal Gmail (okiwinarto@gmail.com).",
    } satisfies BiText,
    availability: {
      available: true,
      label: {
        id: "Terbuka untuk diskusi sistem, proyek independen & kolaborasi",
        en: "Open for system consulting, indie builds & collaboration",
      } satisfies BiText,
    },
    avatarPath: "", // Opsional: isi "/images/oki.jpg" jika nanti menambahkan foto ke public/images/
  },
  // Edit link sosial & nomor WhatsApp di bawah ini kapan saja
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@okiwinarto",
      url: "https://github.com/okiwinarto",
      isPlaceholder: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Oki Winarto",
      url: "https://linkedin.com/in/okiwinarto",
      isPlaceholder: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@okiwinarto",
      url: "https://instagram.com/okiwinarto",
      isPlaceholder: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "Chat via WhatsApp",
      url: "https://wa.me/6281234567890",
      isPlaceholder: true,
    },
  ] satisfies SocialLinkItem[],
  whatsappNumber: "6281234567890",
  now: {
    updatedAt: { id: "Desember 2026", en: "December 2026" } satisfies BiText,
    items: [
      {
        tag: { id: "Ekosistem Web v2.0", en: "Web Ecosystem v2.0" },
        title: {
          id: "Merilis okiwinarto.com v2.0 dengan desain Architectural Blueprint Studio",
          en: "Shipping okiwinarto.com v2.0 with Architectural Blueprint Studio",
        },
        detail: {
          id: "Menyatukan identitas System Analyst, etalase arsitektur sistem, dan 5 micro-tools produktif (termasuk ERD & Spec Builder).",
          en: "Unifying System Analyst positioning, architecture case studies, and 5 browser micro-tools including an ERD & Spec Builder.",
        },
      },
      {
        tag: { id: "Eksplorasi Node.js", en: "Node.js Journey" },
        title: {
          id: "Menjembatani pengalaman PHP/Laravel ke dunia Node.js modern",
          en: "Bridging PHP/Laravel intuition into modern Node.js",
        },
        detail: {
          id: "Mempelajari App Router, Server Components, API Routes, dan alur auto-deploy GitHub ke Hostinger.",
          en: "Exploring App Router, Server Components, API Routes, and GitHub auto-deploy pipelines on Hostinger.",
        },
      },
      {
        tag: { id: "AI Orchestration", en: "AI Orchestration" },
        title: {
          id: "Menguji workflow System Analysis → AI Execution di Antigravity",
          en: "Refining System Analysis → AI Execution workflows in Antigravity",
        },
        detail: {
          id: "Fokus pada perancangan arsitektur, alur pengguna, dan validasi logika bisnis sementara AI mengeksekusi boilerplate.",
          en: "Focusing on system architecture, edge cases, and product clarity while orchestrating AI for clean execution.",
        },
      },
    ] satisfies NowItem[],
  },
  uses: [
    {
      category: { id: "Orkestrasi AI & IDE", en: "AI Orchestration & IDE" },
      items: [
        {
          name: "Antigravity IDE",
          role: { id: "AI-Native Workspace", en: "AI-Native Workspace" },
          note: {
            id: "Partner utama untuk menerjemahkan spesifikasi sistem dan ide produk menjadi aplikasi utuh.",
            en: "Primary workspace for turning system specs and product ideas into working applications.",
          },
        },
        {
          name: "Mermaid & Diagramming",
          role: { id: "Pemetaan Alur & ERD", en: "Flow & ERD Mapping" },
          note: {
            id: "Merancang struktur database dan alur bisnis sebelum menulis satu baris kode pun.",
            en: "Mapping database schemas and business flows before writing a single line of code.",
          },
        },
      ],
    },
    {
      category: { id: "Backend & Database", en: "Backend & Database" },
      items: [
        {
          name: "PHP & Laravel",
          role: { id: "Andalan Sistem Bisnis", en: "Business App Workhorse" },
          note: {
            id: "Fondasi berbagai aplikasi operasional, manajemen data, dan sistem layanan terstruktur.",
            en: "Backbone for operational apps, structured workflows, and reliable CRUD systems.",
          },
        },
        {
          name: "MySQL / MariaDB",
          role: { id: "Relational Data Store", en: "Relational Data Store" },
          note: {
            id: "Relasi data yang tegas, indexing rapi, dan kompatibel penuh di hosting shared maupun cloud.",
            en: "Predictable relational integrity, clean indexing, and seamless shared/cloud hosting support.",
          },
        },
      ],
    },
    {
      category: { id: "Frontend & Node.js", en: "Frontend & Node.js" },
      items: [
        {
          name: "Next.js 16 + TypeScript",
          role: { id: "Full-Stack Node.js", en: "Full-Stack Node.js" },
          note: {
            id: "Dipakai untuk membangun okiwinarto.com, micro-tools interaktif, dan API ringan.",
            en: "Powering okiwinarto.com, interactive browser tools, and lightweight API endpoints.",
          },
        },
        {
          name: "Tailwind CSS v4 + Motion",
          role: { id: "UI Craft & Micro-interaction", en: "UI Craft & Micro-interaction" },
          note: {
            id: "Sistem desain Architectural Blueprint Studio yang presisi, ringan, dan bebas CSS berulang.",
            en: "Precision Architectural Blueprint Studio styling with crisp hierarchy and tactile interactions.",
          },
        },
      ],
    },
    {
      category: { id: "Infrastruktur & Deploy", en: "Infrastructure & Deploy" },
      items: [
        {
          name: "Hostinger Unlimited + Subdomains",
          role: { id: "Rumah Produksi", en: "Production Hosting" },
          note: {
            id: "Web utama jalan di Node.js 22, sementara aplikasi Laravel jalan mandiri di subdomain *.okiwinarto.com.",
            en: "Main site runs on Node.js 22 while Laravel apps run independently on *.okiwinarto.com subdomains.",
          },
        },
        {
          name: "GitHub Auto-Deploy",
          role: { id: "CI/CD Sederhana", en: "Simple CI/CD" },
          note: {
            id: "Sekali git push, perubahan langsung terbang ke live server.",
            en: "One git push ships updates straight to production.",
          },
        },
      ],
    },
  ] satisfies UsesGroup[],
  services: [
    {
      id: "system-blueprint",
      badge: { id: "01 · Analisis Sistem", en: "01 · System Analysis" },
      title: {
        id: "Perancangan Sistem & Blueprint Aplikasi",
        en: "System Design & Application Blueprints",
      },
      description: {
        id: "Mengubah ide mentah atau proses kerja yang masih manual/spreadsheet menjadi alur sistem, skema database, dan spesifikasi fitur yang siap dibangun.",
        en: "Turning messy workflows or raw ideas into clear system flows, relational schemas, and build-ready specs.",
      },
      idealFor: {
        id: "Cocok untuk tim, bisnis, atau founder yang butuh kejelasan sebelum keluar biaya development besar.",
        en: "Ideal for teams and founders who need architectural clarity before committing build budget.",
      },
    },
    {
      id: "web-app-build",
      badge: { id: "02 · Full-Stack Build", en: "02 · Full-Stack Build" },
      title: {
        id: "Pengembangan Web App (Laravel / Next.js)",
        en: "Custom Web App Development (Laravel / Next.js)",
      },
      description: {
        id: "Membangun aplikasi operasional, dashboard internal, portal layanan, atau micro-SaaS dengan eksekusi cepat berbasis arsitektur bersih dan AI-native workflow.",
        en: "Building operational tools, internal dashboards, service portals, or lean micro-SaaS backed by clean architecture.",
      },
      idealFor: {
        id: "Cocok untuk UMKM, instansi, atau proyek pribadi yang butuh aplikasi langsung siap pakai.",
        en: "Great for SMEs, organizations, or product builders needing a fast, maintainable launch.",
      },
    },
    {
      id: "tools-automation",
      badge: { id: "03 · Micro-Tools & Integrasi", en: "03 · Micro-Tools & Integration" },
      title: {
        id: "Utilitas Bisnis, PDF Generator & Notifikasi",
        en: "Business Utilities, PDF Tools & Automation",
      },
      description: {
        id: "Pembuatan alat bantu spesifik (generator dokumen, integrasi WhatsApp/Telegram bot, landing page interaktif, hingga otomasi alur admin).",
        en: "Targeted utility apps including document generators, Telegram/WhatsApp alerts, and admin workflow helpers.",
      },
      idealFor: {
        id: "Cocok untuk solusi cepat yang langsung memangkas pekerjaan berulang sehari-hari.",
        en: "Built for quick wins that eliminate repetitive manual tasks.",
      },
    },
  ] satisfies ServiceOffer[],
};
