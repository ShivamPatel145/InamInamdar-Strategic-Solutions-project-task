import { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Gavel, Scale, Briefcase, FileText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How the Legal Process Works | LexOS++ Guide",
  description: "A step-by-step breakdown of civil litigation and the legal process, from intake to trial.",
};

export default function ProcessSEO() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHero
        eyebrow="Legal Journey Guides"
        title="How the Legal Process Works"
        subtitle="Demystifying the civil litigation lifecycle. Understanding these phases helps reduce anxiety and prepares you for the road ahead."
        breadcrumbs={[{ label: "Guides", href: "/blog" }, { label: "The Legal Process" }]}
      />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                <Search className="h-6 w-6" />
              </div>
              <div className="w-px h-full bg-border mt-4 hidden sm:block"></div>
            </div>
            <div className="pb-8">
              <h3 className="font-serif text-2xl font-bold mb-3">1. Intake & Investigation</h3>
              <p className="text-muted-foreground leading-relaxed">
                The process begins with a formal consultation. Your attorney will gather all available facts, review medical records, police reports, and corporate documents. If the firm accepts your case, we will issue "spoliation letters" demanding that the opposing party preserve all evidence.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <div className="w-px h-full bg-border mt-4 hidden sm:block"></div>
            </div>
            <div className="pb-8">
              <h3 className="font-serif text-2xl font-bold mb-3">2. Pleadings</h3>
              <p className="text-muted-foreground leading-relaxed">
                We officially start the lawsuit by filing a "Complaint" in the appropriate court. This document outlines your allegations. The defendant is served and given a specific timeframe (usually 20-30 days) to file an "Answer."
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                <Briefcase className="h-6 w-6" />
              </div>
              <div className="w-px h-full bg-border mt-4 hidden sm:block"></div>
            </div>
            <div className="pb-8">
              <h3 className="font-serif text-2xl font-bold mb-3">3. Discovery</h3>
              <p className="text-muted-foreground leading-relaxed">
                This is the longest phase. Both sides exchange information. It involves written questions (Interrogatories), requests for documents, and Depositions (sworn out-of-court testimony). LexOS++ uses advanced AI discovery analytics to parse thousands of opposing documents instantly.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                <Scale className="h-6 w-6" />
              </div>
              <div className="w-px h-full bg-border mt-4 hidden sm:block"></div>
            </div>
            <div className="pb-8">
              <h3 className="font-serif text-2xl font-bold mb-3">4. Settlement & Mediation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Over 90% of civil cases settle before trial. Courts often require mandatory mediation, where a neutral third party helps negotiate a settlement. If a fair agreement is reached, the case resolves here.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
                <Gavel className="h-6 w-6" />
              </div>
            </div>
            <div className="pb-8">
              <h3 className="font-serif text-2xl font-bold mb-3">5. Trial</h3>
              <p className="text-muted-foreground leading-relaxed">
                If mediation fails, the case proceeds to trial. A judge or jury hears evidence, witness testimony, and expert opinions before rendering a verdict. Our trial attorneys prepare every case from Day 1 as if it represents that 10% that goes to court.
              </p>
            </div>
          </div>

        </div>

        <div className="mt-12 bg-secondary/20 p-8 rounded-xl text-center">
          <h3 className="font-serif text-2xl font-bold mb-4">Unsure where your case stands?</h3>
          <p className="text-muted-foreground mb-6">Let our AI intake system and legal team review your facts.</p>
          <Button asChild size="lg">
            <Link href="/free-case-evaluation">Start Your Free Evaluation</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
