import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, ChevronRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-primary py-16 sm:py-20" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 
            id="cta-heading" 
            className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl"
          >
            Ready to Discuss Your Case?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 leading-relaxed">
            Schedule a free, confidential consultation with our experienced legal team. 
            We&apos;re available 24/7 to help you understand your options.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              size="lg" 
              variant="secondary"
              asChild 
              className="min-h-[48px] w-full sm:w-auto"
            >
              <Link href="/consultation" className="flex items-center gap-2">
                Book Free Consultation
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              asChild 
              className="min-h-[48px] w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="tel:+1-800-555-0199" className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call 1-800-555-0199
              </a>
            </Button>
          </div>

          <p className="mt-6 text-sm text-primary-foreground/70">
            No obligation. No hidden fees. Your consultation is 100% confidential.
          </p>
        </div>
      </div>
    </section>
  )
}
