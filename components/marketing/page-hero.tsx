import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  align?: "left" | "center";
}

/**
 * Elegant interior page hero — matches premium law firm design standards
 * (Latham & Watkins, Kirkland, Quinn Emanuel style).
 * Uses a subtle border + background instead of jarring full-color blocks.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  align = "left",
}: PageHeroProps) {
  const alignClass = align === "center" ? "text-center items-center" : "";

  return (
    <section className="relative border-b border-border bg-background overflow-hidden">
      {/* Subtle grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
      {/* Left accent glow */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-muted-foreground mb-6 ${alignClass}`}
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 opacity-50" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={
                      i === breadcrumbs.length - 1
                        ? "text-foreground"
                        : "hover:text-primary transition-colors"
                    }
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-foreground">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className={`flex flex-col ${alignClass} gap-4 max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-primary">
              {eyebrow}
            </p>
          )}
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-muted-foreground leading-relaxed font-light max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
