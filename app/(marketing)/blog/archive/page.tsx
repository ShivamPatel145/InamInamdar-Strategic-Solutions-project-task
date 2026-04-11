import Link from "next/link";

export default function BlogArchivePage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Blog Archive
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Browse all legal insights and updates. This archive route is now
          active and ready for pagination/filtering.
        </p>
        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Back to Blog
          </Link>
        </div>
      </section>
    </main>
  );
}
