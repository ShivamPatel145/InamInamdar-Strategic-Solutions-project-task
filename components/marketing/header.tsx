"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Scale, ChevronRight } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const practiceAreas = [
  {
    title: "Personal Injury",
    href: "/practice-areas#personal-injury",
    description: "Comprehensive representation for accident victims",
  },
  {
    title: "Family Law",
    href: "/practice-areas#family-law",
    description: "Divorce, custody, and family matters",
  },
  {
    title: "Criminal Defense",
    href: "/practice-areas#criminal-defense",
    description: "Aggressive defense for your rights",
  },
  {
    title: "Business Law",
    href: "/practice-areas#business-law",
    description: "Corporate and commercial legal services",
  },
  {
    title: "Estate Planning",
    href: "/practice-areas#estate-planning",
    description: "Wills, trusts, and asset protection",
  },
  {
    title: "Immigration",
    href: "/practice-areas#immigration",
    description: "Visa, citizenship, and immigration matters",
  },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="LexOS++ Home"
        >
          <Scale className="h-8 w-8 text-primary" aria-hidden="true" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            LexOS<span className="text-primary">++</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent">
                Practice Areas
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[500px] gap-3 p-4 md:grid-cols-2">
                  {practiceAreas.map((area) => (
                    <li key={area.title}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={area.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none text-foreground">
                            {area.title}
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {area.description}
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none",
                )}
              >
                <Link href="/attorneys">Our Attorneys</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none",
                )}
              >
                <Link href="/about">About</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none",
                )}
              >
                <Link href="/contact">Contact</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button variant="ghost" asChild className="min-h-[44px]">
            <Link href="/portal">Client Portal</Link>
          </Button>
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90 min-h-[44px]"
          >
            <Link href="/consultation" className="flex items-center gap-2">
              Book Consultation
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-6 w-6" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav
              className="flex flex-col gap-4 pt-8"
              aria-label="Mobile navigation"
            >
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Practice Areas
                </h3>
                {practiceAreas.map((area) => (
                  <Link
                    key={area.title}
                    href={area.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-foreground hover:text-primary transition-colors"
                  >
                    {area.title}
                  </Link>
                ))}
              </div>
              <hr className="border-border" />
              <Link
                href="/attorneys"
                onClick={() => setIsOpen(false)}
                className="py-2 text-foreground hover:text-primary transition-colors"
              >
                Our Attorneys
              </Link>
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="py-2 text-foreground hover:text-primary transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="py-2 text-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
              <hr className="border-border" />
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Theme</span>
                <ThemeToggle />
              </div>
              <hr className="border-border" />
              <div className="flex flex-col gap-3 pt-4">
                <Button
                  variant="outline"
                  asChild
                  className="w-full min-h-[44px]"
                >
                  <Link href="/portal" onClick={() => setIsOpen(false)}>
                    Client Portal
                  </Link>
                </Button>
                <Button
                  asChild
                  className="w-full bg-primary text-primary-foreground min-h-[44px]"
                >
                  <Link href="/consultation" onClick={() => setIsOpen(false)}>
                    Book Consultation
                  </Link>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
