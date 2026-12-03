"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Download, Image as ImageIcon, ShieldCheck, Upload } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ImageCompressor() {
  const { lang } = useLanguage();
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string>("");
  const [compressedUrl, setCompressedUrl] = useState<string>("");
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);
  const [outputFormat, setOutputFormat] = useState<"image/webp" | "image/jpeg" | "image/png">(
    "image/webp"
  );
  const [quality, setQuality] = useState(80);
  const [maxWidth, setMaxWidth] = useState(1600);
  const [processedKey, setProcessedKey] = useState("");

  const currentKey = `${sourceUrl}|${outputFormat}|${quality}|${maxWidth}`;
  const processing = Boolean(sourceFile && sourceUrl && processedKey !== currentKey);

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    setSourceFile(file);
    const url = URL.createObjectURL(file);
    setSourceUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  useEffect(() => {
    if (!sourceFile || !sourceUrl) return;
    let cancelled = false;
    const jobKey = `${sourceUrl}|${outputFormat}|${quality}|${maxWidth}`;

    const img = new window.Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const targetW = Math.max(1, Math.round(img.width * scale));
      const targetH = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (outputFormat === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);

      canvas.toBlob(
        (blob) => {
          if (cancelled || !blob) return;
          const nextUrl = URL.createObjectURL(blob);
          setCompressedUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return nextUrl;
          });
          setCompressedSize(blob.size);
          setDimensions({ w: targetW, h: targetH });
          setProcessedKey(jobKey);
        },
        outputFormat,
        quality / 100
      );
    };
    img.src = sourceUrl;

    return () => {
      cancelled = true;
    };
  }, [sourceFile, sourceUrl, outputFormat, quality, maxWidth]);

  const savedPercent =
    sourceFile && compressedSize > 0
      ? Math.round(((sourceFile.size - compressedSize) / sourceFile.size) * 100)
      : 0;

  const ext = outputFormat === "image/webp" ? "webp" : outputFormat === "image/jpeg" ? "jpg" : "png";

  const handleDownload = () => {
    if (!compressedUrl || !sourceFile) return;
    const baseName = sourceFile.name.replace(/\.[^.]+$/, "");
    const a = document.createElement("a");
    a.href = compressedUrl;
    a.download = `${baseName}-compressed.${ext}`;
    a.click();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-5 rounded-2xl border border-hairline bg-surface p-6 shadow-editorial lg:col-span-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-sage-soft px-3 py-1 font-mono text-[11px] font-medium text-sage">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>
            {lang === "id"
              ? "100% Lokal di Browser · Gambar tidak diunggah ke server"
              : "100% Browser-Local · Images never leave your device"}
          </span>
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-hairline bg-paper p-8 text-center transition hover:border-vermilion/60">
          <Upload className="h-8 w-8 text-vermilion" />
          <span className="mt-3 font-display text-sm font-bold text-ink">
            {lang === "id"
              ? "Pilih atau seret gambar (PNG, JPG, WebP)"
              : "Choose or drop an image (PNG, JPG, WebP)"}
          </span>
          <span className="mt-1 font-mono text-xs text-muted">
            {sourceFile ? sourceFile.name : "Max speed via HTML5 Canvas"}
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => handleFileSelect(e.target.files?.[0])}
            className="hidden"
          />
        </label>

        <div>
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion">
            {lang === "id" ? "Format Keluaran" : "Output Format"}
          </label>
          <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-xs">
            {[
              { id: "image/webp" as const, label: "WebP (Rekomendasi)" },
              { id: "image/jpeg" as const, label: "JPEG" },
              { id: "image/png" as const, label: "PNG" },
            ].map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => setOutputFormat(fmt.id)}
                className={`rounded-xl border px-3 py-2 font-semibold transition ${
                  outputFormat === fmt.id
                    ? "border-vermilion bg-vermilion text-white"
                    : "border-hairline bg-paper text-muted hover:text-ink"
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between font-mono text-xs">
            <span className="text-muted">
              {lang === "id" ? "Kualitas Kompresi" : "Compression Quality"}
            </span>
            <span className="font-bold text-ink">{quality}%</span>
          </div>
          <input
            type="range"
            min={15}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="mt-2 w-full accent-[#E04F26]"
          />
        </div>

        <div>
          <div className="flex justify-between font-mono text-xs">
            <span className="text-muted">
              {lang === "id" ? "Lebar Maksimal (Resize)" : "Max Width (Resize)"}
            </span>
            <span className="font-bold text-ink">{maxWidth}px</span>
          </div>
          <input
            type="range"
            min={480}
            max={2560}
            step={80}
            value={maxWidth}
            onChange={(e) => setMaxWidth(Number(e.target.value))}
            className="mt-2 w-full accent-[#E04F26]"
          />
        </div>
      </div>

      {/* Preview & Metrics */}
      <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-elevated/60 p-6 lg:col-span-6">
        {sourceFile ? (
          <>
            <div>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                <div className="rounded-xl border border-hairline bg-surface p-3">
                  <div className="text-[11px] text-muted">Original</div>
                  <div className="mt-1 font-bold text-ink">{formatBytes(sourceFile.size)}</div>
                </div>
                <div className="rounded-xl border border-hairline bg-surface p-3">
                  <div className="text-[11px] text-muted">Output</div>
                  <div className="mt-1 font-bold text-vermilion">
                    {processing ? "..." : formatBytes(compressedSize)}
                  </div>
                </div>
                <div className="rounded-xl border border-hairline bg-surface p-3">
                  <div className="text-[11px] text-muted">
                    {lang === "id" ? "Hemat" : "Saved"}
                  </div>
                  <div className="mt-1 font-bold text-sage">
                    {savedPercent >= 0 ? `-${savedPercent}%` : `+${Math.abs(savedPercent)}%`}
                  </div>
                </div>
              </div>

              {compressedUrl && (
                <div className="mt-4 overflow-hidden rounded-xl border border-hairline bg-paper p-2">
                  <Image
                    src={compressedUrl}
                    alt="Compressed Preview"
                    width={dimensions?.w || 640}
                    height={dimensions?.h || 400}
                    unoptimized
                    className="max-h-64 w-full rounded-lg object-contain"
                  />
                  {dimensions && (
                    <div className="mt-2 text-center font-mono text-[11px] text-muted">
                      {dimensions.w} × {dimensions.h} px · {ext.toUpperCase()}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!compressedUrl || processing}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-vermilion px-4 py-3 font-display text-sm font-bold text-white shadow-tactile transition hover:bg-vermilion-hover disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              <span>
                {lang === "id" ? `Unduh Hasil (.${ext})` : `Download Output (.${ext})`}
              </span>
            </button>
          </>
        ) : (
          <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-hairline bg-surface/60 p-8 text-center">
            <ImageIcon className="h-10 w-10 text-muted/60" />
            <p className="mt-3 text-sm text-muted">
              {lang === "id"
                ? "Pilih gambar di sebelah kiri untuk melihat hasil kompresi dan konversi instan."
                : "Pick an image on the left to inspect instant compression & conversion."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
