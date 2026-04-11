import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Shield, Award, CheckCircle } from "lucide-react";

const trustBadges = [
  { icon: Shield, text: "ABA Accredited" },
  { icon: Award, text: "Super Lawyers 2024" },
  { icon: CheckCircle, text: "A+ BBB Rating" },
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-background"
      aria-labelledby="hero-heading"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-2xl">
            {/* Announcement Badge */}
            <Badge
              variant="secondary"
              className="mb-6 rounded-full px-4 py-1.5 text-sm font-medium"
            >
              <span
                className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse"
                aria-hidden="true"
              />
              AI-Powered Legal Solutions Now Available
            </Badge>

            <h1
              id="hero-heading"
              className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              <span className="text-balance">Legal Excellence,</span>
              <br />
              <span className="text-primary">Powered by AI</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Transform your legal practice with intelligent case management,
              automated document generation, and seamless client intake. Trusted
              by over 500 law firms nationwide.
            </p>

            {/* Trust Badges */}
            <div
              className="mt-8 flex flex-wrap gap-4"
              aria-label="Trust badges and certifications"
            >
              {trustBadges.map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground"
                >
                  <badge.icon
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="min-h-[48px] bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
              >
                <Link href="/consultation" className="flex items-center gap-2">
                  Book a Free Consultation
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="min-h-[48px]"
              >
                <Link href="/practice-areas">Explore Practice Areas</Link>
              </Button>
            </div>

            {/* Social Proof */}
            <p className="mt-8 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">$2.5B+</span>{" "}
              recovered for our clients
              <span className="mx-2">|</span>
              <span className="font-semibold text-foreground">98%</span> success
              rate
            </p>
          </div>

          {/* Visual Element - Case Results Card */}
          <div className="relative lg:pl-8">
            <div className="relative rounded-2xl bg-card p-8 shadow-2xl border border-border">
              <div className="absolute -top-4 -right-4 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-lg">
                Recent Victory
              </div>

              <h3 className="text-lg font-semibold text-card-foreground">
                Featured Case Result
              </h3>

              <div className="mt-6 space-y-4">
                <div className="flex items-baseline justify-between border-b border-border pb-4">
                  <span className="text-sm text-muted-foreground">
                    Settlement Amount
                  </span>
                  <span className="text-3xl font-bold text-primary">$4.2M</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-border pb-4">
                  <span className="text-sm text-muted-foreground">
                    Case Type
                  </span>
                  <span className="text-sm font-medium text-card-foreground">
                    Medical Malpractice
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">
                    Resolution Time
                  </span>
                  <span className="text-sm font-medium text-card-foreground">
                    14 Months
                  </span>
                </div>
              </div>

              <blockquote className="mt-6 border-l-4 border-primary pl-4 italic text-muted-foreground">
                &ldquo;The team at LexOS++ fought tirelessly for our family.
                Their expertise made all the difference.&rdquo;
              </blockquote>
              <p className="mt-2 text-sm font-medium text-card-foreground">
                — The Martinez Family
              </p>
            </div>

            {/* Decorative elements */}
            <div
              className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="absolute -top-8 right-8 h-32 w-32 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
