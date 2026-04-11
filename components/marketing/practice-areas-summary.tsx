"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const practiceAreas = [
  { title: "Mergers & Acquisitions", category: "Corporate", href: "/practice-areas#m-a" },
  { title: "Commercial Litigation", category: "Disputes", href: "/practice-areas#litigation" },
  { title: "Intellectual Property", category: "Protection", href: "/practice-areas#ip" },
  { title: "White Collar Defense", category: "Criminal", href: "/practice-areas#white-collar" },
  { title: "Restructuring", category: "Financial", href: "/practice-areas#restructuring" },
  { title: "International Arbitration", category: "Global", href: "/practice-areas#arbitration" },
];

export function PracticeAreasSummary() {
  return (
    <section id="practice-areas" className="relative bg-background py-24 sm:py-32" aria-labelledby="practice-areas-heading">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-xl">
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Core Capabilities
            </h2>
            <h3 
              id="practice-areas-heading" 
              className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.1]"
            >
              Extensive expertise across critical disciplines.
            </h3>
          </div>
          <div className="lg:w-1/3 pt-2">
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
              We structure, negotiate, and litigate the most complex transactions and disputes worldwide. 
              Our multi-disciplinary teams ensure absolute tactical superiority.
            </p>
            <Link 
              href="/#practice-areas" 
              className="inline-flex items-center text-sm font-semibold tracking-widest uppercase text-foreground hover:text-primary transition-colors group"
            >
              View Full Spectrum
              <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Editorial List Layout */}
        <div className="border-t-2 border-primary">
          {practiceAreas.map((area, index) => (
            <Link 
              key={index}
              href={area.href}
              className="group flex flex-col sm:flex-row sm:items-center justify-between py-8 border-b border-border/50 hover:bg-secondary/20 transition-colors px-4 -mx-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-12">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground w-32">
                  {area.category}
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {area.title}
                </span>
              </div>
              <ArrowUpRight className="hidden sm:block h-6 w-6 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all -translate-y-2 translate-x-2 group-hover:translate-y-0 group-hover:translate-x-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
