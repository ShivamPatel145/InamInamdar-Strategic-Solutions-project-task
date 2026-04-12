import Link from "next/link";
import { Scale, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background text-foreground border-t border-border" role="contentinfo">
      
      {/* Disclaimer */}
      <div className="border-b border-border/50 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] tracking-widest uppercase text-muted-foreground">
            <strong>ATTORNEY ADVERTISING</strong> <span className="px-2">|</span> Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Brand & Newsletter Column (Spans 4) */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="flex items-center gap-2 mb-6 group w-max"
              aria-label="LexOS++ Home"
            >
              <Scale className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
              <span className="text-xl font-serif font-bold tracking-widest uppercase">
                LexOS<span className="text-muted-foreground">++</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed font-light mb-8 max-w-sm">
              We provide uncompromising, elite legal representation for the world's most sophisticated clients, leveraging cutting-edge intelligence and decades of precedent.
            </p>

            <div className="border border-border/60 p-5 rounded-lg bg-card">
              <h4 className="text-xs font-semibold tracking-widest uppercase mb-2 text-foreground">Firm Briefing</h4>
              <p className="text-xs text-muted-foreground mb-4">Strategic legal insights directly to your inbox.</p>
              <form className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="w-full bg-background border border-border px-3 py-2 text-sm focus:outline-none focus:border-primary rounded-md"
                />
                <button type="submit" className="bg-foreground text-background px-4 rounded-md hover:bg-primary transition-colors flex items-center justify-center">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Links Columns (Spans 8) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-foreground mb-5 border-b border-border pb-2">
                Capabilities
              </h3>
              <ul className="space-y-3" role="list">
                {[
                  { name: "Corporate M&A", href: "/practice-areas" },
                  { name: "Commercial Litigation", href: "/practice-areas" },
                  { name: "Intellectual Property", href: "/practice-areas" },
                  { name: "White Collar Criminal", href: "/practice-areas" },
                  { name: "Appellate", href: "/practice-areas" },
                  { name: "Arbitration", href: "/practice-areas" },
                ].map(({ name, href }) => (
                  <li key={name}>
                     <Link href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors font-light">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-foreground mb-5 border-b border-border pb-2">
                The Firm
              </h3>
              <ul className="space-y-3" role="list">
                {[
                  { name: "Our Attorneys", href: "/attorneys" },
                  { name: "Insights & Blog", href: "/blog" },
                  { name: "FAQ", href: "/faq" },
                  { name: "Free Evaluation", href: "/free-case-evaluation" },
                  { name: "Consultation Form", href: "/consultation-booking" },
                  { name: "Client Portal", href: "/portal" },
                ].map(({ name, href }) => (
                  <li key={name}>
                    <Link href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors font-light">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-foreground mb-5 border-b border-border pb-2">
                Resources
              </h3>
              <ul className="space-y-3" role="list">
                {[
                  { name: "After an Accident", href: "/what-to-do-after-accident" },
                  { name: "The Legal Process", href: "/how-legal-process-works" },
                  { name: "Case Timeline Guide", href: "/case-timeline-guide" },
                  { name: "Document Vault Help", href: "/faq" },
                  { name: "Billing Options", href: "/contact" },
                ].map(({ name, href }) => (
                  <li key={name}>
                    <Link href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors font-light">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-foreground mb-5 border-b border-border pb-2">
                Contact
              </h3>
              <div className="space-y-4">
                <a href="tel:+1-800-555-0199" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="h-4 w-4" />
                  <span className="font-light">1-800-555-0199</span>
                </a>
                <a href="mailto:contact@lexosplus.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-4 w-4" />
                  <span className="font-light">contact@lexosplus.com</span>
                </a>
                <div className="flex items-start gap-3 text-sm text-muted-foreground pt-2">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <address className="not-italic font-light leading-relaxed">
                    100 Legal Way, Suite 500<br />
                    New York, NY 10001
                  </address>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground tracking-wide">
            &copy; {new Date().getFullYear()} LexOS++ Inamdar Strategic Solutions. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide">Terms of Engagement</Link>
            <Link href="/accessibility" className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
