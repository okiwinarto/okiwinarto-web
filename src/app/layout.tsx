import type { Metadata } from "next";
import { Schibsted_Grotesk, Hanken_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { SiteShell } from "@/components/layout/SiteShell";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://okiwinarto.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Oki Winarto — System Analyst & AI-Native App Builder",
    template: "%s · okiwinarto.com",
  },
  description:
    "Website resmi Oki Winarto (Cirebon). System Analyst, Pranata Komputer, pembangun aplikasi Laravel & Node.js — etalase arsitektur sistem, devlog, dan 5 micro-tools gratis.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Oki Winarto — System Analyst & AI-Native App Builder",
    description:
      "Merancang sistem yang jernih, lalu mengorkestrasi AI menjadi aplikasi nyata. Etalase arsitektur, devlog, dan 5 micro-tools gratis di /lab.",
    url: siteUrl,
    siteName: "okiwinarto.com",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oki Winarto — System Analyst & AI-Native App Builder",
    description:
      "Merancang sistem yang jernih, lalu mengorkestrasi AI menjadi aplikasi nyata. Laravel + Next.js & 5 micro-tools gratis.",
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('ow-theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Oki Winarto",
      url: siteUrl,
      email: "mailto:me@okiwinarto.com",
      jobTitle: "System Analyst & AI-Native App Builder",
      description:
        "Computer Engineering graduate (UNDIP) & Systems Analyst (Pranata Komputer) building Laravel and Next.js web applications from Cirebon, Indonesia.",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Diponegoro",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cirebon",
        addressRegion: "West Java",
        addressCountry: "ID",
      },
      sameAs: [
        "https://github.com/okiwinarto",
        "https://linkedin.com/in/okiwinarto",
        "https://instagram.com/okiwinarto",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "okiwinarto.com",
      description:
        "Personal hub, systems architecture showcase, devlog, and browser-native micro-tools lab by Oki Winarto.",
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: ["id-ID", "en-US"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${schibsted.variable} ${hanken.variable} ${firaCode.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <SiteShell>{children}</SiteShell>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
