import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { blogPosts, categories, getPostBySlug, getRelatedPosts } from "@/lib/blog-data"
import { ArrowLeft, ArrowRight, Clock, User, Calendar, Share2, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"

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
    title: `${post.title} | LexOS++ Blog`,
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

  // Generate placeholder content sections
  const contentSections = [
    {
      title: "Understanding the Landscape",
      content: "The legal industry is undergoing significant transformation. As technology continues to evolve, attorneys must adapt their strategies to remain competitive while maintaining the highest ethical standards. This section explores the fundamental changes reshaping how legal professionals approach their practice."
    },
    {
      title: "Key Strategies for Success",
      content: "Successful implementation requires a methodical approach. First, conduct a thorough assessment of your current capabilities and identify areas for improvement. Second, develop a comprehensive plan that addresses both immediate needs and long-term goals. Third, ensure all team members are properly trained and aligned with the new methodologies."
    },
    {
      title: "Practical Implementation",
      content: "When putting these principles into practice, start with small, manageable steps. Document your processes carefully and gather feedback from all stakeholders. Regular review and adjustment of your approach will help ensure continued success and allow you to refine your methods over time."
    },
    {
      title: "Looking Forward",
      content: "The future of legal practice holds tremendous potential for those who embrace change while maintaining their commitment to excellence. By staying informed and adaptable, legal professionals can position themselves at the forefront of their field and deliver superior outcomes for their clients."
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Article Header */}
      <header className="bg-primary text-primary-foreground py-12 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Blog
          </Link>
          
          <Badge className={`${category.color} mb-4`}>
            {category.name}
          </Badge>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            {post.title}
          </h1>
          
          <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>
          
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-primary-foreground/70">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-medium text-primary-foreground">{post.author.name}</p>
                <p className="text-xs">{post.author.role}</p>
              </div>
            </div>
            <Separator orientation="vertical" className="h-8 bg-primary-foreground/20 hidden sm:block" />
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </time>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Article Content */}
          <article className="lg:col-span-3">
            {/* TL;DR Section - Optimized for AI Overview */}
            <Card className="mb-8 border-2 border-accent/30 bg-accent/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-serif flex items-center gap-2">
                  <span className="h-6 w-6 rounded bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold">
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
            <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-serif prose-headings:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed">
              {contentSections.map((section, index) => (
                <section key={index} className="mb-8">
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-4">{section.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">{section.content}</p>
                  {index < contentSections.length - 1 && (
                    <p className="text-muted-foreground leading-relaxed">
                      Building on this foundation, practitioners should consider how these principles apply to their specific circumstances. Every case presents unique challenges and opportunities, and the most successful outcomes come from a thoughtful, personalized approach that draws on both established best practices and innovative thinking.
                    </p>
                  )}
                </section>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">Related Topics</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link key={tag} href={`/blog/tag/${tag.toLowerCase().replace(' ', '-')}`}>
                    <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                      {tag}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>

            {/* Share & Actions */}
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
            <Card className="mt-12">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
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
                      className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:underline mt-2 min-h-[44px]"
                    >
                      View Full Profile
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
              {/* Related Articles - Internal Linking */}
              <Card>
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

              {/* CTA */}
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-lg font-serif">Need Legal Assistance?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-primary-foreground/80 mb-4">
                    Our experienced attorneys are ready to help with your legal matters.
                  </p>
                  <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90 min-h-[44px]">
                    <Link href="/consultation">
                      Schedule Consultation
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>

        {/* More Articles */}
        <section className="mt-16 pt-12 border-t border-border" aria-labelledby="more-articles-heading">
          <h2 id="more-articles-heading" className="text-2xl font-serif font-bold mb-8">More from {category.name}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts
              .filter(p => p.category === post.category && p.id !== post.id)
              .slice(0, 3)
              .map((article) => (
                <Card key={article.id}>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.readingTime}
                    </div>
                    <CardTitle className="text-lg font-serif">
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
      </div>
    </div>
  )
}
