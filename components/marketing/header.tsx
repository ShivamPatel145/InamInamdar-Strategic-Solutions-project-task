"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Scale, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navLinks = [
  { title: "Practice Areas", href: "/#practice-areas" },
  { title: "Our Attorneys", href: "/#attorneys" },
  { title: "Insights", href: "/#insights" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-border/60 bg-background/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="LexOS++ Home">
          <Scale className="h-6 w-6 text-foreground" aria-hidden="true" />
          <span className="font-serif text-xl font-bold tracking-tight text-foreground">LexOS++</span>
        </Link>

        {/* Desktop Center Nav */}
        <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link.title}
            </Link>
          ))}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild className="text-sm font-medium text-muted-foreground hover:text-foreground">
            <Link href="/portal">Sign In</Link>
          </Button>
          <Button size="sm" asChild className="text-sm font-medium px-5">
            <Link href="/auth/sign-up">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Right */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm bg-background border-l border-border p-0">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <Scale className="h-5 w-5 text-foreground" />
                    <span className="font-serif text-lg font-bold">LexOS++</span>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Mobile Links */}
                <nav className="flex flex-col px-6 py-8 gap-1 flex-1" aria-label="Mobile navigation">
                  {[...navLinks, { title: "Client Portal", href: "/portal" }].map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center py-3 text-base font-medium text-foreground hover:text-primary border-b border-border/40 last:border-0 transition-colors"
                    >
                      {link.title}
                    </Link>
                  ))}
                </nav>

                {/* Mobile CTA */}
                <div className="px-6 py-6 border-t border-border space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">Appearance</span>
                    <ThemeToggle />
                  </div>
                  <Button variant="outline" asChild className="w-full">
                    <Link href="/portal" onClick={() => setIsOpen(false)}>Sign In</Link>
                  </Button>
                  <Button asChild className="w-full">
                    <Link href="/auth/sign-up" onClick={() => setIsOpen(false)}>Get Started</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
