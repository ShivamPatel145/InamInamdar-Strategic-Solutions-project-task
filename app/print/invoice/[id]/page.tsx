import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export default async function InvoicePrintPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: inv, error } = await supabase.from("invoices").select("*").eq("id", params.id).single();
  
  if (error || !inv) return notFound();

  return (
    <div className="max-w-4xl mx-auto p-12 bg-white min-h-screen text-black">
      <div className="flex justify-between items-start mb-16">
        <div>
          <h1 className="text-4xl font-serif font-bold tracking-tight">LexOS++ Legal Group</h1>
          <p className="text-gray-500 text-sm mt-1">123 Justice Way, Suite 400<br/>New York, NY 10001<br/>billing@lexos.law</p>
        </div>
        <div className="text-right">
          <h2 className="text-3xl font-light text-gray-400">INVOICE</h2>
          <p className="font-bold text-xl mt-2">{inv.invoice_number}</p>
          <p className="text-gray-500 text-sm">Issued: {new Date(inv.created_at).toLocaleDateString()}</p>
          {inv.due_date && <p className="text-rose-600 font-semibold text-sm">Due: {new Date(inv.due_date).toLocaleDateString()}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-16 border-y border-gray-200 py-8">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Billed To</h3>
          <p className="text-lg font-bold">{inv.client_name}</p>
          <p className="text-gray-600">{inv.client_email}</p>
        </div>
        <div className="text-right">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Matter Reference</h3>
          <p className="font-medium">{inv.matter_reference || "General Counsel"}</p>
        </div>
      </div>

      <div className="mb-16">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Description of Service</h3>
        <div className="bg-gray-50 p-6 rounded whitespace-pre-wrap text-sm leading-relaxed border border-gray-100">
          {inv.notes || "Professional legal services rendered as per standard retainer agreement."}
        </div>
      </div>

      <div className="flex justify-end border-t border-gray-200 pt-8">
        <div className="w-64 space-y-3 text-right">
           <div className="flex justify-between text-gray-600">
             <span>Subtotal</span>
             <span>${Number(inv.subtotal).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
           </div>
           <div className="flex justify-between text-gray-600 border-b border-gray-200 pb-3">
             <span>Tax</span>
             <span>${Number(inv.tax_amount).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
           </div>
           <div className="flex justify-between text-2xl font-bold pt-2">
             <span>Total Due</span>
             <span>${Number(inv.total_amount).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
           </div>
        </div>
      </div>

      <div className="mt-24 text-center text-sm text-gray-400">
        <p>Please make all checks payable to LexOS++ Legal Group. For wire transfers, contact billing@lexos.law.</p>
        <p className="mt-2 text-xs">Payment is due within 30 days. A 1.5% late fee applies implicitly thereafter.</p>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `window.onload = function() { window.print(); }`
        }}
      />
    </div>
  );
}
