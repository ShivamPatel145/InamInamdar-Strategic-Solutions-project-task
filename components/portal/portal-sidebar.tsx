"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Scale, LogOut, Settings, LayoutDashboard, FolderKanban,
  MessageSquare, Briefcase, FileLock2, CalendarDays,
  ClipboardCheck, Brain, Sparkles, Activity, Database,
  Sun, Moon,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import React from "react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

interface PortalSidebarProps {
  isFirmUser: boolean;
  isAdmin: boolean;
  userInitial: string;
  userName?: string;
}

function NavLink({ href, label, icon: Icon, exact = false }: NavItem & { exact?: boolean }) {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-sm transition-all duration-150",
        isActive
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
      )}
    >
      <Icon className="h-4 w-4 flex-shrink-0" />
      {label}
      {isActive && (
        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-foreground/60" />
      )}
    </Link>
  );
}

function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-secondary/60 hover:text-foreground font-medium text-sm transition-all duration-150 w-full"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="h-4 w-4 flex-shrink-0" /> : <Moon className="h-4 w-4 flex-shrink-0" />}
      {isDark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}

export function PortalSidebar({ isFirmUser, isAdmin, userInitial, userName }: PortalSidebarProps) {
  return (
    <aside className="w-full md:w-64 bg-card border-r border-border md:h-screen md:sticky top-0 flex flex-col">
      {/* Logo + Brand */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-border/50">
        <Scale className="h-5 w-5 text-primary" />
        <Link href="/" className="font-serif text-xl font-bold tracking-tight text-foreground">
          LexOS<span className="text-muted-foreground opacity-60">++</span>
        </Link>
      </div>

      {/* User Badge */}
      <div className="flex items-center gap-3 px-4 py-3 mx-3 mt-4 rounded-xl bg-muted/50 border border-border/50">
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-primary-foreground">{userInitial}</span>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{userName || "Client"}</p>
          <p className="text-xs text-muted-foreground capitalize">
            {isFirmUser ? (isAdmin ? "System Admin" : "Firm Staff") : "Client Portal"}
          </p>
        </div>
        <span className="ml-auto h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0" title="Online" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">

        {/* Core */}
        <div className="space-y-1">
          <p className="px-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Main</p>
          <NavLink href="/portal" label="Dashboard" icon={LayoutDashboard} exact />
          <NavLink href="/portal/cases" label="Case Management" icon={FolderKanban} />
          <NavLink href="/portal/calendar" label={isFirmUser ? "Hearing Hub" : "Your Calendar"} icon={CalendarDays} />
          <NavLink href="/portal/messages" label={isFirmUser ? "LexChat Inbox" : "Secure Messages"} icon={MessageSquare} />
          <NavLink href="/portal/documents" label="Document Vault" icon={FileLock2} />
          <NavLink href="/portal/billing" label="Billing & Invoices" icon={Briefcase} />
        </div>

        {/* Client Onboarding */}
        {!isFirmUser && (
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Onboarding</p>
            <NavLink href="/portal/intake" label="KYC & Intake" icon={ClipboardCheck} />
          </div>
        )}

        {/* Firm Operations */}
        {isFirmUser && (
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Firm Operations</p>
            <NavLink href="/portal/crm" label="Lead Pipeline (CRM)" icon={Brain} />
            <NavLink href="/portal/drafting" label="DocuLex Generation" icon={Sparkles} />
          </div>
        )}

        {/* Admin */}
        {isAdmin && (
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold tracking-widest uppercase text-rose-500/70 mb-2">System Admin</p>
            <NavLink href="/portal/analytics" label="LexAnalytics" icon={Activity} />
            <NavLink href="/portal/knowledge" label="Knowledge Base" icon={Database} />
          </div>
        )}
      </nav>

      {/* Bottom Actions */}
      <div className="px-3 py-4 border-t border-border space-y-1">
        <ThemeToggleButton />
        <NavLink href="/portal/settings" label="Settings" icon={Settings} />
        <form action="/auth/sign-out" method="POST">
          <button
            type="submit"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive font-medium text-sm transition-all duration-150 w-full"
          >
            <LogOut className="h-4 w-4 flex-shrink-0" />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
