import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, Mail, Linkedin } from "lucide-react"
import { attorneys } from "@/lib/data/attorneys"

export const metadata: Metadata = {
  title: "Our Attorneys | LexOS++",
  description: "Meet our team of experienced attorneys dedicated to providing exceptional legal representation. Learn about their backgrounds, practice areas, and achievements.",
}

export default function AttorneysPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageHero
        eyebrow="Our Leadership"
        title="Meet Our Attorneys"
        subtitle="Dedicated legal professionals combining decades of experience with a passionate commitment to delivering results for our clients."
        breadcrumbs={[{ label: "Attorneys" }]}
      />

      {/* Attorneys Grid */}
      <section className="py-16 sm:py-24" aria-label="Attorney profiles">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {attorneys.map((attorney) => (
              <Card 
                key={attorney.id}
                className="group overflow-hidden transition-all duration-300 hover:shadow-xl border-border/50 p-0 gap-0"
              >
                {/* Attorney Photo - Flush to Top */}
                <div className="aspect-[4/5] bg-secondary overflow-hidden relative">
                  <img
                    src={attorney.image}
                    alt={`Portrait of ${attorney.name}`}
                    className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-multiply" />
                  
                  {/* Hover Overlay Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary/90 to-transparent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                     <p className="text-primary-foreground text-xs font-bold tracking-widest uppercase mb-1">Expertise</p>
                     <div className="flex flex-wrap gap-1">
                        {attorney.practiceAreas.slice(0, 2).map(area => (
                          <span key={area} className="text-primary-foreground/90 text-[10px] font-medium">{area}</span>
                        ))}
                     </div>
                  </div>
                </div>

                <CardContent className="p-6 bg-card">
                  <div className="mb-4">
                      <h2 className="text-xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">{attorney.name}</h2>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">{attorney.title}</p>
                  </div>

                  {/* Short Bio */}
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-6 font-light">
                    {attorney.bio}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center justify-between border-t border-border/40 pt-6">
                    <Button asChild variant="link" className="h-auto p-0 text-primary font-bold tracking-tight">
                      <Link href={`/attorneys/${attorney.id}`} className="flex items-center gap-1.5 group/link">
                        View Full Profile
                        <ChevronRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                      </Link>
                    </Button>
                    <div className="flex gap-3">
                      <a 
                        href={`mailto:${attorney.email}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/50 text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
                        aria-label={`Email ${attorney.name}`}
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a 
                        href={attorney.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/50 text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
                        aria-label={`${attorney.name}'s LinkedIn profile`}
                      >
                        <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
