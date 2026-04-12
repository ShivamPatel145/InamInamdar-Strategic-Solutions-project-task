import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { DownloadPdfButton } from "./print-button";
import { Scale, CheckCircle2 } from "lucide-react";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  paid:      { label: "PAID",      color: "#10b981", bg: "#d1fae5" },
  sent:      { label: "SENT",      color: "#3b82f6", bg: "#dbeafe" },
  overdue:   { label: "OVERDUE",   color: "#ef4444", bg: "#fee2e2" },
  draft:     { label: "DRAFT",     color: "#6b7280", bg: "#f3f4f6" },
  cancelled: { label: "CANCELLED", color: "#6b7280", bg: "#f3f4f6" },
};

export default async function PrintInvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: inv, error } = await supabase
    .from("invoices")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !inv) notFound();

  const status = STATUS_CONFIG[inv.status] ?? STATUS_CONFIG.draft;
  const netTotal = Number(inv.total_amount) - Number(inv.trust_applied);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-zinc-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Download bar - outside invoice content */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-muted-foreground">Invoice Preview – {inv.invoice_number}</div>
          <DownloadPdfButton invoiceNumber={inv.invoice_number} invoice={inv} />
        </div>

        {/* Invoice content – this is what gets captured as PDF */}
        <div id="invoice-content" className="bg-white shadow-2xl rounded-2xl overflow-hidden">

        {/* Header Bar */}
        <div className="bg-[#0f0f0f] text-white px-10 py-8 flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight">LexOS<sup className="text-xs">++</sup></div>
              <div className="text-[10px] text-white/50 tracking-[3px] uppercase mt-0.5">Legal Practice Platform</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold tracking-tighter">INVOICE</div>
            <div className="text-sm font-mono text-white/60 mt-1">{inv.invoice_number}</div>
            <div className="mt-3 inline-block px-4 py-1 rounded-full text-xs font-bold tracking-widest"
              style={{ background: status.bg, color: status.color }}>
              {status.label}
            </div>
          </div>
        </div>

        {/* From / To */}
        <div className="grid grid-cols-2 gap-8 px-10 py-8 border-b border-gray-100">
          <div>
            <div className="text-[10px] font-bold text-gray-400 tracking-[2px] uppercase mb-3">From</div>
            <div className="font-bold text-gray-900 text-base">LexOS++ Legal Group</div>
            <div className="text-sm text-gray-500 mt-2 leading-7">
              123 Law Street, Suite 100<br />
              New York, NY 10001<br />
              billing@lexos.legal<br />
              +1 (212) 555-0100
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-gray-400 tracking-[2px] uppercase mb-3">Bill To</div>
            <div className="font-bold text-gray-900 text-base">{inv.client_name}</div>
            <div className="text-sm text-gray-500 mt-2 leading-7">
              {inv.client_email}<br />
              {inv.matter_reference && (
                <span className="text-gray-700 font-medium">Re: {inv.matter_reference}</span>
              )}
            </div>
          </div>
        </div>

        {/* Dates Row */}
        <div className="grid grid-cols-3 gap-0 border-b border-gray-100">
          {[
            { label: "Issue Date", value: formatDate(inv.created_at) },
            { label: "Due Date", value: formatDate(inv.due_date), highlight: inv.status === "overdue" },
            { label: "Invoice #", value: inv.invoice_number, mono: true },
          ].map((item, i) => (
            <div key={i} className={`px-10 py-5 ${i < 2 ? "border-r border-gray-100" : ""}`}>
              <div className="text-[10px] font-bold text-gray-400 tracking-[2px] uppercase mb-1">{item.label}</div>
              <div className={`text-sm font-semibold ${item.highlight ? "text-red-500" : "text-gray-900"} ${item.mono ? "font-mono text-xs" : ""}`}>
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Line Items */}
        <div className="px-10 py-8">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-900">
                <th className="text-left py-3 text-[10px] font-bold text-gray-400 tracking-[2px] uppercase">Description</th>
                <th className="text-right py-3 text-[10px] font-bold text-gray-400 tracking-[2px] uppercase">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-5">
                  <div className="font-semibold text-gray-900">Legal Services</div>
                  <div className="text-sm text-gray-500 mt-0.5">{inv.matter_reference || "General Legal Matter"}</div>
                  {inv.notes && (
                    <div className="text-xs text-gray-400 mt-1 italic">{inv.notes}</div>
                  )}
                </td>
                <td className="py-5 text-right font-semibold text-gray-900">{formatCurrency(Number(inv.subtotal))}</td>
              </tr>
            </tbody>
          </table>

          {/* Totals */}
          <div className="flex justify-end mt-6">
            <div className="w-72 space-y-2">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span><span>{formatCurrency(Number(inv.subtotal))}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Tax (9%)</span><span>{formatCurrency(Number(inv.tax_amount))}</span>
              </div>
              {Number(inv.trust_applied) > 0 && (
                <div className="flex justify-between text-sm text-emerald-600">
                  <span>Trust / Retainer Applied</span>
                  <span>− {formatCurrency(Number(inv.trust_applied))}</span>
                </div>
              )}
              <div className="flex justify-between border-t-2 border-gray-900 pt-3 mt-1 font-bold text-gray-900 text-base">
                <span>Total Due</span>
                <span>{formatCurrency(netTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        </div>{/* end invoice-content */}

        {/* Bottom bar */}
        <div className="flex items-center justify-center mt-6">
          <p className="text-xs text-muted-foreground">Generated by LexOS++ Secure Legal Platform</p>
        </div>
      </div>
    </div>
  );
}
