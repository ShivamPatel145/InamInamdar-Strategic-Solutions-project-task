import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { blogPosts, categories, getPostBySlug, getRelatedPosts } from "@/lib/blog-data"
import { ArrowRight, Clock, User, Calendar, Share2, Bookmark, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return { title: "Post Not Found" }
  }

  return {
    title: `${post.title} | LexOS++ Insights`,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  }
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post.relatedPosts)
  const category = categories[post.category]

  const contentSections = post.sections || [
    {
      title: "Understanding the Implications",
      content: "When evaluating this topic, it is crucial to recognize the long-term impact on both immediate case strategy and broader legal precedence. Our attorneys consistently monitor these developments to ensure our clients receive the most forward-thinking and comprehensive representation possible."
    },
    {
      title: "Practical Steps Forward",
      content: "For organizations and individuals navigating this space, documentation and early consultation are paramount. Establishing a clear timeline of events and pre-emptively addressing potential liabilities significantly strengthens any resulting legal position. We recommend a proactive approach over reactive damage control."
    },
    {
      title: "LexOS++ Perspective",
      content: "At LexOS++, our approach combines decades of trial experience with cutting-edge analytical tools. This methodology allows us to identify vulnerabilities early and construct robust frameworks tailored to the unique complexities of each proceeding."
    }
  ]

  return (
    <main className="flex-1">
      {/* PageHero — consistent with all other marketing pages */}
      <PageHero
        eyebrow={category.name}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: "Insights", href: "/blog" },
          { label: post.title }
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16 pt-8 lg:pt-10">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-10 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Insights Hub
        </Link>

        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Article Content */}
          <article className="lg:col-span-3">

            {/* Post Metadata */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8 pb-6 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center border border-border overflow-hidden flex-shrink-0">
                  <User className="h-5 w-5 text-foreground/70" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{post.author.name}</p>
                  <p className="text-xs">{post.author.role}</p>
                </div>
              </div>
              <Separator orientation="vertical" className="h-8 hidden sm:block" />
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {post.readingTime}
              </span>
            </div>

            {/* Featured Image */}
            <div className="aspect-video w-full rounded-2xl overflow-hidden mb-10 bg-muted border border-border/40">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TL;DR */}
            <Card className="mb-10 border border-primary/20 bg-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-serif flex items-center gap-2">
                  <span className="h-6 w-6 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    AI
                  </span>
                  Quick Summary (TL;DR)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{post.tldr}</p>
              </CardContent>
            </Card>

            {/* Article Body */}
            <div className="space-y-10">
              {contentSections.map((section, index) => (
                <section key={index}>
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-4 pb-2 border-b border-border/40">
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-[1.0625rem]">
                    {section.content}
                  </p>
                  {index < contentSections.length - 1 && (
                    <p className="mt-4 text-muted-foreground leading-relaxed text-[1.0625rem]">
                      Building on this foundation, practitioners should consider how these principles apply to their specific circumstances. Every case presents unique challenges, and the most successful outcomes arise from a thoughtful, personalized approach drawing on both established best practices and innovative thinking.
                    </p>
                  )}
                </section>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-widest">Related Topics</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link key={tag} href={`/blog/tag/${tag.toLowerCase().replace(/\s+/g, "-")}`}>
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {tag}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>

            {/* Share Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="outline" className="min-h-[44px]">
                <Share2 className="h-4 w-4 mr-2" aria-hidden="true" />
                Share Article
              </Button>
              <Button variant="outline" className="min-h-[44px]">
                <Bookmark className="h-4 w-4 mr-2" aria-hidden="true" />
                Save for Later
              </Button>
            </div>

            {/* Author Bio */}
            <Card className="mt-12 border-border/50">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 border border-border overflow-hidden">
                    <User className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg">{post.author.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{post.author.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {post.author.name} is a distinguished legal professional with extensive experience in complex litigation and client advocacy. Their work has been recognized by leading legal publications and industry organizations.
                    </p>
                    <Link
                      href="/attorneys"
                      className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:underline mt-3"
                    >
                      Meet Our Attorneys
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </article>

          {/* Sidebar */}
          <aside className="mt-12 lg:mt-0">
            <div className="sticky top-24 space-y-6">
              {/* Related Articles */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg font-serif">Related Reading</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedPosts.length > 0 ? (
                    relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        href={`/blog/${relatedPost.slug}`}
                        className="block group"
                      >
                        <p className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-2">
                          {relatedPost.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{relatedPost.readingTime}</p>
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No related articles found.</p>
                  )}
                </CardContent>
              </Card>

              {/* CTA Card */}
              <Card className="bg-primary text-primary-foreground border-0">
                <CardHeader>
                  <CardTitle className="text-lg font-serif">Need Legal Assistance?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-primary-foreground/80 mb-4">
                    Our experienced attorneys are ready to help with your legal matters.
                  </p>
                  <Button asChild className="w-full min-h-[44px]" variant="secondary">
                    <Link href="/consultation">Schedule Consultation</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>

        {/* More Articles from Same Category */}
        {blogPosts.filter((p) => p.category === post.category && p.id !== post.id).length > 0 && (
          <section className="mt-16 pt-12 border-t border-border" aria-labelledby="more-articles-heading">
            <h2 id="more-articles-heading" className="text-2xl font-serif font-bold mb-8">
              More from {category.name}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogPosts
                .filter((p) => p.category === post.category && p.id !== post.id)
                .slice(0, 3)
                .map((article) => (
                  <Card key={article.id} className="group overflow-hidden border-border/50 hover:shadow-md transition-all duration-300">
                    <div className="aspect-video bg-muted overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {article.readingTime}
                      </div>
                      <CardTitle className="text-lg font-serif line-clamp-2">
                        <Link href={`/blog/${article.slug}`} className="hover:text-primary transition-colors">
                          {article.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">{article.excerpt}</p>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </section>
        )}
      </div>

      <CTASection />
    </main>
  )
}
