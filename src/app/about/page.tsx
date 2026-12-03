"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, GraduationCap, MapPin, Wrench } from "lucide-react";
import { SITE_DATA } from "@/data/site";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6">
        {/* Bio Intro */}
        <section className="rounded-xl border border-hairline bg-surface p-6 shadow-editorial sm:p-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 text-ink font-medium">
              <MapPin className="h-3.5 w-3.5 text-cobalt" />
              {lang === "id" ? SITE_DATA.owner.city : "Cirebon, West Java, Indonesia"}
            </span>
            <span>·</span>
            <span>{SITE_DATA.owner.timezoneLabel}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {lang === "id"
              ? "Berangkat dari Analisis Sistem, Membangun Aplikasi dengan AI."
              : "Rooted in System Analysis, Shipping Apps with AI."}
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/90">
            <p>
              {lang === "id"
                ? "Saya Oki Winarto — lulusan S1 Teknik Komputer Universitas Diponegoro (UNDIP) yang sehari-hari bekerja sebagai ASN Pranata Komputer di Pemerintah Provinsi Jawa Barat, sekaligus membangun aplikasi web independen dari Cirebon."
                : "I'm Oki Winarto — a Computer Engineering graduate from Diponegoro University (UNDIP) serving as a Civil Servant Systems Analyst (Pranata Komputer) for the West Java Provincial Government while building independent web apps from Cirebon."}
            </p>
            <p className="text-muted">
              {lang === "id"
                ? "Sebelumnya saya banyak berkutat di PHP, Laravel, dan MySQL. Dalam perjalanan membangun aplikasi, saya menyadari kekuatan saya bukan pada menghafal sintaks sampai larut malam, melainkan pada memahami masalah lapangan, merancang arsitektur sistem yang masuk akal, lalu mengorkestrasi AI sebagai tim eksekusi."
                : "My foundation is PHP, Laravel, and MySQL. Over time I realized my real edge isn't memorizing syntax late into the night—it's framing real operational problems, designing coherent relational systems, and orchestrating AI tooling as a disciplined build team."}
            </p>
            <p className="text-muted">
              {lang === "id"
                ? "Website okiwinarto.com ini adalah wujud nyata transisi tersebut: web utama saya bangun dengan Next.js 16 & Node.js 22, sementara aplikasi-aplikasi bisnis Laravel tetap berjalan lincah di arsitektur PHP/MySQL."
                : "okiwinarto.com embodies that bridge: the main platform runs on Next.js 16 & Node.js 22 while dedicated business systems leverage clean PHP/Laravel and MySQL."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-hairline pt-6">
            <div className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-elevated px-3.5 py-2 font-mono text-xs text-ink">
              <GraduationCap className="h-4 w-4 text-cobalt" />
              <span>S1 Teknik Komputer · UNDIP</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-elevated px-3.5 py-2 font-mono text-xs text-ink">
              <Cpu className="h-4 w-4 text-teal" />
              <span>Pranata Komputer · Pemprov Jabar</span>
            </div>
          </div>
        </section>

        {/* /now Section */}
        <section id="now" className="scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5 text-cobalt" />
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {lang === "id" ? "Sedang Fokus Apa Sekarang (/now)" : "What I'm Focused On (/now)"}
              </h2>
            </div>
            <span className="rounded border border-hairline bg-surface px-3 py-1 font-mono text-xs text-muted">
              {t(SITE_DATA.now.updatedAt)}
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {SITE_DATA.now.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-hairline bg-surface p-5 shadow-editorial"
              >
                <span className="font-mono text-[11px] font-semibold uppercase text-teal">
                  {t(item.tag)}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-ink">
                  {t(item.title)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {t(item.detail)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* /uses Section */}
        <section id="uses" className="scroll-mt-24">
          <div className="flex items-center gap-2.5">
            <Wrench className="h-5 w-5 text-cobalt" />
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {lang === "id" ? "Alat & Tech Stack Andalan (/uses)" : "Tools & Tech Stack (/uses)"}
            </h2>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {SITE_DATA.uses.map((group, gIdx) => (
              <div
                key={gIdx}
                className="rounded-xl border border-hairline bg-surface p-6 shadow-editorial"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                  {t(group.category)}
                </h3>
                <div className="mt-4 space-y-4">
                  {group.items.map((tool) => (
                    <div key={tool.name} className="border-t border-hairline pt-3 first:border-t-0 first:pt-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-bold text-ink">
                          {tool.name}
                        </span>
                        <span className="rounded border border-hairline bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
                          {t(tool.role)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                        {t(tool.note)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Next Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-hairline bg-surface p-6 shadow-editorial">
          <div>
            <h3 className="font-display text-lg font-bold text-ink">
              {lang === "id" ? "Ingin melihat ringkasan profesional atau mengobrol?" : "Want to view my formal CV or get in touch?"}
            </h3>
            <p className="text-sm text-muted">
              {lang === "id"
                ? "Buka halaman CV siap-cetak PDF atau kirim pesan lewat formulir kontak."
                : "Check out the print-ready PDF CV or reach out via the contact form."}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/cv"
              className="rounded-lg border border-hairline bg-elevated px-4 py-2.5 font-mono text-xs font-semibold text-ink hover:border-cobalt/50"
            >
              {lang === "id" ? "Buka CV" : "Open CV"}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-cobalt px-4 py-2.5 font-display text-xs font-bold text-white hover:bg-cobalt-hover"
            >
              <span>{lang === "id" ? "Hubungi Saya" : "Contact Me"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
