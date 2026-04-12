import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getPostsByCategory, categories, type BlogCategory } from "@/lib/blog-data"
import { ArrowRight, Clock, ChevronLeft } from "lucide-react"

export async function generateStaticParams() {
  return Object.keys(categories).map((category) => ({
    category: category,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: categorySlug } = await params
  const categoryData = categories[categorySlug as BlogCategory]
  
  if (!categoryData) return { title: "Category Not Found" }
  
  return {
    title: `${categoryData.name} | LexOS++ Blog`,
    description: categoryData.description,
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params
  
  // Validate category
  if (!Object.keys(categories).includes(categorySlug)) {
    notFound()
  }

  const categoryData = categories[categorySlug as BlogCategory]
  const posts = getPostsByCategory(categorySlug as BlogCategory)

  // Sort descending
  posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

  return (
    <main className="flex-1 min-h-screen bg-background">
      <PageHero
        eyebrow="Category"
        title={categoryData.name}
        subtitle={categoryData.description}
        breadcrumbs={[
          { label: "Insights", href: "/blog" },
          { label: categoryData.name }
        ]}
      />

      <section className="pb-16 sm:pb-24 pt-8 lg:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-12 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Insights Hub
          </Link>

          {posts.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <div key={post.id} className="group flex flex-col rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="aspect-video bg-muted relative overflow-hidden flex-shrink-0">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <div className="mb-3">
                      <Badge className={`${categoryData.color}`}>
                        {categoryData.name}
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
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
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
          ) : (
             <div className="text-center py-24 bg-muted/30 rounded-2xl border border-dashed border-border">
               <h3 className="text-xl font-serif font-bold mb-2">No Articles Yet</h3>
               <p className="text-muted-foreground">We haven't published any articles in this category yet.</p>
             </div>
          )}
        </div>
      </section>

      <CTASection />
    </main>
  )
}
