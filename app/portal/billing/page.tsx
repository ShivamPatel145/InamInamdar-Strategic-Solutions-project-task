import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, Landmark, FileText, CreditCard, Download, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getInvoices, getCases } from "@/lib/data";
import type { Invoice } from "@/lib/data";
import { getUserRole } from "@/lib/rbac";
import { CreateInvoiceDialog } from "@/components/portal/create-invoice-dialog";
import Link from "next/link";

const STATUS_STYLES: Record<Invoice["status"], string> = {
  draft:     "text-muted-foreground border-border",
  sent:      "text-blue-500 border-blue-500/30 bg-blue-500/10",
  paid:      "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
  overdue:   "text-rose-500 border-rose-500/30 bg-rose-500/10",
  cancelled: "text-muted-foreground border-border line-through",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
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

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Billing & Finance</h2>
          <p className="text-muted-foreground">Manage your invoices, payments, and trust account balance.</p>
        </div>
        {role === 'admin' ? (
          <CreateInvoiceDialog cases={cases} />
        ) : (
          <Button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
            <CreditCard className="h-4 w-4" /> Make Payment
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(outstanding)}</div>
            <p className="text-xs text-rose-500 mt-1 font-medium">
              {invoices.filter(i => i.status === "overdue").length} overdue invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retainer Balance Applied</CardTitle>
            <Landmark className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(trustBalance)}</div>
            <p className="text-xs text-muted-foreground mt-1">Applied from trust account</p>
          </CardContent>
        </Card>

        <Card className="bg-secondary/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lifetime Paid</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(totalPaid)}</div>
            <p className="text-xs text-muted-foreground mt-1">{invoices.filter(i => i.status === "paid").length} invoices settled</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Ledger */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice Ledger</CardTitle>
          <CardDescription>Chronological record of all generated invoices.</CardDescription>
        </CardHeader>
        <CardContent>
          {invoices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border/60 rounded-xl">
              <AlertCircle className="h-8 w-8 text-muted-foreground mb-3 opacity-40" />
              <p className="text-sm font-medium text-muted-foreground">No invoices found.</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 p-3 bg-secondary/40 border-b border-border text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <div>Inv #</div>
                <div>Description</div>
                <div>Amount</div>
                <div>Status</div>
                <div></div>
              </div>
              <div className="divide-y divide-border">
                {invoices.map((inv: Invoice) => (
                  <div key={inv.id} className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 p-3 items-center hover:bg-secondary/10 transition-colors">
                    <div className="text-sm font-bold font-mono text-muted-foreground">{inv.invoice_number}</div>
                    <div>
                      <p className="text-sm font-medium">{inv.matter_reference ?? inv.client_name}</p>
                      {inv.due_date && (
                        <p className="text-xs text-muted-foreground">Due {new Date(inv.due_date).toLocaleDateString()}</p>
                      )}
                    </div>
                    <div className="text-sm font-semibold">{formatCurrency(Number(inv.total_amount))}</div>
                    <div>
                      <Badge variant="outline" className={`text-[10px] capitalize ${STATUS_STYLES[inv.status]}`}>
                        {inv.status}
                      </Badge>
                    </div>
                    <div>
                      <Button asChild size="icon" variant="ghost" className="h-7 w-7">
                        <Link href={`/print/invoice/${inv.id}`} target="_blank">
                           <Download className="h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
