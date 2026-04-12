"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

interface InvoiceData {
  invoice_number: string;
  client_name: string;
  client_email: string;
  matter_reference: string | null;
  status: string;
  subtotal: number;
  tax_amount: number;
  total_amount: number;
  trust_applied: number;
  due_date: string | null;
  created_at: string;
  notes: string | null;
}

function fmt(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function fmtDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function DownloadPdfButton({ invoiceNumber, invoice }: { invoiceNumber: string; invoice: InvoiceData }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (typeof window === "undefined") return;
    setLoading(true);

    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

      const W = 210;
      const margin = 20;
      const col2 = W / 2 + 5;
      let y = 0;

      // ── Header Bar ──────────────────────────────────────────
      doc.setFillColor(15, 15, 15);
      doc.rect(0, 0, W, 42, "F");

      doc.setFontSize(18);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 255, 255);
      doc.text("LexOS++", margin, 18);

      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(180, 180, 180);
      doc.text("SECURE LEGAL PLATFORM", margin, 24);

      doc.setFontSize(22);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 255, 255);
      doc.text("INVOICE", W - margin, 16, { align: "right" });

      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(180, 180, 180);
      doc.text(invoice.invoice_number, W - margin, 23, { align: "right" });

      // Status pill
      const statusColors: Record<string, [number, number, number]> = {
        paid:      [16,  185, 129],
        sent:      [59,  130, 246],
        overdue:   [239, 68,  68],
        draft:     [107, 114, 128],
        cancelled: [107, 114, 128],
      };
      const [r, g, b] = statusColors[invoice.status] ?? [107, 114, 128];
      doc.setFillColor(r, g, b);
      doc.roundedRect(W - margin - 28, 28, 28, 8, 2, 2, "F");
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 255, 255);
      doc.text(invoice.status.toUpperCase(), W - margin - 14, 33.5, { align: "center" });

      y = 52;

      // ── From / To ───────────────────────────────────────────
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(150, 150, 150);
      doc.text("FROM", margin, y);
      doc.text("BILL TO", col2, y);
      y += 5;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(20, 20, 20);
      doc.text("LexOS++ Legal Group", margin, y);
      doc.text(invoice.client_name, col2, y);
      y += 5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(90, 90, 90);
      const fromLines = ["123 Law Street, Suite 100", "New York, NY 10001", "billing@lexos.legal"];
      const toLines = [invoice.client_email, invoice.matter_reference ?? "General Legal Matter"];
      fromLines.forEach(line => { doc.text(line, margin, y); y += 5; });
      y -= 15;
      toLines.forEach(line => { doc.text(line, col2, y); y += 5; });

      y += 8;

      // ── Divider ─────────────────────────────────────────────
      doc.setDrawColor(230, 230, 230);
      doc.setLineWidth(0.4);
      doc.line(margin, y, W - margin, y);
      y += 6;

      // ── Date Row ────────────────────────────────────────────
      const thirds = (W - margin * 2) / 3;
      [
        { label: "Issue Date",  value: fmtDate(invoice.created_at) },
        { label: "Due Date",    value: fmtDate(invoice.due_date), red: invoice.status === "overdue" },
        { label: "Invoice #",   value: invoice.invoice_number, mono: true },
      ].forEach(({ label, value, red, mono }, i) => {
        const x = margin + i * thirds;
        doc.setFontSize(7);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(150, 150, 150);
        doc.text(label.toUpperCase(), x, y);
        doc.setFontSize(9);
        doc.setFont(mono ? "courier" : "helvetica", "bold");
        doc.setTextColor(red ? 220 : 20, red ? 50 : 20, 20);
        doc.text(value, x, y + 5);
      });
      y += 16;

      // ── Divider ─────────────────────────────────────────────
      doc.setDrawColor(230, 230, 230);
      doc.line(margin, y, W - margin, y);
      y += 6;

      // ── Line Item Header ────────────────────────────────────
      doc.setFillColor(248, 248, 248);
      doc.rect(margin, y, W - margin * 2, 8, "F");
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(120, 120, 120);
      doc.text("DESCRIPTION", margin + 3, y + 5.5);
      doc.text("AMOUNT", W - margin - 3, y + 5.5, { align: "right" });
      y += 12;

      // ── Line Item ───────────────────────────────────────────
      doc.setFontSize(9.5);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(20, 20, 20);
      doc.text("Legal Services", margin, y);
      doc.text(fmt(invoice.subtotal), W - margin, y, { align: "right" });
      y += 5;

      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(110, 110, 110);
      doc.text(invoice.matter_reference ?? "General Legal Matter", margin, y);
      if (invoice.notes) {
        y += 5;
        const noteLines = doc.splitTextToSize(invoice.notes, 120);
        doc.setFontSize(7.5);
        doc.setFont("helvetica", "italic");
        doc.setTextColor(150, 150, 150);
        doc.text(noteLines, margin, y);
        y += noteLines.length * 4;
      }
      y += 12;

      // ── Totals ──────────────────────────────────────────────
      doc.setDrawColor(230, 230, 230);
      doc.line(W - margin - 70, y, W - margin, y);
      y += 5;

      const totals: [string, string, boolean?][] = [
        ["Subtotal",  fmt(invoice.subtotal)],
        ["Tax",       fmt(invoice.tax_amount)],
      ];
      if (Number(invoice.trust_applied) > 0) {
        totals.push([`Trust Applied`, `− ${fmt(invoice.trust_applied)}`, true]);
      }

      totals.forEach(([label, value, green]) => {
        doc.setFontSize(8.5);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(green ? 16 : 100, green ? 185 : 100, green ? 129 : 100);
        doc.text(label, W - margin - 70, y);
        doc.text(value, W - margin, y, { align: "right" });
        y += 6;
      });

      y += 2;
      doc.setDrawColor(20, 20, 20);
      doc.setLineWidth(0.6);
      doc.line(W - margin - 70, y, W - margin, y);
      y += 6;

      const netTotal = Number(invoice.total_amount) - Number(invoice.trust_applied);
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(20, 20, 20);
      doc.text("Total Due", W - margin - 70, y);
      doc.text(fmt(netTotal), W - margin, y, { align: "right" });

      y += 18;

      // ── Footer ──────────────────────────────────────────────
      doc.setDrawColor(230, 230, 230);
      doc.setLineWidth(0.4);
      doc.line(margin, y, W - margin, y);
      y += 6;

      doc.setFontSize(7.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(180, 180, 180);
      doc.text("Thank you for your trust in LexOS++ Legal Group.", margin, y);
      doc.text("Generated securely by LexOS++", W - margin, y, { align: "right" });

      // ── Save ────────────────────────────────────────────────
      doc.save(`${invoiceNumber}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={loading}
      className="gap-2 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold"
    >
      {loading ? (
        <><Loader2 className="h-4 w-4 animate-spin" /> Generating PDF...</>
      ) : (
        <><Download className="h-4 w-4" /> Download PDF</>
      )}
    </Button>
  );
}
