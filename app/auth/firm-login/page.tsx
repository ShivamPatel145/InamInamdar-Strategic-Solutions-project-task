"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Scale, LockKeyhole } from "lucide-react";
import { AiDisclaimer } from "@/components/ai/ai-disclaimer";

export default function FirmLoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Auth Form Side */}
      <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12 lg:py-24 max-w-lg mx-auto w-full">
        <div className="mb-10 lg:mb-16 hidden lg:flex items-center gap-2.5">
          <Scale className="h-6 w-6 text-foreground" />
          <span className="font-serif text-xl font-bold tracking-tight">LexOS<span className="text-muted-foreground">++</span></span>
        </div>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 mb-4 px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 text-[10px] font-bold tracking-widest uppercase">
            <LockKeyhole className="h-3 w-3" /> Firm Personnel Only
          </div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground mb-2">Workspace Access</h1>
          <p className="text-sm text-muted-foreground font-light leading-relaxed">
            Enter your firm credentials to access the practice management systems.
          </p>
        </div>

        <form className="space-y-6" action="/portal">
          <div className="space-y-4">
            <div className="space-y-2 relative">
              <label htmlFor="email" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">Firm Email</label>
              <Input
                id="email"
                type="email"
                placeholder="name@lexosplus.com"
                required
                className="h-12 bg-background border-border/60 focus:border-primary transition-colors text-sm"
              />
            </div>
            <div className="space-y-2 relative">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">Password</label>
                <Link href="#" className="text-xs text-primary font-medium hover:underline underline-offset-4">Forgot?</Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••••••"
                required
                className="h-12 bg-background border-border/60 focus:border-primary transition-colors font-mono"
              />
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full h-12 text-sm font-semibold tracking-widest uppercase bg-foreground text-background hover:bg-primary transition-colors">
            Secure Sign In
          </Button>
        </form>

        <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground">Looking for the Client Portal? <Link href="/auth/login" className="text-foreground hover:underline">Log in here</Link></p>
        </div>

        <AiDisclaimer variant="minimal" className="mt-12" />
      </div>

      {/* Decorative Branding Side */}
      <div className="hidden lg:flex flex-col bg-secondary/30 border-l border-border/50 relative overflow-hidden items-center justify-center p-12">
         {/* ... Background pattern ... */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]"></div>
         
         <div className="relative z-10 max-w-md text-center">
            <Scale className="h-20 w-20 text-foreground mx-auto mb-8 opacity-20" />
            <h2 className="text-2xl font-serif font-bold text-foreground mb-4">LexOS++ Internal Core</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Proprietary practice management suite. Unauthorized access is strictly prohibited and logged under 18 U.S.C. § 1030.
            </p>
         </div>
      </div>
    </div>
  );
}
