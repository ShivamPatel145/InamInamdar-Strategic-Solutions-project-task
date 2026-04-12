"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <>
      <section
        className="relative bg-background pt-24 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto max-w-4xl"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-8 px-1 pb-2 border-b border-accent/60">
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-muted-foreground">
                Premier Global Litigation
              </span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-heading"
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Excellence in{" "}
              <br className="hidden sm:block" />
              <span className="italic bg-gradient-to-r from-amber-700 via-yellow-500 to-amber-400 dark:from-amber-400 dark:via-yellow-300 dark:to-amber-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_8s_linear_infinite]">
                Complex Defense.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="mt-8 text-lg sm:text-xl text-muted-foreground leading-relaxed font-light mx-auto max-w-2xl">
              We represent the world's most sophisticated clients in their most
              critical legal, regulatory, and business disputes.
            </p>

            {/* CTAs */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="h-13 w-full sm:w-auto px-10 text-sm tracking-widest uppercase font-semibold"
              >
                <Link href="/free-case-evaluation">Start Free Evaluation</Link>
              </Button>
              <Link
                href="/attorneys"
                className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors group"
              >
                View Our Partners
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee Press Bar */}
      <div className="border-y border-border/50 bg-secondary/30 py-7 overflow-hidden">
        <p className="text-center text-[10px] font-semibold tracking-[0.25em] uppercase text-muted-foreground mb-6">
          Recognized Authority For
        </p>
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            className="flex items-center gap-20 sm:gap-32 w-max opacity-50 hover:opacity-70 transition-opacity duration-500"
          >
            {/* Items duplicated 3× for seamless loop */}
            {[...Array(3)].map((_, i) => (
              <span key={i} className="flex items-center gap-20 sm:gap-32 shrink-0">
                <span className="font-serif text-xl font-bold tracking-tighter whitespace-nowrap">Wall Street Journal</span>
                <span className="font-bold text-lg tracking-widest uppercase whitespace-nowrap">Forbes</span>
                <span className="font-serif italic text-xl whitespace-nowrap">The Financial Times</span>
                <span className="font-bold text-lg tracking-tighter whitespace-nowrap">GLOBAL LAW REVIEW</span>
                <span className="font-serif text-xl font-medium whitespace-nowrap">The Economist</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}
