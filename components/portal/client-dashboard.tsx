import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageSquare, CalendarClock, Download, FileText, CheckCircle2, User, PlusCircle, Scale, Phone, Building2, UploadCloud, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Case, Document, Invoice } from "@/lib/data";
import Link from "next/link";

export function ClientDashboard({ stats }: { stats: { activeCase: Case | null, documents: Document[], invoices: Invoice[] } }) {
  if (!stats.activeCase) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        
        {/* Welcome Hero */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <Scale className="w-48 h-48 text-primary" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Welcome to Your Client Portal</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              You currently have no active matters in progress. Your secure portal is ready whenever you need us. You can start a new intake process, schedule a consultation, or securely upload documents for our review.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="gap-2">
                <Link href="/portal/intake">
                  <PlusCircle className="w-5 h-5" />
                  Submit New Legal Inquiry
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link href="/portal/calendar">
                  <CalendarClock className="w-5 h-5" />
                  Schedule Consultation
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-xl font-bold font-serif px-1">Quick Actions</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/portal/messages" className="block outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
                <Card className="h-full hover:border-primary/50 transition-colors shadow-sm cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <MessageSquare className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1 text-lg group-hover:text-primary transition-colors flex justify-between items-center">
                      Secure Messaging <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-4 transition-all" />
                    </h4>
                    <p className="text-sm text-muted-foreground">Contact our intake team securely. All communications are confidential.</p>
                  </CardContent>
                </Card>
              </Link>
              
              <Link href="/portal/documents" className="block outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
                <Card className="h-full hover:border-primary/50 transition-colors shadow-sm cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <UploadCloud className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1 text-lg group-hover:text-primary transition-colors flex justify-between items-center">
                      Document Vault <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-4 transition-all" />
                    </h4>
                    <p className="text-sm text-muted-foreground">Upload and manage sensitive files. End-to-end encrypted storage.</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/portal/billing" className="block outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
                <Card className="h-full hover:border-primary/50 transition-colors shadow-sm cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1 text-lg group-hover:text-primary transition-colors flex justify-between items-center">
                      Review Invoices <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-4 transition-all" />
                    </h4>
                    <p className="text-sm text-muted-foreground">Access your billing history, statements, and payment receipts securely.</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/portal/settings" className="block outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
                <Card className="h-full hover:border-primary/50 transition-colors shadow-sm cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1 text-lg group-hover:text-primary transition-colors flex justify-between items-center">
                      Profile Settings <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-4 transition-all" />
                    </h4>
                    <p className="text-sm text-muted-foreground">Update your contact details, security preferences, and account settings.</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>

          {/* Firm Contact */}
          <div className="space-y-6">
             <h3 className="text-xl font-bold font-serif px-1">Your Legal Team</h3>
             <Card className="overflow-hidden">
                <div className="h-24 bg-secondary/50 flex items-center justify-center">
                   <Building2 className="w-10 h-10 text-muted-foreground opacity-20" />
                </div>
                <CardContent className="p-6 -mt-10 relative z-10">
                   <div className="w-16 h-16 bg-background rounded-full border-4 border-background flex items-center justify-center shadow-sm mb-4">
                      <Scale className="w-8 h-8 text-primary" />
                   </div>
                   <h4 className="font-serif text-xl font-bold mb-1">LexOS++ Intake Services</h4>
                   <p className="text-sm text-muted-foreground mb-4">Initial Assessment Team</p>
                   
                   <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm text-foreground bg-secondary/20 p-3 rounded-lg border border-border/50">
                        <Phone className="w-4 h-4 text-primary shrink-0" />
                        (800) LEXOS-LAW
                      </div>
                      <div className="flex items-center gap-3 text-sm text-foreground bg-secondary/20 p-3 rounded-lg border border-border/50">
                        <MessageSquare className="w-4 h-4 text-primary shrink-0" />
                        <span className="truncate">intake@lexosplus.com</span>
                      </div>
                   </div>
                </CardContent>
             </Card>
          </div>
        </div>

      </div>
    );
  }

  // Active Matter state
  const s = stats.activeCase.status;
  const intakeStatus = s === 'intake' ? 'active' : 'done';
  const discoveryStatus = s === 'intake' ? 'upcoming' : s === 'discovery' ? 'active' : 'done';
  const litigationStatus = (s === 'intake' || s === 'discovery') ? 'upcoming' : s === 'litigation' ? 'active' : 'done';
  const resolutionStatus = (s === 'settlement' || s === 'closed') ? (s === 'closed' ? 'done' : 'active') : 'upcoming';

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-7xl mx-auto">
      
      {/* 1. Header Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 flex justify-between items-center shadow-sm relative overflow-hidden">
        <div className="absolute right-[-5%] top-[-20%] opacity-10 pointer-events-none transform rotate-12">
          <Scale className="w-80 h-80 text-primary" />
        </div>
        
        <div className="relative z-10 w-full">
          <div className="flex items-center gap-3 mb-3">
             <Badge variant="outline" className="text-xs font-mono bg-background/50 border-primary/20 text-primary drop-shadow-sm">
               {stats.activeCase.case_number}
             </Badge>
             <Badge className="capitalize text-[10px] tracking-wider font-semibold rounded-sm bg-primary/10 text-primary hover:bg-primary/20 border-transparent drop-shadow-sm">
               STATUS: {stats.activeCase.status}
             </Badge>
          </div>
          <h1 className="text-3xl font-serif text-foreground font-bold tracking-tight">
            {stats.activeCase.title}
          </h1>
        </div>
      </div>

      {/* 2. Quick Actions Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link href="/portal/messages" className="block group outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
          <Card className="h-full border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all shadow-sm cursor-pointer">
            <CardContent className="p-4 flex items-center justify-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">Send Message</h4>
            </CardContent>
          </Card>
        </Link>
        <Link href="/portal/documents" className="block group outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
          <Card className="h-full border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all shadow-sm cursor-pointer">
            <CardContent className="p-4 flex items-center justify-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">Upload File</h4>
            </CardContent>
          </Card>
        </Link>
        <Link href="/portal/billing" className="block group outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
          <Card className="h-full border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all shadow-sm cursor-pointer">
            <CardContent className="p-4 flex items-center justify-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">Pay Invoice</h4>
            </CardContent>
          </Card>
        </Link>
        <Link href="/portal/calendar" className="block group outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
          <Card className="h-full border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all shadow-sm cursor-pointer">
            <CardContent className="p-4 flex items-center justify-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <CalendarClock className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">Calendar</h4>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* 3. Matter Progress Tracker (Horizontal) */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-8 border-b border-border/40">
          <CardTitle className="text-lg font-serif font-bold">Matter Progress</CardTitle>
        </CardHeader>
        <CardContent className="p-10 pb-14 overflow-x-auto overflow-y-visible">
           <div className="min-w-[600px] w-full max-w-4xl mx-auto flex items-center justify-between relative">
              
              {/* Connect 1-2 */}
              <div className={`absolute left-[12.5%] top-4 h-[2px] w-[25%] -translate-y-1/2 transition-colors duration-1000 ${intakeStatus === 'done' ? 'bg-primary' : 'bg-secondary'}`} />
              {/* Connect 2-3 */}
              <div className={`absolute left-[37.5%] top-4 h-[2px] w-[25%] -translate-y-1/2 transition-colors duration-1000 ${discoveryStatus === 'done' ? 'bg-primary' : 'bg-secondary'}`} />
              {/* Connect 3-4 */}
              <div className={`absolute left-[62.5%] top-4 h-[2px] w-[25%] -translate-y-1/2 transition-colors duration-1000 ${litigationStatus === 'done' ? 'bg-primary' : 'bg-secondary'}`} />

              {/* Step 1 */}
              <div className="flex flex-col items-center relative z-10 w-1/4">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ring-4 ring-background transition-all duration-500 shadow-sm ${intakeStatus === 'done' ? 'bg-primary text-primary-foreground' : intakeStatus === 'active' ? 'bg-background border-2 border-primary text-primary' : 'bg-background border-2 border-border text-muted-foreground'}`}>
                   {intakeStatus === 'done' ? <CheckCircle2 className="w-4 h-4" /> : intakeStatus === 'active' ? <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" /> : <div className="w-1.5 h-1.5 bg-border rounded-full" />}
                 </div>
                 <span className={`absolute top-12 text-[11px] font-bold uppercase tracking-wider text-center w-full ${intakeStatus === 'active' ? 'text-primary' : 'text-foreground'}`}>Intake & Eval</span>
              </div>
              
              {/* Step 2 */}
              <div className="flex flex-col items-center relative z-10 w-1/4">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ring-4 ring-background transition-all duration-500 shadow-sm ${discoveryStatus === 'done' ? 'bg-primary text-primary-foreground' : discoveryStatus === 'active' ? 'bg-background border-2 border-primary text-primary' : 'bg-background border-2 border-border text-muted-foreground'}`}>
                   {discoveryStatus === 'done' ? <CheckCircle2 className="w-4 h-4" /> : discoveryStatus === 'active' ? <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" /> : <div className="w-1.5 h-1.5 bg-border rounded-full" />}
                 </div>
                 <span className={`absolute top-12 text-[11px] font-bold uppercase tracking-wider text-center w-full ${discoveryStatus === 'active' ? 'text-primary' : discoveryStatus === 'upcoming' ? 'text-muted-foreground' : 'text-foreground'}`}>Discovery</span>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center relative z-10 w-1/4">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ring-4 ring-background transition-all duration-500 shadow-sm ${litigationStatus === 'done' ? 'bg-primary text-primary-foreground' : litigationStatus === 'active' ? 'bg-background border-2 border-primary text-primary' : 'bg-background border-2 border-border text-muted-foreground'}`}>
                   {litigationStatus === 'done' ? <CheckCircle2 className="w-4 h-4" /> : litigationStatus === 'active' ? <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" /> : <div className="w-1.5 h-1.5 bg-border rounded-full" />}
                 </div>
                 <span className={`absolute top-12 text-[11px] font-bold uppercase tracking-wider text-center w-full ${litigationStatus === 'active' ? 'text-primary' : litigationStatus === 'upcoming' ? 'text-muted-foreground' : 'text-foreground'}`}>Litigation</span>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center relative z-10 w-1/4">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ring-4 ring-background transition-all duration-500 shadow-sm ${resolutionStatus === 'done' ? 'bg-primary text-primary-foreground' : resolutionStatus === 'active' ? 'bg-background border-2 border-primary text-primary' : 'bg-background border-2 border-border text-muted-foreground'}`}>
                   {resolutionStatus === 'done' ? <CheckCircle2 className="w-4 h-4" /> : resolutionStatus === 'active' ? <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" /> : <div className="w-1.5 h-1.5 bg-border rounded-full" />}
                 </div>
                 <span className={`absolute top-12 text-[11px] font-bold uppercase tracking-wider text-center w-full ${resolutionStatus === 'active' ? 'text-primary' : resolutionStatus === 'upcoming' ? 'text-muted-foreground' : 'text-foreground'}`}>Resolution</span>
              </div>

           </div>
        </CardContent>
      </Card>

      {/* 4. Symmetrical Information Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Next Appearance */}
        <Card className="shadow-sm border-border/60 flex flex-col h-full">
          <CardHeader className="pb-3 border-b border-border/40">
            <CardTitle className="text-sm font-semibold tracking-widest uppercase text-muted-foreground flex items-center gap-2">
              <CalendarClock className="w-4 h-4" /> Next Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 flex-1 flex items-center gap-5">
              <div className="w-16 h-16 flex flex-col items-center justify-center bg-primary/5 text-primary rounded-xl border border-primary/10 shrink-0 shadow-sm">
                <span className="text-[11px] font-bold uppercase leading-none mb-1">Oct</span>
                <span className="text-2xl font-serif font-bold leading-none">14</span>
              </div>
              <div>
                <h4 className="font-semibold text-base mb-1">Deposition Prep Session</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Virtual meeting link will be sent 24 hours prior via secure message.</p>
              </div>
          </CardContent>
        </Card>

        {/* Account Balance */}
        <Card className="shadow-sm border-border/60 flex flex-col h-full">
          <CardHeader className="pb-3 border-b border-border/40">
            <CardTitle className="text-sm font-semibold tracking-widest uppercase text-muted-foreground flex items-center gap-2">
              <Download className="w-4 h-4" /> Account Balance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-1 flex flex-col justify-center">
            {!stats.invoices || stats.invoices.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-sm text-foreground font-medium">No outstanding balances.</p>
              </div>
            ) : (
                <div className="flex flex-col h-full">
                  {stats.invoices.slice(0, 1).map(inv => (
                    <div key={inv.id} className="p-6 flex justify-between items-center bg-secondary/5 flex-1 w-full">
                      <div>
                        <span className="block text-xs font-mono font-bold tracking-widest text-muted-foreground mb-1.5">{inv.invoice_number}</span>
                        <span className="block text-sm font-medium">{inv.due_date ? `Due ${inv.due_date}` : 'Due on receipt'}</span>
                      </div>
                      <div className="text-right">
                         <span className="block text-3xl font-serif font-bold text-foreground mb-2">${Number(inv.total_amount).toLocaleString()}</span>
                         <Badge variant="outline" className={`text-[10px] uppercase px-2 py-0.5 rounded-sm shadow-none ${inv.status==='paid'?'text-emerald-600 border-emerald-600/30 bg-emerald-500/10':inv.status==='overdue'?'text-rose-600 border-rose-600/30 bg-rose-500/10':'text-blue-600 border-blue-600/30 bg-blue-500/10'}`}>{inv.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
            )}
          </CardContent>
        </Card>

        {/* Assigned Counsel */}
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-3 border-b border-border/40">
             <CardTitle className="text-sm font-semibold tracking-widest uppercase text-muted-foreground flex items-center gap-2">
               <User className="w-4 h-4" /> Assigned Counsel
             </CardTitle>
          </CardHeader>
          <CardContent className="p-6 flex items-center gap-5">
            <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center border border-border/80 shadow-sm shrink-0">
              <User className="h-7 w-7 text-muted-foreground" />
            </div>
            <div className="flex-1">
               <div className="flex justify-between items-start">
                 <div>
                   <h4 className="font-serif font-bold text-lg text-foreground mb-1">Sarah Partner</h4>
                   <p className="text-xs text-primary bg-primary/10 py-1 px-2 rounded-full inline-block font-semibold mb-3">Lead Attorney</p>
                 </div>
               </div>
               <div className="flex gap-2 w-full mt-2">
                 <Button variant="outline" className="flex-1 text-xs h-8 gap-2 px-0">
                   <Phone className="w-3.5 h-3.5" /> Call
                 </Button>
                 <Button asChild variant="secondary" className="flex-1 text-xs h-8 gap-2 px-0">
                   <Link href="/portal/messages"><MessageSquare className="w-3.5 h-3.5" /> Message</Link>
                 </Button>
               </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Documents */}
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-3 border-b border-border/40">
             <CardTitle className="text-sm font-semibold tracking-widest uppercase text-muted-foreground flex items-center justify-between">
               <div className="flex items-center gap-2"><FileText className="w-4 h-4" /> Recent Documents</div>
               <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2" asChild>
                 <Link href="/portal/documents"><ChevronRight className="w-4 h-4" /></Link>
               </Button>
             </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
             <div className="flex flex-col">
               {stats.documents.length === 0 ? (
                 <div className="p-6 text-center text-sm text-muted-foreground italic">No recent documents.</div>
               ) : (
                 stats.documents.slice(0, 3).map((doc, idx) => (
                   <Link href="/portal/documents" key={doc.id} className={`flex items-center justify-between p-4 hover:bg-secondary/20 transition-colors group ${idx !== 0 ? 'border-t border-border/40' : ''}`}>
                     <div className="flex items-center gap-3 overflow-hidden">
                       <FileText className="h-4 w-4 text-muted-foreground" />
                       <span className="text-sm font-medium truncate max-w-[200px] group-hover:text-primary transition-colors">{doc.name}</span>
                     </div>
                     <Download className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" />
                   </Link>
                 ))
               )}
             </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
