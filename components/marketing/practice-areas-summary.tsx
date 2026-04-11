import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  ChevronRight, 
  UserRound, 
  Heart, 
  Scale, 
  Briefcase, 
  FileText, 
  Globe 
} from "lucide-react"

const practiceAreas = [
  {
    title: "Personal Injury",
    description: "Comprehensive representation for accident victims. We fight for maximum compensation for your injuries.",
    icon: UserRound,
    href: "/practice-areas#personal-injury",
    stats: "$500M+ recovered",
  },
  {
    title: "Family Law",
    description: "Compassionate guidance through divorce, custody, and family matters with your best interests at heart.",
    icon: Heart,
    href: "/practice-areas#family-law",
    stats: "2,000+ families helped",
  },
  {
    title: "Criminal Defense",
    description: "Aggressive defense protecting your rights and freedom. Available 24/7 for emergencies.",
    icon: Scale,
    href: "/practice-areas#criminal-defense",
    stats: "95% case dismissal rate",
  },
  {
    title: "Business Law",
    description: "Strategic legal counsel for corporations, startups, and entrepreneurs at every stage.",
    icon: Briefcase,
    href: "/practice-areas#business-law",
    stats: "500+ businesses served",
  },
  {
    title: "Estate Planning",
    description: "Protect your legacy with comprehensive wills, trusts, and asset protection strategies.",
    icon: FileText,
    href: "/practice-areas#estate-planning",
    stats: "$2B+ in assets protected",
  },
  {
    title: "Immigration",
    description: "Expert guidance through visa applications, citizenship, and immigration matters.",
    icon: Globe,
    href: "/practice-areas#immigration",
    stats: "98% visa approval rate",
  },
]

export function PracticeAreasSummary() {
  return (
    <section className="bg-background py-16 sm:py-24" aria-labelledby="practice-areas-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 
            id="practice-areas-heading" 
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Practice Areas
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Comprehensive legal services tailored to your unique needs. 
            Our experienced attorneys are ready to fight for you.
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area) => (
            <Card 
              key={area.title}
              className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/50"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <area.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                    {area.stats}
                  </span>
                </div>
                <CardTitle className="mt-4 text-xl text-card-foreground">{area.title}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {area.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link 
                  href={area.href}
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Learn more
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" asChild className="min-h-[48px]">
            <Link href="/practice-areas" className="flex items-center gap-2">
              View All Practice Areas
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
