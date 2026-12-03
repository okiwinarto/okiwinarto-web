"use client";

import React, { useMemo, useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface LineItem {
  id: number;
  description: string;
  qty: number;
  price: number;
}

export function InvoiceGenerator() {
  const { lang } = useLanguage();
  const [docType, setDocType] = useState<"INVOICE" | "KWITANSI">("INVOICE");
  const [currency, setCurrency] = useState<"IDR" | "USD">("IDR");
  const [docNumber, setDocNumber] = useState("INV-2026-001");
  const [issueDate, setIssueDate] = useState("2026-11-29");
  const [dueDate, setDueDate] = useState("2026-12-06");

  const [senderName, setSenderName] = useState("Oki Winarto Studio");
  const [senderInfo, setSenderInfo] = useState("Cirebon, Jawa Barat\nme@okiwinarto.com");
  const [clientName, setClientName] = useState("PT Contoh Karya Nusantara");
  const [clientInfo, setClientInfo] = useState("Jl. Sudirman No. 10, Bandung");

  const [items, setItems] = useState<LineItem[]>([
    {
      id: 1,
      description: "Analisis Sistem & Perancangan Arsitektur Web App",
      qty: 1,
      price: 2500000,
    },
    {
      id: 2,
      description: "Pengembangan Modul Dashboard & Integrasi MySQL",
      qty: 1,
      price: 3500000,
    },
  ]);

  const [discountPercent, setDiscountPercent] = useState(0);
  const [taxPercent, setTaxPercent] = useState(0);
  const [notes, setNotes] = useState(
    "Transfer ke Bank BCA / Mandiri a.n. Oki Winarto. Terima kasih atas kepercayaannya."
  );

  const formatMoney = (amount: number) => {
    if (currency === "IDR") {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(amount);
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce((acc, item) => acc + item.qty * item.price, 0);
    const discountAmount = (subtotal * discountPercent) / 100;
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const taxAmount = (afterDiscount * taxPercent) / 100;
    const grandTotal = afterDiscount + taxAmount;
    return { subtotal, discountAmount, taxAmount, grandTotal };
  }, [items, discountPercent, taxPercent]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), description: "Item layanan baru", qty: 1, price: 500000 },
    ]);
  };

  const updateItem = (id: number, field: keyof LineItem, value: string | number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const removeItem = (id: number) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Editor Form (Hidden on Print) */}
      <div className="no-print space-y-5 rounded-2xl border border-hairline bg-surface p-5 shadow-editorial lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-hairline bg-paper p-0.5 font-mono text-xs">
            {(["INVOICE", "KWITANSI"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setDocType(mode)}
                className={`rounded-md px-3 py-1.5 font-semibold ${
                  docType === mode ? "bg-ink text-paper" : "text-muted"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-lg border border-hairline bg-paper p-0.5 font-mono text-xs">
            {(["IDR", "USD"] as const).map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => setCurrency(cur)}
                className={`rounded-md px-2.5 py-1.5 font-semibold ${
                  currency === cur ? "bg-vermilion text-white" : "text-muted"
                }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="font-mono text-[11px] text-muted">No. Dokumen</label>
            <input
              type="text"
              value={docNumber}
              onChange={(e) => setDocNumber(e.target.value)}
              className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
            />
          </div>
          <div>
            <label className="font-mono text-[11px] text-muted">Tanggal</label>
            <input
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
            />
          </div>
          <div>
            <label className="font-mono text-[11px] text-muted">Jatuh Tempo</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="font-mono text-[11px] text-muted">
              {lang === "id" ? "Dari (Pengirim)" : "From (Sender)"}
            </label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink"
            />
            <textarea
              rows={2}
              value={senderInfo}
              onChange={(e) => setSenderInfo(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 text-xs text-ink"
            />
          </div>

          <div>
            <label className="font-mono text-[11px] text-muted">
              {lang === "id" ? "Kepada (Klien)" : "Bill To (Client)"}
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink"
            />
            <textarea
              rows={2}
              value={clientInfo}
              onChange={(e) => setClientInfo(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 text-xs text-ink"
            />
          </div>
        </div>

        {/* Line Items */}
        <div>
          <div className="flex items-center justify-between">
            <label className="font-mono text-[11px] font-semibold uppercase text-muted">
              {lang === "id" ? "Daftar Item" : "Line Items"}
            </label>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-vermilion hover:underline"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{lang === "id" ? "Tambah Item" : "Add Item"}</span>
            </button>
          </div>
          <div className="mt-2 space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 items-center gap-1.5 rounded-xl border border-hairline bg-paper p-2"
              >
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateItem(item.id, "description", e.target.value)}
                  className="col-span-6 rounded border border-hairline bg-surface px-2 py-1 text-xs text-ink"
                />
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) => updateItem(item.id, "qty", Math.max(1, Number(e.target.value)))}
                  className="col-span-2 rounded border border-hairline bg-surface px-2 py-1 font-mono text-xs text-ink"
                />
                <input
                  type="number"
                  min={0}
                  value={item.price}
                  onChange={(e) => updateItem(item.id, "price", Math.max(0, Number(e.target.value)))}
                  className="col-span-3 rounded border border-hairline bg-surface px-2 py-1 font-mono text-xs text-ink"
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="col-span-1 flex justify-center text-muted hover:text-vermilion"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="font-mono text-[11px] text-muted">Diskon (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Math.min(100, Math.max(0, Number(e.target.value))))}
              className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
            />
          </div>
          <div>
            <label className="font-mono text-[11px] text-muted">Pajak / PPN (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              value={taxPercent}
              onChange={(e) => setTaxPercent(Math.min(100, Math.max(0, Number(e.target.value))))}
              className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
            />
          </div>
        </div>

        <div>
          <label className="font-mono text-[11px] text-muted">
            {lang === "id" ? "Catatan / Rekening Pembayaran" : "Payment Notes / Bank Details"}
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1 w-full rounded-lg border border-hairline bg-paper px-2.5 py-1.5 text-xs text-ink"
          />
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-vermilion px-4 py-3 font-display text-sm font-bold text-white shadow-tactile transition hover:bg-vermilion-hover"
        >
          <Printer className="h-4 w-4" />
          <span>{lang === "id" ? "Cetak / Simpan sebagai PDF" : "Print / Save as PDF"}</span>
        </button>
      </div>

      {/* Live A4 Preview (Printed cleanly) */}
      <div className="lg:col-span-7">
        <div className="print-surface rounded-2xl border border-hairline bg-white p-6 text-[#161614] shadow-editorial sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4DFD5] pb-6">
            <div>
              <span className="inline-block rounded bg-[#E04F26] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-white">
                {docType}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-[#161614]">
                {senderName}
              </h3>
              <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[#5E5B55]">
                {senderInfo}
              </p>
            </div>

            <div className="text-left font-mono text-xs sm:text-right">
              <div className="text-sm font-bold text-[#161614]">{docNumber}</div>
              <div className="mt-1 text-[#5E5B55]">
                {lang === "id" ? "Terbit" : "Issued"}: {issueDate}
              </div>
              {docType === "INVOICE" && (
                <div className="text-[#5E5B55]">
                  {lang === "id" ? "Jatuh Tempo" : "Due"}: {dueDate}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#5E5B55]">
              {docType === "INVOICE"
                ? lang === "id"
                  ? "Ditagihkan Kepada"
                  : "Billed To"
                : lang === "id"
                  ? "Diterima Dari"
                  : "Received From"}
            </div>
            <div className="mt-1 font-display text-base font-bold text-[#161614]">
              {clientName}
            </div>
            <p className="whitespace-pre-line text-xs text-[#5E5B55]">{clientInfo}</p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b-2 border-[#161614] font-mono uppercase text-[#5E5B55]">
                  <th className="py-2 pr-3">{lang === "id" ? "Deskripsi" : "Description"}</th>
                  <th className="py-2 px-2 text-right">Qty</th>
                  <th className="py-2 px-2 text-right">{lang === "id" ? "Harga" : "Rate"}</th>
                  <th className="py-2 pl-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-[#E4DFD5]">
                    <td className="py-3 pr-3 font-medium text-[#161614]">{item.description}</td>
                    <td className="py-3 px-2 text-right font-mono">{item.qty}</td>
                    <td className="py-3 px-2 text-right font-mono">{formatMoney(item.price)}</td>
                    <td className="py-3 pl-2 text-right font-mono font-semibold">
                      {formatMoney(item.qty * item.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="w-full max-w-xs space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#5E5B55]">
                <span>Subtotal</span>
                <span>{formatMoney(totals.subtotal)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-[#5E5B55]">
                  <span>Diskon ({discountPercent}%)</span>
                  <span>-{formatMoney(totals.discountAmount)}</span>
                </div>
              )}
              {taxPercent > 0 && (
                <div className="flex justify-between text-[#5E5B55]">
                  <span>Pajak ({taxPercent}%)</span>
                  <span>{formatMoney(totals.taxAmount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t-2 border-[#161614] pt-2 text-sm font-bold text-[#161614]">
                <span>TOTAL</span>
                <span className="text-[#E04F26]">{formatMoney(totals.grandTotal)}</span>
              </div>
            </div>
          </div>

          {notes && (
            <div className="mt-8 rounded-xl border border-[#E4DFD5] bg-[#FAF8F5] p-4 text-xs leading-relaxed text-[#5E5B55]">
              <strong className="block font-mono text-[11px] uppercase text-[#161614]">
                {lang === "id" ? "Catatan" : "Notes"}
              </strong>
              <span className="mt-1 block whitespace-pre-line">{notes}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
