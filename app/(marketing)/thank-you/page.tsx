"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/page-hero";
import { CheckCircle2, FileText, UploadCloud, Gavel } from "lucide-react";

export default function ThankYouPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1 flex flex-col items-center justify-center py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-8">
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </div>
          
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
            Evaluation Received
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Thank you for reaching out to LexOS++. Our intake team and AI systems are currently reviewing your submitted details securely. If your case meets our exact criteria, a partner will reach out within 24 hours.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 text-left border-y border-border/50 py-10 mb-10">
            <div>
              <FileText className="h-6 w-6 text-muted-foreground mb-3" />
              <h4 className="font-medium text-foreground mb-1">1. Review</h4>
              <p className="text-sm text-muted-foreground">Your facts are analyzed by our lead scoring team.</p>
            </div>
            <div>
              <UploadCloud className="h-6 w-6 text-muted-foreground mb-3" />
              <h4 className="font-medium text-foreground mb-1">2. Portal Setup</h4>
              <p className="text-sm text-muted-foreground">If accepted, you'll receive a secure client portal link.</p>
            </div>
            <div>
              <Gavel className="h-6 w-6 text-muted-foreground mb-3" />
              <h4 className="font-medium text-foreground mb-1">3. Strategy</h4>
              <p className="text-sm text-muted-foreground">We formulate an initial legal strategy before we call.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="px-8 h-12">
              <Link href="/blog">Read Our Legal Insights</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8 h-12">
              <Link href="/">Return Home</Link>
            </Button>
          </div>
          
        </div>
      </main>
    </div>
  );
}
