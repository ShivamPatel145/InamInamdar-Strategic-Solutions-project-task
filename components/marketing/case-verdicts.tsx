import { Card, CardContent } from "@/components/ui/card"
import { Scale, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const verdicts = [
  {
    amount: "$45 Million",
    title: "Class Action Settlement",
    category: "Commercial Litigation",
    description: "Secured record-breaking settlement against multinational tech conglomerate for anti-competitive business practices."
  },
  {
    amount: "$12.5 Million",
    title: "Jury Verdict",
    category: "Personal Injury",
    description: "Landmark verdict for a multi-vehicle collision resulting in catastrophic injuries due to corporate negligence."
  },
  {
    amount: "Complete Acquittal",
    title: "Federal Trial",
    category: "White Collar Defense",
    description: "Successfully defended financial executive against 14 counts of federal securities fraud."
  }
]

export function CaseVerdicts() {
  return (
    <section className="py-24 bg-background border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Proven Results in the Courtroom
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We have recovered over $500 million for our clients. While past results do not guarantee future outcomes, our record demonstrates our capacity to handle the most complex matters.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/practice-areas">
              View All Practice Areas <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {verdicts.map((verdict, i) => (
            <Card key={i} className="bg-secondary/20 border-border/60 hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
                  {verdict.category}
                </p>
                <h3 className="font-serif text-4xl font-bold text-foreground mb-4">
                  {verdict.amount}
                </h3>
                <p className="text-lg font-medium text-foreground mb-2">
                  {verdict.title}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {verdict.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
