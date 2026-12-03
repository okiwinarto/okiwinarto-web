import type { BiText } from "@/components/providers/LanguageProvider";

export interface CvExperience {
  period: string;
  role: BiText;
  org: BiText;
  location: string;
  highlights: {
    id: string[];
    en: string[];
  };
}

export interface CvEducation {
  period: string;
  degree: BiText;
  school: string;
  notes: BiText;
}

export const CV_DATA = {
  headline: {
    id: "System Analyst · Pranata Komputer · AI-Native Web App Builder",
    en: "System Analyst · Government IT Specialist · AI-Native Web App Builder",
  } satisfies BiText,
  summary: {
    id: "Lulusan S1 Teknik Komputer Universitas Diponegoro (UNDIP) yang berpengalaman sebagai ASN Pranata Komputer di Pemerintah Provinsi Jawa Barat dan pembangun aplikasi web independen. Kekuatan utama terletak pada analisis kebutuhan sistem, perancangan alur & database relasional (MySQL), pengembangan aplikasi PHP/Laravel, serta orkestrasi workflow AI modern (Next.js/Node.js) untuk melahirkan aplikasi yang langsung siap pakai.",
    en: "Computer Engineering graduate (Diponegoro University / UNDIP) serving as a Civil Servant Systems Analyst (Pranata Komputer) for the West Java Provincial Government alongside independent web app building. Core strengths span requirements analysis, relational schema design (MySQL), PHP/Laravel applications, and AI-native orchestration (Next.js/Node.js) to turn ideas into shipped software.",
  } satisfies BiText,
  experiences: [
    {
      period: "Sekarang / Present",
      role: {
        id: "Pranata Komputer (ASN)",
        en: "Systems Analyst / Pranata Komputer (Civil Servant)",
      },
      org: {
        id: "Pemerintah Provinsi Jawa Barat",
        en: "Government of West Java Province",
      },
      location: "Jawa Barat, Indonesia",
      highlights: {
        id: [
          "Menganalisis kebutuhan sistem informasi, memetakan alur kerja lintas unit, dan menerjemahkan regulasi menjadi spesifikasi teknis yang terukur.",
          "Mengelola keandalan operasional aplikasi layanan, struktur data relasional, serta standar keamanan dan tata kelola akses pengguna.",
          "Menjembatani komunikasi antara pemangku kepentingan non-teknis dan implementasi solusi digital.",
        ],
        en: [
          "Analyze information system requirements, map cross-unit workflows, and translate formal regulations into actionable technical specs.",
          "Maintain operational reliability of public-service systems, relational data integrity, and role-based access governance.",
          "Bridge communication between non-technical stakeholders and practical digital implementation.",
        ],
      },
    },
    {
      period: "Independen / Independent",
      role: {
        id: "System Analyst & AI-Native App Builder",
        en: "System Analyst & AI-Native App Builder",
      },
      org: {
        id: "okiwinarto.com Studio & Lab",
        en: "okiwinarto.com Studio & Lab",
      },
      location: "Cirebon, Jawa Barat",
      highlights: {
        id: [
          "Merancang dan membangun aplikasi web full-stack menggunakan Laravel + MySQL serta ekosistem modern Node.js (Next.js, TypeScript, Tailwind CSS).",
          "Menggunakan pendekatan AI-Native orchestration untuk mempercepat eksekusi produk tanpa mengorbankan kejelasan arsitektur dan kualitas UX.",
          "Mengembangkan kumpulan micro-tools berbasis browser (Estimator Proyek, Invoice PDF, QR & Kompresor Gambar) untuk UMKM dan calon klien.",
        ],
        en: [
          "Architect and ship full-stack web apps with Laravel + MySQL alongside modern Node.js (Next.js, TypeScript, Tailwind CSS).",
          "Apply AI-native orchestration workflows to accelerate product delivery without sacrificing architectural clarity or UX craft.",
          "Built a suite of privacy-first browser micro-tools (Scope Estimator, PDF Invoice, WA QR, Image Compressor) for SMEs and clients.",
        ],
      },
    },
  ] satisfies CvExperience[],
  education: [
    {
      period: "Sarjana (S1)",
      degree: {
        id: "S1 Teknik Komputer",
        en: "B.Eng. in Computer Engineering",
      },
      school: "Universitas Diponegoro (UNDIP), Semarang",
      notes: {
        id: "Fondasi rekayasa perangkat lunak, arsitektur komputer, jaringan, dan perancangan sistem terstruktur.",
        en: "Grounded in software engineering, computer architecture, networking, and structured systems design.",
      },
    },
  ] satisfies CvEducation[],
  skillGroups: [
    {
      title: { id: "Analisis & Arsitektur Sistem", en: "System Analysis & Architecture" },
      items: [
        "Requirement Gathering & SRS",
        "Business Process Mapping",
        "ERD & Relational Modeling",
        "RBAC & Audit Trail Design",
        "Product & MVP Scoping",
      ],
    },
    {
      title: { id: "Backend & Database", en: "Backend & Database" },
      items: ["PHP 8", "Laravel MVC", "MySQL / MariaDB", "REST API Design", "SMTP & Bot Webhooks"],
    },
    {
      title: { id: "Modern Web & Node.js", en: "Modern Web & Node.js" },
      items: ["Next.js 16 (App Router)", "TypeScript", "React 19", "Tailwind CSS v4", "Framer Motion"],
    },
    {
      title: { id: "AI-Native Workflow & Infra", en: "AI-Native Workflow & Infra" },
      items: ["Antigravity IDE", "Spec-Driven Prompting", "Git & GitHub CI/CD", "Hostinger Node.js 22 & PHP"],
    },
  ],
};
