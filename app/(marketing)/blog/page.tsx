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
import { PageHero } from "@/components/marketing/page-hero";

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
      <PageHero
        eyebrow="Insights & Analysis"
        title="Legal Insights Hub"
        subtitle="Expert analysis, courtroom strategies, and industry trends from our team of experienced attorneys."
        breadcrumbs={[{ label: "Insights" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16 pt-8 lg:pt-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Featured Article */}
            <section aria-labelledby="featured-heading">
              <h2 id="featured-heading" className="sr-only">
                Featured Article
              </h2>
              <div className="group rounded-xl border-2 border-border bg-card overflow-hidden hover:shadow-lg transition-all duration-300">
                {/* Image flush to top */}
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <Badge
                      className={`${categories[featuredPost.category].color}`}
                    >
                      {categories[featuredPost.category].name}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" aria-hidden="true" />
                      {featuredPost.author.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {featuredPost.readingTime}
                    </span>
                    <time dateTime={featuredPost.publishedAt}>
                      {new Date(featuredPost.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </time>
                  </div>
                  <h3 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    <Link href={`/blog/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{featuredPost.excerpt}</p>
                  <div className="bg-muted/50 rounded-lg p-4 mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-2">TL;DR</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{featuredPost.tldr}</p>
                  </div>
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:underline min-h-[44px]"
                  >
                    Read Full Article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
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
                  <div
                    key={post.id}
                    className="group flex flex-col sm:flex-row rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-md transition-all duration-300"
                  >
                    {/* Image flush to left on desktop, top on mobile */}
                    <div className="sm:w-48 lg:w-56 flex-shrink-0 aspect-video sm:aspect-auto bg-muted relative overflow-hidden">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-col flex-1 p-5">
                      <div className="mb-3">
                        <Badge variant="secondary" className={`text-xs ${categories[post.category].color} bg-background/50`}>
                          {categories[post.category].name}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs text-muted-foreground">{post.readingTime}</span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                        <Link href={`/blog/${post.slug}`} className="text-sm text-primary font-semibold hover:underline">
                          Read more
                        </Link>
                      </div>
                    </div>
                  </div>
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
