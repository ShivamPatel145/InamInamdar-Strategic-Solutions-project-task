import { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Clock, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Timeline of a Lawsuit | LexOS++ Guide",
  description: "Understand the general timeline and major milestones of civil litigation.",
};

export default function TimelineGuide() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHero
        eyebrow="Legal Journey Guides"
        title="Timeline of a Civil Lawsuit"
        subtitle="How long will your case actually take? Understanding the structural timeline helps set realistic expectations for your legal journey."
        breadcrumbs={[{ label: "Guides", href: "/blog" }, { label: "Case Timeline" }]}
      />

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative border-l-2 border-border ml-3 md:ml-6 space-y-12">
          
          <div className="relative pl-8">
            <div className="absolute w-6 h-6 bg-primary rounded-full -left-[13px] top-1 flex items-center justify-center">
              <div className="w-2 h-2 bg-background rounded-full"></div>
            </div>
            <p className="text-sm font-bold text-primary tracking-widest uppercase mb-1">Months 1-3</p>
            <h3 className="font-serif text-2xl font-bold mb-2">Investigation & Filing</h3>
            <p className="text-muted-foreground leading-relaxed">
              We investigate facts, gather evidence, consult experts, and draft the initial Complaint to formally begin the lawsuit.
            </p>
          </div>

          <div className="relative pl-8">
            <div className="absolute w-6 h-6 bg-secondary border-2 border-border rounded-full -left-[13px] top-1"></div>
            <p className="text-sm font-bold text-muted-foreground tracking-widest uppercase mb-1">Months 3-9</p>
            <h3 className="font-serif text-2xl font-bold mb-2">Written Discovery</h3>
            <p className="text-muted-foreground leading-relaxed">
              Exchange of interrogatories and document requests between both parties.
            </p>
          </div>

          <div className="relative pl-8">
            <div className="absolute w-6 h-6 bg-secondary border-2 border-border rounded-full -left-[13px] top-1"></div>
            <p className="text-sm font-bold text-muted-foreground tracking-widest uppercase mb-1">Months 9-18</p>
            <h3 className="font-serif text-2xl font-bold mb-2">Depositions & Expert Discovery</h3>
            <p className="text-muted-foreground leading-relaxed">
              Sworn testimonies from you, the defendant, witnesses, and hired technical/medical experts.
            </p>
          </div>

          <div className="relative pl-8">
            <div className="absolute w-6 h-6 bg-secondary border-2 border-border rounded-full -left-[13px] top-1"></div>
            <p className="text-sm font-bold text-muted-foreground tracking-widest uppercase mb-1">Months 18-24</p>
            <h3 className="font-serif text-2xl font-bold mb-2">Mediation & Trial Prep</h3>
            <p className="text-muted-foreground leading-relaxed">
              Attempting mandatory settlement conferences. If unresolved, heavy preparation for the courtroom begins.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
