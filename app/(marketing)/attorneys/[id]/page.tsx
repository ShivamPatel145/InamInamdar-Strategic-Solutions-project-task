import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Linkedin, Award, BookOpen, ChevronLeft } from "lucide-react"
import { attorneys } from "@/lib/data/attorneys"

export async function generateStaticParams() {
  return attorneys.map((attorney) => ({
    id: attorney.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const attorney = attorneys.find((a) => a.id === id)
  if (!attorney) return { title: "Attorney Not Found" }
  return {
    title: `${attorney.name} | ${attorney.title} | LexOS++`,
    description: attorney.bio,
  }
}

export default async function AttorneyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const attorney = attorneys.find((a) => a.id === id)

  if (!attorney) {
    notFound()
  }

  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Attorney Profile"
        title={attorney.name}
        subtitle={attorney.title}
        breadcrumbs={[
          { label: "Our Attorneys", href: "/attorneys" },
          { label: attorney.name },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link 
            href="/attorneys" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-12 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to All Attorneys
          </Link>

          <div className="grid gap-12 lg:grid-cols-3">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl bg-secondary/50 p-6 overflow-hidden">
                {/* Photo */}
                <div className="aspect-square rounded-xl overflow-hidden mb-6">
                  <img 
                    src={attorney.image} 
                    alt={attorney.name}
                    className="w-full h-full object-cover object-top filter grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                <h2 className="text-2xl font-bold text-foreground">
                  {attorney.name}
                </h2>
                <p className="text-muted-foreground">{attorney.title}</p>

                <div className="mt-6 space-y-3">
                  <a 
                    href={`mailto:${attorney.email}`}
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {attorney.email}
                  </a>
                  <a 
                    href={attorney.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn Profile
                  </a>
                </div>

                <Button asChild className="mt-8 w-full">
                  <Link href="/consultation">Schedule Consultation</Link>
                </Button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Biography */}
              <div>
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2 mb-6">
                  <BookOpen className="h-6 w-6 text-primary" aria-hidden="true" />
                  Biography
                </h3>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {attorney.bio}
                  </p>
                  <p className="text-muted-foreground leading-relaxed italic border-l-4 border-primary/20 pl-4 py-1 bg-primary/5 rounded-r-lg">
                    &quot;{attorney.personalNote}&quot;
                  </p>
                </div>
              </div>

              {/* Practice Areas */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-6">Practice Areas</h3>
                <div className="flex flex-wrap gap-3">
                  {attorney.practiceAreas.map((area) => (
                    <Badge 
                      key={area}
                      variant="secondary"
                      className="px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid gap-12 sm:grid-cols-2">
                {/* Education */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-6">Education</h3>
                  <ul className="space-y-3">
                    {attorney.education.map((edu, index) => (
                      <li key={index} className="flex gap-3 text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                        {edu}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bar Admissions */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-6">Bar Admissions</h3>
                  <div className="flex flex-wrap gap-2">
                    {attorney.barAdmissions.map((bar) => (
                      <Badge key={bar} variant="outline" className="border-primary/20">{bar}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Awards */}
              <div>
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2 mb-6">
                  <Award className="h-6 w-6 text-primary" aria-hidden="true" />
                  Awards & Recognition
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {attorney.awards.map((award, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border/50">
                      <Award className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                      <span className="text-sm font-medium text-foreground">{award}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
