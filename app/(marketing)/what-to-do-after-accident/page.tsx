import { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Phone, FileText, Camera, HeartPulse, Scale } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "What to Do After an Accident | LexOS++ Legal Guide",
  description: "A comprehensive legal guide on the critical steps to take immediately following a vehicle accident to protect your physical and legal wellbeing.",
};

export default function AfterAccidentSEO() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHero
        eyebrow="Legal Journey Guides"
        title="What to Do After a Vehicle Accident"
        subtitle="The moments immediately following an accident are critical. Taking the right steps can protect your physical recovery and your legal rights."
        breadcrumbs={[{ label: "Guides", href: "/blog" }, { label: "After an Accident" }]}
      />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <article className="prose prose-slate lg:prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Being involved in a vehicle collision is traumatizing. The adrenaline and confusion can make it difficult to think clearly. However, insurance companies and opposing counsel will scrutinize your actions in these exact moments.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-12 not-prose">
            <Card className="border-border">
              <CardContent className="p-6 space-y-3">
                <HeartPulse className="h-8 w-8 text-rose-500 mb-2" />
                <h3 className="font-serif text-xl font-bold">1. Prioritize Medical Safety</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Ensure everyone's safety first. Call 911 immediately if there are any injuries. Never refuse paramedic evaluation at the scene, as shock often masks severe trauma.</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-6 space-y-3">
                <Phone className="h-8 w-8 text-blue-500 mb-2" />
                <h3 className="font-serif text-xl font-bold">2. Contact Authorities</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Always request police presence to file an official accident report. This document is a foundational piece of evidence for your legal team and insurance claim.</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-6 space-y-3">
                <Camera className="h-8 w-8 text-amber-500 mb-2" />
                <h3 className="font-serif text-xl font-bold">3. Document the Scene</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">If you are physically able, take photos of all vehicles, lack of skid marks, traffic signals, and your injuries. Collect names and numbers of any witnesses.</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-secondary/20">
              <CardContent className="p-6 space-y-3">
                <AlertTriangle className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-serif text-xl font-bold">4. Do Not Admit Fault</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Limit your conversation with the other driver. Do not apologize or say "I didn't see you." Let the investigators determine liability based on evidence.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Protecting Your Legal Claim</h2>
          <p>
            Insurance adjusters will often reach out within 24 hours of an accident. <strong>Do not provide a recorded statement or sign any documents without consulting an attorney.</strong> Insurance companies are highly skilled at utilizing early statements to minimize your compensation.
          </p>

          <div className="mt-16 bg-primary/5 border border-primary/20 rounded-xl p-8 text-center not-prose">
            <Scale className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold mb-4">Let Us Handle the Insurance Companies</h3>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Our firm operates on a contingency fee basis for personal injury claims—you pay zero out of pocket unless we win your case.
            </p>
            <Button asChild size="lg" className="h-12 px-8">
              <Link href="/free-case-evaluation">Get Your Free Case Evaluation</Link>
            </Button>
          </div>

        </article>
      </main>
    </div>
  );
}
