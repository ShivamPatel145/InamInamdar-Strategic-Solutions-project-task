import Link from "next/link";
import { Scale, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  practiceAreas: [
    { name: "Personal Injury", href: "/practice-areas#personal-injury" },
    { name: "Family Law", href: "/practice-areas#family-law" },
    { name: "Criminal Defense", href: "/practice-areas#criminal-defense" },
    { name: "Business Law", href: "/practice-areas#business-law" },
    { name: "Estate Planning", href: "/practice-areas#estate-planning" },
    { name: "Immigration", href: "/practice-areas#immigration" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Attorneys", href: "/attorneys" },
    { name: "Careers", href: "/careers" },
    { name: "News & Insights", href: "/blog" },
  ],
  resources: [
    { name: "Client Portal", href: "/portal" },
    { name: "FAQ", href: "/faq" },
    { name: "Legal Resources", href: "/resources" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground" role="contentinfo">
      {/* Attorney Advertising Disclaimer - Prominent placement */}
      <div className="border-b border-primary-foreground/20 bg-primary/90">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-primary-foreground/80">
            <strong>ATTORNEY ADVERTISING</strong> | Prior results do not
            guarantee a similar outcome. The information on this website is for
            general information purposes only. Nothing on this site should be
            taken as legal advice for any individual case or situation.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2"
              aria-label="LexOS++ Home"
            >
              <Scale className="h-8 w-8" aria-hidden="true" />
              <span className="text-xl font-bold tracking-tight">
                LexOS<span className="opacity-80">++</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/80 leading-relaxed">
              AI-powered legal practice management for modern law firms.
              Streamline your practice with intelligent automation.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="tel:+1-800-555-0199"
                className="flex items-center gap-3 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>1-800-555-0199</span>
              </a>
              <a
                href="mailto:contact@lexosplus.com"
                className="flex items-center gap-3 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>contact@lexosplus.com</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-primary-foreground/80">
                <MapPin
                  className="h-4 w-4 mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <address className="not-italic">
                  100 Legal Way, Suite 500
                  <br />
                  New York, NY 10001
                </address>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Practice Areas
            </h3>
            <ul className="mt-4 space-y-3" role="list">
              {footerLinks.practiceAreas.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Company
            </h3>
            <ul className="mt-4 space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Resources
            </h3>
            <ul className="mt-4 space-y-3" role="list">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-primary-foreground/70">
              &copy; {new Date().getFullYear()} LexOS++. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/accessibility"
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
