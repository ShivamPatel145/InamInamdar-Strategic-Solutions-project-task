import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { blogPosts, categories } from "@/lib/blog-data"
import { ArrowRight, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog Archive | LexOS++",
  description: "Browse our complete archive of legal insights, firm news, and courtroom strategies.",
}

export default function BlogArchivePage() {
  // Sort posts by date descending
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )

  return (
    <main className="flex-1 min-h-screen bg-background">
      <PageHero
        eyebrow="Archive"
        title="All Legal Insights"
        subtitle="Browse our comprehensive history of legal articles, firm announcements, and strategic analysis."
        breadcrumbs={[
          { label: "Insights", href: "/blog" },
          { label: "Archive" }
        ]}
      />

      <section className="pb-16 sm:pb-24 pt-8 lg:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sortedPosts.map((post) => (
              <div key={post.id} className="group flex flex-col rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-all duration-300">
                {/* Image flush to top */}
                <div className="aspect-video bg-muted relative overflow-hidden flex-shrink-0">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="mb-3">
                    <Badge className={`${categories[post.category].color}`}>
                      {categories[post.category].name}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <time dateTime={post.publishedAt}>
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        month: "short", day: "numeric", year: "numeric"
                      })}
                    </time>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-foreground line-clamp-2 mb-3 group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-6 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-primary font-semibold hover:underline"
                  >
                    Read Article <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
