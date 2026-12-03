"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const PRESETS = [
  { name: "Blueprint Ink", fg: "#0D1526", bg: "#F4F6FA" },
  { name: "Cobalt", fg: "#1D4ED8", bg: "#FFFFFF" },
  { name: "Blueprint Teal", fg: "#0F766E", bg: "#FFFFFF" },
  { name: "Classic BW", fg: "#000000", bg: "#FFFFFF" },
];

export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("8")) {
    return `62${digits}`;
  }
  return digits;
}

export function WhatsappQrGenerator() {
  const { lang } = useLanguage();
  const [phoneInput, setPhoneInput] = useState("0812-3456-7890");
  const [message, setMessage] = useState("Halo! Saya tertarik untuk berdiskusi mengenai proyek aplikasi.");
  const [fgColor, setFgColor] = useState("#0D1526");
  const [bgColor, setBgColor] = useState("#F4F6FA");
  const [pngUrl, setPngUrl] = useState<string>("");
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const normalizedPhone = useMemo(() => normalizeIndonesianPhone(phoneInput), [phoneInput]);

  const waLink = useMemo(() => {
    if (!normalizedPhone) return "";
    const textParam = message.trim() ? `?text=${encodeURIComponent(message.trim())}` : "";
    return `https://wa.me/${normalizedPhone}${textParam}`;
  }, [normalizedPhone, message]);

  useEffect(() => {
    let active = true;
    if (!waLink) {
      return;
    }

    const generate = async () => {
      try {
        const [dataUrl, svg] = await Promise.all([
          QRCode.toDataURL(waLink, {
            width: 640,
            margin: 2,
            color: { dark: fgColor, light: bgColor },
          }),
          QRCode.toString(waLink, {
            type: "svg",
            margin: 2,
            color: { dark: fgColor, light: bgColor },
          }),
        ]);
        if (active) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
        }
      } catch {
        // Keep previous valid QR if color hex temporarily incomplete
      }
    };

    generate();
    return () => {
      active = false;
    };
  }, [waLink, fgColor, bgColor]);

  const activePngUrl = waLink ? pngUrl : "";
  const activeSvgMarkup = waLink ? svgMarkup : "";

  const handleCopy = async () => {
    if (!waLink) return;
    try {
      await navigator.clipboard.writeText(waLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const downloadPng = () => {
    if (!activePngUrl) return;
    const a = document.createElement("a");
    a.href = activePngUrl;
    a.download = `wa-qr-${normalizedPhone || "link"}.png`;
    a.click();
  };

  const downloadSvg = () => {
    if (!activeSvgMarkup) return;
    const blob = new Blob([activeSvgMarkup], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wa-qr-${normalizedPhone || "link"}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-5 rounded-2xl border border-hairline bg-surface p-6 shadow-editorial lg:col-span-7">
        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion">
            1. {lang === "id" ? "Nomor WhatsApp" : "WhatsApp Number"}
          </label>
          <input
            type="text"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="0812-xxxx-xxxx atau 62812..."
            className="mt-2 w-full rounded-xl border border-hairline bg-paper px-3.5 py-2.5 font-mono text-sm text-ink focus:border-vermilion focus:outline-none"
          />
          <p className="mt-1.5 font-mono text-xs text-muted">
            {lang === "id" ? "Otomatis dinormalisasi ke format internasional:" : "Auto-normalized format:"}{" "}
            <span className="font-semibold text-sage">+{normalizedPhone || "-"}</span>
          </p>
        </div>

        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion">
            2. {lang === "id" ? "Pesan Pembuka Otomatis" : "Pre-filled Message"}
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 w-full rounded-xl border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-vermilion focus:outline-none"
          />
        </div>

        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion">
            3. {lang === "id" ? "Warna QR Code" : "QR Palette"}
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  setFgColor(preset.fg);
                  setBgColor(preset.bg);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-ink hover:border-vermilion/60"
              >
                <span
                  className="h-3 w-3 rounded-full border border-hairline"
                  style={{ backgroundColor: preset.fg }}
                />
                <span>{preset.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="flex items-center justify-between rounded-xl border border-hairline bg-paper px-3 py-2 font-mono text-xs">
              <span>Foreground</span>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="h-6 w-8 cursor-pointer bg-transparent"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-hairline bg-paper px-3 py-2 font-mono text-xs">
              <span>Background</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-6 w-8 cursor-pointer bg-transparent"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Preview & Export */}
      <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-elevated/60 p-6 lg:col-span-5">
        <div className="flex flex-col items-center">
          <div className="rounded-2xl border border-hairline bg-white p-4 shadow-editorial">
            {activePngUrl ? (
              <Image
                src={activePngUrl}
                alt="WhatsApp QR Code"
                width={208}
                height={208}
                unoptimized
                className="h-52 w-52 rounded-lg object-contain"
              />
            ) : (
              <div className="flex h-52 w-52 items-center justify-center font-mono text-xs text-muted">
                {lang === "id" ? "Masukkan nomor valid" : "Enter a valid number"}
              </div>
            )}
          </div>

          <div className="mt-4 w-full rounded-xl border border-hairline bg-surface p-3 font-mono text-xs text-ink break-all">
            {waLink || "https://wa.me/..."}
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!waLink}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-hairline bg-surface px-3 py-2.5 font-mono text-xs font-semibold text-ink transition hover:border-vermilion/60 disabled:opacity-50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-sage" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Tersalin!" : "Salin Link"}</span>
            </button>
            <a
              href={waLink || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-hairline bg-surface px-3 py-2.5 font-mono text-xs font-semibold text-ink transition hover:border-sage"
            >
              <span>{lang === "id" ? "Tes Buka WA" : "Test Link"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={downloadPng}
              disabled={!activePngUrl}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-vermilion px-3 py-2.5 font-mono text-xs font-bold text-white transition hover:bg-vermilion-hover disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PNG</span>
            </button>
            <button
              type="button"
              onClick={downloadSvg}
              disabled={!activeSvgMarkup}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink px-3 py-2.5 font-mono text-xs font-bold text-paper transition hover:bg-vermilion disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download SVG</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
