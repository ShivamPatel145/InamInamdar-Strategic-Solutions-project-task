import { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Book a Consultation | LexOS++",
  description: "Schedule a confidential consultation with a LexOS++ attorney to discuss your legal matter.",
};

export default function ConsultationBooking() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHero
        eyebrow="Schedule a Meeting"
        title="Book a Consultation"
        subtitle="Choose a time that works for you. Our attorneys are available for in-person, phone, or secure video conferencing."
        breadcrumbs={[{ label: "Booking" }]}
      />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-secondary/10 border border-border/50 rounded-2xl p-8 md:p-12 text-center">
          <Calendar className="h-12 w-12 text-primary mx-auto mb-6 opacity-80" />
          <h2 className="font-serif text-3xl font-bold mb-4">Direct Scheduling Integration</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            (In a production environment, this page embeds Calendly, Acuity, or a custom Supabase-backed calendar component locking directly into your lawyers' Microsoft 365 or Google Workspaces.)
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-12 px-8" asChild>
              <Link href="/free-case-evaluation">
                Return to Free Evaluation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8" asChild>
              <Link href="/contact">View Office Locations</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
