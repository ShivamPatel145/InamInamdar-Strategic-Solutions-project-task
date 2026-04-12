import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, Landmark, FileText, CreditCard, ExternalLink, AlertCircle, TrendingUp, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getInvoices, getCases } from "@/lib/data";
import type { Invoice } from "@/lib/data";
import { getUserRole } from "@/lib/rbac";
import { CreateInvoiceDialog } from "@/components/portal/create-invoice-dialog";
import Link from "next/link";

const STATUS_STYLES: Record<Invoice["status"], string> = {
  draft:     "text-muted-foreground border-border bg-secondary/20",
  sent:      "text-blue-500 border-blue-500/30 bg-blue-500/10",
  paid:      "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
  overdue:   "text-rose-500 border-rose-500/30 bg-rose-500/10",
  cancelled: "text-muted-foreground border-border line-through opacity-60",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function BillingPage() {
  const role = await getUserRole();
  const invoices = await getInvoices();
  const cases = await getCases();

  const outstanding = invoices
    .filter(i => i.status === "sent" || i.status === "overdue")
    .reduce((sum, i) => sum + Number(i.total_amount), 0);

  const totalPaid = invoices
    .filter(i => i.status === "paid")
    .reduce((sum, i) => sum + Number(i.total_amount), 0);

  const trustBalance = invoices.reduce((sum, i) => sum + Number(i.trust_applied), 0);
  const overdueCount = invoices.filter(i => i.status === "overdue").length;
  const paidCount = invoices.filter(i => i.status === "paid").length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-serif tracking-tight">Billing & Finance</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage invoices, payments, and trust account balance.
          </p>
        </div>
        {role === 'admin' || role === 'lawyer' ? (
          <CreateInvoiceDialog cases={cases} />
        ) : (
          <Button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white transition-colors" asChild>
            <a href="mailto:billing@lexos.legal?subject=Payment%20Inquiry">
              <CreditCard className="h-4 w-4" /> Make Payment Inquiry
            </a>
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className={`border-border/60 shadow-sm ${outstanding > 0 ? 'border-rose-500/20 bg-rose-500/5' : ''}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Outstanding</CardTitle>
            <div className="w-9 h-9 rounded-full bg-rose-500/10 flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-rose-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold tracking-tight ${outstanding > 0 ? 'text-rose-500' : ''}`}>{formatCurrency(outstanding)}</div>
            <p className="text-xs text-muted-foreground mt-1.5">
              {overdueCount > 0
                ? <span className="text-rose-500 font-medium">{overdueCount} overdue invoice{overdueCount > 1 ? 's' : ''}</span>
                : <span className="text-emerald-500 font-medium">✓ No overdue invoices</span>
              }
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Trust Account</CardTitle>
            <div className="w-9 h-9 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Landmark className="h-4 w-4 text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{formatCurrency(trustBalance)}</div>
            <p className="text-xs text-muted-foreground mt-1.5">Retainer applied from trust account</p>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Lifetime Paid</CardTitle>
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{formatCurrency(totalPaid)}</div>
            <p className="text-xs text-muted-foreground mt-1.5">{paidCount} invoice{paidCount !== 1 ? 's' : ''} settled</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Ledger */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3 border-b border-border bg-secondary/5">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                <Receipt className="h-4 w-4" /> Invoice Ledger
              </CardTitle>
              <CardDescription className="text-xs mt-0.5">Chronological record of all generated invoices.</CardDescription>
            </div>
            <Badge variant="outline" className="text-[10px] font-mono">{invoices.length} total</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {invoices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-muted-foreground/40" />
              </div>
              <h3 className="font-semibold font-serif text-lg mb-1">No Invoices Yet</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Invoices will appear here once your legal team generates them for your matter.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border/50">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-2 px-5 py-2.5 bg-secondary/10 text-[10px] font-bold uppercase tracking-widest text-muted-foreground items-center">
                <div className="col-span-3">Invoice #</div>
                <div className="col-span-4">Matter / Client</div>
                <div className="col-span-2">Amount</div>
                <div className="col-span-1">Due</div>
                <div className="col-span-1 text-center">Status</div>
                <div className="col-span-1 text-right">View</div>
              </div>

              {/* Invoice Rows */}
              {invoices.map((inv: Invoice) => (
                <div
                  key={inv.id}
                  className="grid grid-cols-12 gap-2 px-5 py-4 items-center hover:bg-secondary/10 transition-colors group"
                >
                  {/* Invoice Number */}
                  <div className="col-span-3">
                    <span className="text-xs font-mono font-bold text-muted-foreground group-hover:text-foreground transition-colors">{inv.invoice_number}</span>
                  </div>

                  {/* Matter */}
                  <div className="col-span-4 min-w-0">
                    <p className="text-sm font-semibold truncate">{inv.matter_reference ?? inv.client_name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{inv.client_name}</p>
                  </div>

                  {/* Amount */}
                  <div className="col-span-2">
                    <span className="text-sm font-bold tabular-nums">{formatCurrency(Number(inv.total_amount))}</span>
                    {Number(inv.trust_applied) > 0 && (
                      <p className="text-[10px] text-emerald-500">-{formatCurrency(Number(inv.trust_applied))} trust</p>
                    )}
                  </div>

                  {/* Due Date */}
                  <div className="col-span-1">
                    <span className={`text-[10px] font-medium whitespace-nowrap ${inv.status === 'overdue' ? 'text-rose-500' : 'text-muted-foreground'}`}>
                      {formatDate(inv.due_date)}
                    </span>
                  </div>

                  {/* Status */}
                  <div className="col-span-1 text-center">
                    <Badge variant="outline" className={`text-[9px] capitalize px-2 ${STATUS_STYLES[inv.status]}`}>
                      {inv.status}
                    </Badge>
                  </div>

                  {/* View / Download */}
                  <div className="col-span-1 flex justify-end">
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all" asChild title="View Invoice PDF">
                      <Link href={`/portal/billing/${inv.id}/print`} target="_blank">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
