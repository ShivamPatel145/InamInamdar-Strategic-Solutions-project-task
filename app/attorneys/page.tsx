import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/marketing/header"
import { Footer } from "@/components/marketing/footer"
import { CTASection } from "@/components/marketing/cta-section"
import { PageHero } from "@/components/marketing/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, Mail, Linkedin, Award, BookOpen } from "lucide-react"

export const metadata: Metadata = {
  title: "Our Attorneys | LexOS++",
  description: "Meet our team of experienced attorneys dedicated to providing exceptional legal representation. Learn about their backgrounds, practice areas, and achievements.",
}

const attorneys = [
  {
    id: "sarah-chen",
    name: "Sarah Chen",
    title: "Managing Partner",
    practiceAreas: ["Personal Injury", "Medical Malpractice"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80",
    bio: "Sarah Chen is a founding partner with over 20 years of experience in personal injury litigation. She has recovered over $200 million for her clients and is recognized as a Super Lawyer in her field.",
    education: [
      "J.D., Harvard Law School, magna cum laude",
      "B.A., Yale University, Political Science",
    ],
    awards: ["Super Lawyers 2020-2024", "Best Lawyers in America", "Top 100 Trial Lawyers"],
    barAdmissions: ["New York", "New Jersey", "Connecticut"],
    personalNote: "When not in the courtroom, Sarah enjoys hiking with her family and volunteering at local legal aid clinics.",
    email: "schen@lexosplus.com",
    linkedin: "https://linkedin.com/in/sarahchen",
  },
  {
    id: "michael-rodriguez",
    name: "Michael Rodriguez",
    title: "Senior Partner",
    practiceAreas: ["Criminal Defense", "White Collar Crimes"],
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80",
    bio: "A former federal prosecutor, Michael brings unique insight to criminal defense. His aggressive yet strategic approach has resulted in a 95% case dismissal or acquittal rate.",
    education: [
      "J.D., Georgetown University Law Center",
      "B.A., University of Miami, Criminology",
    ],
    awards: ["National Trial Lawyers Top 40 Under 40", "AV Preeminent Rating", "Criminal Defense Lawyer of the Year"],
    barAdmissions: ["New York", "Florida", "Federal Courts"],
    personalNote: "Michael coaches youth basketball and is passionate about criminal justice reform.",
    email: "mrodriguez@lexosplus.com",
    linkedin: "https://linkedin.com/in/michaelrodriguez",
  },
  {
    id: "jennifer-okonkwo",
    name: "Jennifer Okonkwo",
    title: "Partner",
    practiceAreas: ["Family Law", "Mediation"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&auto=format&fit=crop&q=80",
    bio: "Jennifer is a certified family law specialist and mediator who believes in finding solutions that protect families while minimizing conflict. She has helped over 1,000 families navigate difficult transitions.",
    education: [
      "J.D., NYU School of Law",
      "B.A., Spelman College, Psychology",
      "Certified Family Law Mediator",
    ],
    awards: ["Family Law Attorney of the Year", "Rising Star 2018-2022", "Collaborative Law Excellence Award"],
    barAdmissions: ["New York", "California"],
    personalNote: "A mother of three, Jennifer understands firsthand the importance of family. She volunteers with organizations supporting domestic violence survivors.",
    email: "jokonkwo@lexosplus.com",
    linkedin: "https://linkedin.com/in/jenniferokonkwo",
  },
  {
    id: "david-kim",
    name: "David Kim",
    title: "Partner",
    practiceAreas: ["Business Law", "Mergers & Acquisitions"],
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=80",
    bio: "David advises corporations and startups on complex business transactions, from formation to exit. He has closed over $2 billion in M&A deals and represents clients across technology, healthcare, and finance sectors.",
    education: [
      "J.D./M.B.A., Stanford University",
      "B.S., MIT, Computer Science",
    ],
    awards: ["Deal Maker of the Year", "Best M&A Lawyers", "Tech Lawyer of the Year"],
    barAdmissions: ["New York", "California", "Delaware"],
    personalNote: "A former software engineer, David brings a unique technical perspective to his practice. He mentors young entrepreneurs and teaches a business law seminar at Columbia.",
    email: "dkim@lexosplus.com",
    linkedin: "https://linkedin.com/in/davidkim",
  },
  {
    id: "maria-santos",
    name: "Maria Santos",
    title: "Senior Associate",
    practiceAreas: ["Immigration", "Asylum"],
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80",
    bio: "Maria is a passionate advocate for immigrants and their families. Fluent in Spanish and Portuguese, she has helped hundreds of families achieve their American dream with a 98% visa approval rate.",
    education: [
      "J.D., Columbia Law School",
      "B.A., University of Texas at Austin, Latin American Studies",
    ],
    awards: ["Immigration Lawyer of the Year", "Pro Bono Champion", "AILA Recognition"],
    barAdmissions: ["New York", "Texas", "Immigration Courts"],
    personalNote: "The daughter of immigrants herself, Maria is deeply committed to immigration rights. She provides pro bono services to asylum seekers and volunteers with refugee organizations.",
    email: "msantos@lexosplus.com",
    linkedin: "https://linkedin.com/in/mariasantos",
  },
  {
    id: "robert-thompson",
    name: "Robert Thompson",
    title: "Of Counsel",
    practiceAreas: ["Estate Planning", "Trust Administration"],
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&auto=format&fit=crop&q=80",
    bio: "With 35 years of experience, Robert is one of the region&apos;s most respected estate planning attorneys. He has protected over $2 billion in family assets and created comprehensive plans for multi-generational wealth transfer.",
    education: [
      "LL.M., Taxation, NYU School of Law",
      "J.D., University of Pennsylvania Law School",
      "B.A., Princeton University, Economics",
    ],
    awards: ["Estate Planning Hall of Fame", "AV Preeminent 25+ Years", "Trusts & Estates Star"],
    barAdmissions: ["New York", "New Jersey", "U.S. Tax Court"],
    personalNote: "Robert enjoys sailing, playing chess with his grandchildren, and teaching estate planning seminars at local community centers.",
    email: "rthompson@lexosplus.com",
    linkedin: "https://linkedin.com/in/robertthompson",
  },
]

export default function AttorneysPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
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
                  className="group overflow-hidden transition-all duration-300 hover:shadow-lg"
                >
                  {/* Attorney Photo */}
                  <div className="aspect-[4/3] bg-secondary overflow-hidden relative">
                    <img
                      src={attorney.image}
                      alt={`Portrait of ${attorney.name}`}
                      className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-card-foreground">{attorney.name}</h2>
                        <p className="text-sm text-muted-foreground">{attorney.title}</p>
                      </div>
                    </div>

                    {/* Practice Areas */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {attorney.practiceAreas.map((area) => (
                        <Badge key={area} variant="secondary" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                    </div>

                    {/* Short Bio */}
                    <p className="mt-4 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {attorney.bio}
                    </p>

                    {/* Actions */}
                    <div className="mt-6 flex items-center justify-between">
                      <Button asChild variant="link" className="h-auto p-0 text-primary">
                        <Link href={`/attorneys/${attorney.id}`} className="flex items-center gap-1">
                          View Profile
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                      <div className="flex gap-2">
                        <a 
                          href={`mailto:${attorney.email}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                          aria-label={`Email ${attorney.name}`}
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a 
                          href={attorney.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                          aria-label={`${attorney.name}'s LinkedIn profile`}
                        >
                          <Linkedin className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Attorney Detail Template (shown inline for first attorney as example) */}
        <section className="border-t border-border py-16 sm:py-24" aria-labelledby="featured-attorney">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-3">
              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 rounded-2xl bg-secondary/50 p-6">
                  {/* Photo Placeholder */}
                  <div className="aspect-square rounded-xl bg-primary/10 flex items-center justify-center">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-primary/20 text-primary text-4xl font-bold">
                      SC
                    </div>
                  </div>

                  <h2 id="featured-attorney" className="mt-6 text-2xl font-bold text-foreground">
                    {attorneys[0].name}
                  </h2>
                  <p className="text-muted-foreground">{attorneys[0].title}</p>

                  <div className="mt-6 space-y-3">
                    <a 
                      href={`mailto:${attorneys[0].email}`}
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {attorneys[0].email}
                    </a>
                    <a 
                      href={attorneys[0].linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      LinkedIn Profile
                    </a>
                  </div>

                  <Button asChild className="mt-6 w-full">
                    <Link href="/consultation">Schedule Consultation</Link>
                  </Button>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Bio */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                    Biography
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {attorneys[0].bio}
                  </p>
                  <p className="mt-4 text-muted-foreground leading-relaxed italic">
                    {attorneys[0].personalNote}
                  </p>
                </div>

                {/* Practice Areas */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Practice Areas</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {attorneys[0].practiceAreas.map((area) => (
                      <Link 
                        key={area}
                        href={`/practice-areas#${area.toLowerCase().replace(/\s+/g, '-')}`}
                        className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {area}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Education</h3>
                  <ul className="mt-4 space-y-2">
                    {attorneys[0].education.map((edu, index) => (
                      <li key={index} className="text-muted-foreground">{edu}</li>
                    ))}
                  </ul>
                </div>

                {/* Awards */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                    Awards & Recognition
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {attorneys[0].awards.map((award, index) => (
                      <li key={index} className="flex items-center gap-2 text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {award}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bar Admissions */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Bar Admissions</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {attorneys[0].barAdmissions.map((bar) => (
                      <Badge key={bar} variant="outline">{bar}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
