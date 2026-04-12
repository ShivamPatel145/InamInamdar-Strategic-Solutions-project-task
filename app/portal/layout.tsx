import { Header } from "@/components/marketing/header";
// Since we have a marketing header already, for now we will reuse it as a top bar inside the portal, 
// OR we can make a dedicated portal sidebar. Let's create a dedicated portal layout.
import Link from "next/link";
import { Scale, LogOut, Settings, LayoutDashboard, FolderKanban, MessageSquare, Briefcase, FileLock2, CalendarDays, ClipboardCheck, Brain, Sparkles, Activity, Database } from "lucide-react";
import { ResearchCopilot } from "@/components/ai/research-copilot";

import { redirect } from "next/navigation";
import { getUserRole } from "@/lib/rbac";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = await getUserRole();
  const activeRole = role || 'admin';
  const isFirmUser = activeRole === 'admin' || activeRole === 'lawyer' || activeRole === 'junior_lawyer';
  const isAdmin = activeRole === 'admin';

  if (!activeRole) {
    redirect("/auth/login");
  }
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Portal Sidebar */}
      <aside className="w-full md:w-64 bg-secondary/20 border-r border-border md:h-screen sticky top-0 flex flex-col p-4">
        <Link href="/" className="flex items-center gap-2.5 mb-10 px-2 mt-2">
          <Scale className="h-6 w-6 text-foreground" />
          <span className="font-serif text-xl font-bold tracking-tight">
            LexOS<span className="text-muted-foreground">++</span>
          </span>
        </Link>

        <nav className="flex-1 space-y-6">
          
          {/* Global Navigation */}
          <div className="space-y-1">
            <Link href="/portal" className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-primary/10 text-primary font-medium text-sm">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <Link href="/portal/cases" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
              <FolderKanban className="h-4 w-4" />
              Case Management
            </Link>
            <Link href="/portal/calendar" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
              <CalendarDays className="h-4 w-4" />
              {isFirmUser ? "Hearing Hub" : "Your Calendar"}
            </Link>
            <Link href="/portal/messages" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
              <MessageSquare className="h-4 w-4" />
              {isFirmUser ? "LexChat Inbox" : "Secure Messages"}
            </Link>
            <Link href="/portal/documents" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
              <FileLock2 className="h-4 w-4" />
              Document Vault
            </Link>
            <Link href="/portal/billing" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
              <Briefcase className="h-4 w-4" />
              Billing & Invoices
            </Link>
          </div>

          {/* Client Specific Links */}
          {!isFirmUser && (
            <div className="space-y-1 pt-4 border-t border-border">
               <p className="px-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Onboarding</p>
               <Link href="/portal/intake" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
                <ClipboardCheck className="h-4 w-4" />
                KYC & Intake
              </Link>
            </div>
          )}

          {/* Firm Specific Links */}
          {isFirmUser && (
             <div className="space-y-1 pt-4 border-t border-border">
               <p className="px-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Firm Operations</p>
               <Link href="/portal/crm" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
                  <Brain className="h-4 w-4" />
                  Lead Pipeline (CRM)
               </Link>
               <Link href="/portal/drafting" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
                  <Sparkles className="h-4 w-4" />
                  DocuLex Generation
               </Link>
             </div>
          )}

          {/* Admin Specific Links */}
          {isAdmin && (
             <div className="space-y-1 pt-4 border-t border-border">
               <p className="px-3 text-xs font-semibold tracking-widest uppercase text-rose-500/70 mb-2">System Admin</p>
               <Link href="/portal/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
                  <Activity className="h-4 w-4" />
                  LexAnalytics
               </Link>
               <Link href="/portal/knowledge" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-muted-foreground hover:bg-secondary/40 hover:text-foreground font-medium text-sm transition-colors">
                  <Database className="h-4 w-4" />
                  Knowledge Base
               </Link>
             </div>
          )}

        </nav>

        <div className="pt-4 border-t border-border mt-auto space-y-2">
          <Link href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:text-foreground font-medium text-sm transition-colors">
            <Settings className="h-4 w-4" /> Settings
          </Link>
          <form action="/auth/sign-out" method="POST">
             <button type="submit" className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:text-destructive font-medium text-sm transition-colors">
               <LogOut className="h-4 w-4" /> Sign Out
             </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto w-full relative">
        <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {isFirmUser && <ResearchCopilot />}
    </div>
  );
}
