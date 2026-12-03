import type { BiText } from "@/components/providers/LanguageProvider";

export const UI_COPY = {
  nav: {
    apps: { id: "Aplikasi", en: "Apps" },
    lab: { id: "Lab Tools", en: "Lab" },
    notes: { id: "Catatan", en: "Notes" },
    about: { id: "Tentang", en: "About" },
    cv: { id: "CV", en: "CV" },
    contact: { id: "Kontak", en: "Contact" },
    links: { id: "Links", en: "Links" },
    terminalBtn: { id: "Command", en: "Command" },
  },
  hero: {
    locationLine: {
      id: "Cirebon, Jawa Barat · System Analyst & AI-Native App Builder",
      en: "Cirebon, Indonesia · System Analyst & AI-Native App Builder",
    },
    headlineStart: {
      id: "Merancang sistem yang jernih, lalu",
      en: "Designing clear systems, then",
    },
    headlineHighlight: {
      id: "mengorkestrasi AI",
      en: "orchestrating AI",
    },
    headlineEnd: {
      id: "menjadi aplikasi nyata.",
      en: "into shipped web apps.",
    },
    lead: {
      id: "Saya Oki Winarto — lulusan Teknik Komputer UNDIP dan Pranata Komputer Pemprov Jawa Barat. Berangkat dari ekosistem PHP/Laravel, kini menjembatani analisis sistem yang rapi ke dunia Node.js modern.",
      en: "I'm Oki Winarto — Computer Engineering grad (UNDIP) & Systems Analyst at the West Java Provincial Government. Rooted in PHP/Laravel, now bridging clean system analysis into modern Node.js.",
    },
    ctaPrimary: { id: "Jelajahi Etalase & Studi Kasus", en: "Explore Showcase & Case Studies" },
    ctaSecondary: { id: "Ajak Kolaborasi", en: "Start a Conversation" },
    ctaLabShortcut: { id: "Buka 5 Tools di /lab", en: "Open 5 Tools in /lab" },
    availabilityOn: { id: "Terbuka untuk diskusi proyek", en: "Open for project inquiries" },
    clockLabel: { id: "WIB · Cirebon", en: "WIB · Cirebon" },
    viewCv: { id: "Lihat CV (PDF)", en: "View CV (PDF)" },
    viewAbout: { id: "Tentang & /now", en: "About & /now" },
  },
  blueprint: {
    panelTitle: { id: "ARSITEKTUR KERJA · 4 TAHAP", en: "SYSTEM WORKFLOW · 4 STAGES" },
    interactiveHint: { id: "Klik tahap", en: "Select stage" },
    activeOutputLabel: { id: "Keluaran nyata", en: "Concrete output" },
  },
  band: {
    bridgeTitle: { id: "Jembatan Dual-Stack", en: "Dual-Stack Bridge" },
    bridgeDesc: {
      id: "Aplikasi bisnis Laravel + MySQL untuk alur operasional terstruktur, berdampingan dengan web interaktif & micro-tools di Next.js 16 + Node.js 22.",
      en: "Laravel + MySQL business applications for structured operations alongside interactive web hubs & browser tools running on Next.js 16 + Node.js 22.",
    },
    labTitle: { id: "5 Micro-Tools Gratis di /lab", en: "5 Free Micro-Tools in /lab" },
    labDesc: {
      id: "Semua berjalan langsung di browser — tanpa login, tanpa kirim data sensitif ke server.",
      en: "All running locally in your browser — no sign-up, zero sensitive payload sent to third-party servers.",
    },
    openLab: { id: "Buka Semua Tools", en: "Open All Tools" },
  },
  sections: {
    featuredAppsTitle: { id: "Etalase Aplikasi & Arsitektur Sistem", en: "App Showcase & System Architecture" },
    featuredAppsSub: {
      id: "Aplikasi produksi Next.js, studi kasus arsitektur sistem instansi (anonim), dan cetak biru aplikasi Laravel siap implementasi.",
      en: "Live Next.js production hub, anonymized public-sector system architecture case study, and deployment-ready Laravel blueprints.",
    },
    viewAllApps: { id: "Lihat Semua di /apps", en: "View All in /apps" },
    notesTitle: { id: "Catatan Sistem & Devlog", en: "System Notes & Devlog" },
    notesSub: {
      id: "Refleksi teknis, catatan analisis sistem, dan pengalaman membangun web di era AI.",
      en: "Technical reflections, system analysis notes, and lessons from building in the AI era.",
    },
    viewAllNotes: { id: "Baca Semua Catatan", en: "Read All Notes" },
    ctaBandTitle: {
      id: "Punya ide aplikasi atau alur kerja yang masih berantakan?",
      en: "Have an app idea or a messy workflow that needs structure?",
    },
    ctaBandDesc: {
      id: "Mulai dari menyusun skema database & SRS di ERD Builder, simulasi modul di Scope Estimator, atau langsung diskusikan rencana proyek Anda.",
      en: "Start by drafting your database schema & SRS in the ERD Builder, simulating scope in the Estimator, or reach out directly to discuss your build.",
    },
    ctaBandBtnErd: { id: "Coba ERD & Spec Builder", en: "Try ERD & Spec Builder" },
    ctaBandBtnEstimator: { id: "Scope Estimator", en: "Scope Estimator" },
    ctaBandBtnContact: { id: "Hubungi Oki", en: "Contact Oki" },
  },
  footer: {
    tagline: {
      id: "Dirancang dengan pendekatan System-First dari Cirebon, Jawa Barat.",
      en: "Crafted with a System-First mindset from Cirebon, Indonesia.",
    },
    copyEmail: { id: "Salin Email", en: "Copy Email" },
    copiedEmail: { id: "Email Tersalin!", en: "Email Copied!" },
    quickLinks: { id: "Navigasi", en: "Navigation" },
    profileCol: { id: "Profil", en: "Profile" },
    ecosystem: { id: "Ekosistem", en: "Ecosystem" },
    cityLine: { id: "Cirebon, Jawa Barat", en: "Cirebon, Indonesia" },
  },
} as const satisfies Record<string, Record<string, BiText>>;
