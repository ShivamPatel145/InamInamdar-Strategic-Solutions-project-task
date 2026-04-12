"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Scale, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { title: "Practice Areas", href: "/practice-areas" },
  { title: "Our Attorneys", href: "/attorneys" },
  { title: "Insights", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={mounted ? { y: -10, opacity: 0 } : false}
      animate={mounted ? { y: 0, opacity: 1 } : false}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        mounted && isScrolled
          ? "border-b border-border/60 bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="LexOS++ Home">
          <Scale className="h-6 w-6 text-foreground" aria-hidden="true" />
          <span className="font-serif text-xl font-bold tracking-tight text-foreground">
            LexOS<span className="text-muted-foreground">++</span>
          </span>
        </Link>

        {/* Desktop Center Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.title}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-foreground bg-secondary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <Link href="/auth/login">Sign In</Link>
          </Button>
          <Button size="sm" asChild className="text-sm font-semibold px-5 min-h-[36px] bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/free-case-evaluation">Free Evaluation</Link>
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
            <SheetContent
              side="right"
              className="w-full max-w-sm bg-background border-l border-border p-0"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                  <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Scale className="h-5 w-5 text-foreground" />
                    <span className="font-serif text-lg font-bold">
                      LexOS<span className="text-muted-foreground">++</span>
                    </span>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Mobile Links */}
                <nav
                  className="flex flex-col px-4 py-6 gap-1 flex-1"
                  aria-label="Mobile navigation"
                >
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.title}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center py-3 px-3 rounded-lg text-base font-medium transition-colors",
                          isActive
                            ? "text-primary bg-primary/8 font-semibold"
                            : "text-foreground hover:text-primary hover:bg-secondary/60"
                        )}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.title}
                      </Link>
                    );
                  })}

                  <div className="mt-4 pt-4 border-t border-border">
                    <Link
                      href="/portal"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center py-3 px-3 rounded-lg text-base font-medium text-muted-foreground hover:text-primary hover:bg-secondary/60 transition-colors"
                    >
                      Client Portal →
                    </Link>
                  </div>
                </nav>

                {/* Mobile CTA */}
                <div className="px-6 py-6 border-t border-border space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">Appearance</span>
                    <ThemeToggle />
                  </div>
                  <Button variant="outline" asChild className="w-full min-h-[44px]">
                    <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                      Sign In
                    </Link>
                  </Button>
                  <Button asChild className="w-full min-h-[44px] bg-primary text-primary-foreground">
                    <Link href="/free-case-evaluation" onClick={() => setIsOpen(false)}>
                      Free Evaluation
                    </Link>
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
