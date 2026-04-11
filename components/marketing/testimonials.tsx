import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "The team at LexOS++ handled my case with exceptional professionalism. They secured a settlement that far exceeded my expectations.",
    author: "Sarah M.",
    role: "Personal Injury Client",
    rating: 5,
  },
  {
    quote: "During the most difficult time in my life, they provided compassionate guidance and fought tirelessly for my family&apos;s best interests.",
    author: "Michael R.",
    role: "Family Law Client",
    rating: 5,
  },
  {
    quote: "Their business law expertise helped us navigate complex contracts and protect our intellectual property. Invaluable partners.",
    author: "Jennifer L.",
    role: "Business Law Client",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="bg-secondary/30 py-16 sm:py-24" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 
            id="testimonials-heading" 
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Client Success Stories
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Hear from clients who trusted us with their most important legal matters.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="bg-card border-border"
            >
              <CardContent className="pt-6">
                {/* Star Rating */}
                <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star 
                      key={i} 
                      className="h-5 w-5 fill-accent text-accent" 
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-card-foreground leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold text-card-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
