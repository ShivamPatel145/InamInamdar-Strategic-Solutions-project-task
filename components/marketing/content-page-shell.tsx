import Link from "next/link";

type ContentPageShellProps = {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function ContentPageShell({
  title,
  description,
  ctaHref = "/contact",
  ctaLabel = "Contact Our Team",
}: ContentPageShellProps) {
  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border bg-primary/5">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
            {description}
          </p>
          <div className="mt-8">
            <Link
              href={ctaHref}
              className="inline-flex min-h-[44px] items-center rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
