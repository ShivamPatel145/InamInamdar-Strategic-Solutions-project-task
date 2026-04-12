import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, CalendarClock, Download, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Case, Document, Invoice } from "@/lib/data";

export function ClientDashboard({ stats }: { stats: { activeCase: Case | null, documents: Document[], invoices: Invoice[] } }) {
  if (!stats.activeCase) {
    return (
      <div className="bg-secondary/20 rounded-xl p-10 text-center">
        <h2 className="text-2xl font-bold mb-2">Welcome to LexOS++</h2>
        <p className="text-muted-foreground">You currently have no active matters. Please navigate to Intake to submit a new legal query.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">My Portal Status</h2>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            Your case <strong className="text-foreground">{stats.activeCase.title} ({stats.activeCase.case_number})</strong> is currently in the <strong className="underline decoration-primary capitalize">{stats.activeCase.status} Phase</strong>.
          </p>
        </div>
        <Button size="lg" className="shrink-0 flex items-center gap-2">
          <MessageSquare className="h-4 w-4" /> Message Legal Team
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-primary" /> Next Important Date
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="bg-secondary/30 p-4 rounded-lg flex items-start gap-4">
               <div className="bg-background rounded-md px-3 py-2 text-center shadow-sm border border-border">
                  <span className="block text-xs uppercase text-muted-foreground font-bold">OCT</span>
                  <span className="block text-2xl font-bold font-serif text-primary">14</span>
               </div>
               <div>
                 <h4 className="font-bold text-foreground">Deposition Prep Session</h4>
                 <p className="text-sm text-muted-foreground mt-1">Virtual secure meeting link will be sent 24hrs prior.</p>
               </div>
             </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Recent Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {stats.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">No recent documents uploaded yet.</p>
              ) : (
                stats.documents.map(doc => (
                  <li key={doc.id} className="flex items-center justify-between p-3 bg-secondary/10 rounded-md border border-border/50 hover:bg-secondary/20 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-sm font-medium truncate">{doc.name}</span>
                    </div>
                    <Download className="h-4 w-4 text-muted-foreground hover:text-primary shrink-0 ml-2" />
                  </li>
                ))
              )}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5 text-emerald-500" /> Recent Billing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {!stats.invoices || stats.invoices.length === 0 ? (
                <p className="text-sm text-muted-foreground">No invoices available.</p>
              ) : (
                stats.invoices.map(inv => (
                  <li key={inv.id} className="flex items-center justify-between p-3 bg-secondary/10 rounded-md border border-border/50 hover:bg-secondary/20 transition-colors">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold font-mono">{inv.invoice_number}</span>
                      <span className="text-xs text-muted-foreground max-w-[120px] truncate">{inv.matter_reference}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-sm font-semibold">${Number(inv.total_amount).toLocaleString()}</span>
                      <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${inv.status === 'paid' ? 'bg-emerald-500/20 text-emerald-600' : inv.status === 'overdue' ? 'bg-rose-500/20 text-rose-600' : 'bg-blue-500/20 text-blue-600'}`}>{inv.status}</span>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Case Timeline visually */}
      <div>
        <h3 className="text-xl font-bold font-serif mb-4 pt-4 border-t border-border">Case Timeline</h3>
        <div className="relative border-l-2 border-border ml-3 md:ml-6 space-y-6">
          <div className="relative pl-8 pb-4">
            <div className={`absolute w-6 h-6 rounded-full -left-[13px] top-1 flex items-center justify-center ${stats.activeCase.status !== 'intake' ? 'bg-primary' : 'bg-secondary border-2 border-border'}`}>
              {stats.activeCase.status !== 'intake' ? <CheckCircle2 className="h-4 w-4 text-background" /> : null}
            </div>
            <h4 className={`font-bold text-lg ${stats.activeCase.status === 'intake' ? 'text-muted-foreground' : ''}`}>Case Intake</h4>
          </div>
          <div className="relative pl-8 pb-4">
            <div className={`absolute w-6 h-6 rounded-full -left-[13px] top-1 flex items-center justify-center ${stats.activeCase.status === 'discovery' || stats.activeCase.status === 'litigation' ? 'bg-primary' : 'bg-secondary border-2 border-border'}`}>
               {stats.activeCase.status === 'closed' || stats.activeCase.status === 'settlement' ? <CheckCircle2 className="h-4 w-4 text-background" /> : stats.activeCase.status === 'discovery' || stats.activeCase.status === 'litigation' ? <div className="w-2 h-2 bg-background rounded-full"></div> : null}
            </div>
            <h4 className={`font-bold text-lg ${stats.activeCase.status === 'intake' ? 'text-muted-foreground' : ''}`}>Discovery & Litigation</h4>
          </div>
           <div className="relative pl-8">
            <div className={`absolute w-6 h-6 rounded-full -left-[13px] top-1 flex items-center justify-center ${stats.activeCase.status === 'closed' || stats.activeCase.status === 'settlement' ? 'bg-primary' : 'bg-secondary border-2 border-border'}`}>
               {stats.activeCase.status === 'closed' || stats.activeCase.status === 'settlement' ? <CheckCircle2 className="h-4 w-4 text-background" /> : null}
            </div>
            <h4 className="font-bold text-lg text-muted-foreground">Resolution / Settlement</h4>
          </div>
        </div>
      </div>
    </div>
  );
}
