import { Metadata } from "next";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { blogPosts, categories, type BlogCategory } from "@/lib/blog-data";
import { ArrowRight, Clock, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Legal Insights & News | LexOS++ Blog",
  description:
    "Expert legal insights, courtroom strategies, and firm news from the attorneys at LexOS++. Stay informed with our latest articles on litigation, legal technology, and industry trends.",
  keywords: [
    "legal blog",
    "law firm news",
    "litigation strategy",
    "legal insights",
    "courtroom tactics",
  ],
};

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const recentPosts = blogPosts.slice(1, 4);
  const allCategories = Object.entries(categories) as [
    BlogCategory,
    (typeof categories)[BlogCategory],
  ][];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
              Legal Insights Hub
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 leading-relaxed">
              Expert analysis, courtroom strategies, and industry trends from
              our team of experienced attorneys.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Featured Article */}
            <section aria-labelledby="featured-heading">
              <h2 id="featured-heading" className="sr-only">
                Featured Article
              </h2>
              <Card className="overflow-hidden border-2">
                <div className="aspect-video bg-muted relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-6xl font-serif font-bold text-primary/30">
                      LexOS++
                    </span>
                  </div>
                  <Badge
                    className={`absolute top-4 left-4 ${categories[featuredPost.category].color}`}
                  >
                    {categories[featuredPost.category].name}
                  </Badge>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" aria-hidden="true" />
                      {featuredPost.author.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {featuredPost.readingTime}
                    </span>
                    <time dateTime={featuredPost.publishedAt}>
                      {new Date(featuredPost.publishedAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </time>
                  </div>
                  <CardTitle className="text-2xl lg:text-3xl font-serif">
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {featuredPost.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {featuredPost.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* TL;DR for AI Overview optimization */}
                  <div className="bg-muted/50 rounded-lg p-4 mb-4">
                    <h3 className="text-sm font-semibold text-foreground mb-2">
                      TL;DR
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {featuredPost.tldr}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 text-primary font-medium hover:underline min-h-[44px]"
                  >
                    Read Full Article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            </section>

            {/* Recent Articles */}
            <section className="mt-12" aria-labelledby="recent-heading">
              <h2
                id="recent-heading"
                className="text-2xl font-serif font-bold mb-6"
              >
                Recent Articles
              </h2>
              <div className="space-y-6">
                {recentPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="flex flex-col sm:flex-row overflow-hidden"
                  >
                    <div className="sm:w-48 lg:w-56 flex-shrink-0 aspect-video sm:aspect-square bg-muted relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                        <span className="text-2xl font-serif font-bold text-primary/20">
                          L++
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col flex-1">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {categories[post.category].name}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {post.readingTime}
                          </span>
                        </div>
                        <CardTitle className="text-lg font-serif">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-primary transition-colors"
                          >
                            {post.title}
                          </Link>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 flex-1">
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {new Date(post.publishedAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="text-sm text-primary font-medium hover:underline"
                          >
                            Read more
                          </Link>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>

              {/* View All Articles */}
              <div className="mt-8 text-center">
                <Link
                  href="/blog/archive"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline min-h-[44px]"
                >
                  View All Articles
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>

          {/* Sidebar - Pillar-Spoke Internal Linking */}
          <aside className="mt-12 lg:mt-0">
            {/* Categories Navigation */}
            <div className="sticky top-24">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-serif">
                    Browse by Topic
                  </CardTitle>
                  <CardDescription>
                    Explore our legal knowledge base
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {allCategories.map(([key, category]) => (
                    <Link
                      key={key}
                      href={`/blog/category/${key}`}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors min-h-[44px]"
                    >
                      <div>
                        <p className="font-medium text-sm">{category.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {category.description}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-muted-foreground flex-shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </CardContent>
              </Card>

              <Separator className="my-6" />

              {/* Popular Tags */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-serif">
                    Popular Topics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Litigation",
                      "Personal Injury",
                      "AI",
                      "Trial Strategy",
                      "Legal Tech",
                      "Settlement",
                      "Criminal Defense",
                    ].map((tag) => (
                      <Link
                        key={tag}
                        href={`/blog/tag/${tag.toLowerCase().replace(" ", "-")}`}
                      >
                        <Badge
                          variant="outline"
                          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {tag}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Separator className="my-6" />

              {/* Newsletter Signup */}
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-lg font-serif">
                    Legal Insights Newsletter
                  </CardTitle>
                  <CardDescription className="text-primary-foreground/80">
                    Get weekly legal insights delivered to your inbox
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-3 rounded-md bg-primary-foreground text-foreground placeholder:text-muted-foreground min-h-[44px]"
                      aria-label="Email address for newsletter"
                    />
                    <button
                      type="submit"
                      className="w-full px-4 py-3 rounded-md bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors min-h-[44px]"
                    >
                      Subscribe
                    </button>
                    <p className="text-xs text-primary-foreground/60 text-center">
                      No spam. Unsubscribe anytime.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
