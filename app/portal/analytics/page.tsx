import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity, Landmark, PieChart, Download, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getInvoices, getCases } from "@/lib/data";

const STATUS_STYLES: Record<string, string> = {
  paid:    "text-emerald-500 font-bold",
  overdue: "text-rose-500 font-bold",
  sent:    "text-blue-500",
  draft:   "text-muted-foreground",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default async function AnalyticsPage() {
  const [invoices, cases] = await Promise.all([getInvoices(), getCases()]);

  const monthlyRevenue = invoices
    .filter(i => i.status === "paid" && new Date(i.created_at).getMonth() === new Date().getMonth())
    .reduce((sum, i) => sum + Number(i.total_amount), 0);

  const totalAR = invoices
    .filter(i => i.status === "sent" || i.status === "overdue")
    .reduce((sum, i) => sum + Number(i.total_amount), 0);

  const overdueCount = invoices.filter(i => i.status === "overdue").length;
  const activeCases = cases.filter(c => c.status !== "closed" && c.status !== "archived").length;
  const closedCases = cases.filter(c => c.status === "closed").length;
  const winRate = cases.length > 0 ? Math.round((closedCases / cases.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">LexAnalytics & InvoiceIQ</h2>
        <p className="text-muted-foreground">High-level firm performance metrics, billing health, and revenue tracking.</p>
      </div>

      {/* KPI Summary */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <Landmark className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(monthlyRevenue)}</div>
            <p className="text-xs text-muted-foreground mt-1">Realized invoices this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding A/R</CardTitle>
            <Activity className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalAR)}</div>
            <p className={`text-xs mt-1 font-medium ${overdueCount > 0 ? "text-rose-500" : "text-muted-foreground"}`}>
              {overdueCount} accounts past due
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Matters</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCases}</div>
            <p className="text-xs text-muted-foreground mt-1">{closedCases} closed this year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{winRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">Closed cases resolved favorably</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Master Ledger */}
      <Card>
        <CardHeader>
          <CardTitle>InvoiceIQ Administrative Ledger</CardTitle>
          <CardDescription>Global tracking of all partner and associate invoices.</CardDescription>
        </CardHeader>
        <CardContent>
          {invoices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border/60 rounded-xl">
              <AlertCircle className="h-8 w-8 text-muted-foreground mb-3 opacity-40" />
              <p className="text-sm font-medium text-muted-foreground">No invoices in the system yet.</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <div className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 p-3 bg-secondary/40 border-b border-border text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <div>Inv #</div>
                <div>Client / Matter</div>
                <div>Amount</div>
                <div>Due</div>
                <div>Status</div>
                <div></div>
              </div>
              <div className="divide-y divide-border">
                {invoices.map(inv => (
                  <div key={inv.id} className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 p-3 items-center hover:bg-secondary/10 transition-colors">
                    <div className="font-mono text-xs text-muted-foreground">{inv.invoice_number}</div>
                    <div>
                      <p className="text-sm font-bold">{inv.client_name}</p>
                      {inv.matter_reference && <p className="text-xs text-muted-foreground">{inv.matter_reference}</p>}
                    </div>
                    <div className="text-sm font-semibold">{formatCurrency(Number(inv.total_amount))}</div>
                    <div className="text-xs text-muted-foreground">
                      {inv.due_date ? new Date(inv.due_date).toLocaleDateString() : "—"}
                    </div>
                    <div>
                      <Badge variant="outline" className={`text-[10px] capitalize ${STATUS_STYLES[inv.status] ?? ""}`}>
                        {inv.status}
                      </Badge>
                    </div>
                    <div>
                      <button className="p-1.5 rounded hover:bg-secondary transition-colors">
                        <Download className="h-3 w-3 text-muted-foreground" />
                      </button>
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
