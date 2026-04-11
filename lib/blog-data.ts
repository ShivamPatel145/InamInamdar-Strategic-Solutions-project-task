export type BlogCategory = 
  | "courtroom-strategy"
  | "firm-news"
  | "legal-insights"
  | "client-success"
  | "industry-trends"

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  tldr: string // For AI Overview optimization
  content: string
  category: BlogCategory
  author: {
    name: string
    role: string
    image: string
  }
  publishedAt: string
  readingTime: string
  image: string
  tags: string[]
  relatedPosts: string[] // slugs of related posts for internal linking
}

export const categories: Record<BlogCategory, { name: string; description: string; color: string }> = {
  "courtroom-strategy": {
    name: "Courtroom Strategy",
    description: "Expert insights on litigation tactics and trial preparation",
    color: "bg-chart-1 text-primary-foreground"
  },
  "firm-news": {
    name: "Firm News",
    description: "Latest updates and announcements from LexOS++",
    color: "bg-chart-2 text-accent-foreground"
  },
  "legal-insights": {
    name: "Legal Insights",
    description: "Deep dives into legal topics and regulatory changes",
    color: "bg-chart-3 text-primary-foreground"
  },
  "client-success": {
    name: "Client Success",
    description: "Stories of how we helped our clients achieve justice",
    color: "bg-chart-4 text-primary-foreground"
  },
  "industry-trends": {
    name: "Industry Trends",
    description: "Analysis of emerging trends in legal technology",
    color: "bg-chart-5 text-primary-foreground"
  }
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "ai-transforming-legal-discovery",
    title: "How AI is Transforming Legal Discovery in 2026",
    excerpt: "Discover how artificial intelligence is revolutionizing the document review process and what it means for your case strategy.",
    tldr: "AI-powered discovery tools can reduce document review time by 80%, improve accuracy, and significantly cut litigation costs. Key technologies include machine learning classification, natural language processing, and predictive coding.",
    content: "Full article content here...",
    category: "industry-trends",
    author: {
      name: "Sarah Mitchell",
      role: "Managing Partner",
      image: "/attorneys/sarah-mitchell.jpg"
    },
    publishedAt: "2026-04-08",
    readingTime: "8 min read",
    image: "/blog/ai-discovery.jpg",
    tags: ["AI", "Legal Tech", "Discovery", "Litigation"],
    relatedPosts: ["effective-deposition-techniques", "building-winning-case"]
  },
  {
    id: "2",
    slug: "effective-deposition-techniques",
    title: "5 Effective Deposition Techniques Every Litigator Should Know",
    excerpt: "Master the art of depositions with these proven techniques used by top trial attorneys.",
    tldr: "The 5 key deposition techniques are: 1) Exhaust the witness before impeachment, 2) Use silence strategically, 3) Lock in testimony with precise language, 4) Control the pace, and 5) Save killer questions for trial.",
    content: "Full article content here...",
    category: "courtroom-strategy",
    author: {
      name: "Michael Chen",
      role: "Senior Trial Attorney",
      image: "/attorneys/michael-chen.jpg"
    },
    publishedAt: "2026-04-05",
    readingTime: "12 min read",
    image: "/blog/deposition-techniques.jpg",
    tags: ["Litigation", "Depositions", "Trial Prep", "Strategy"],
    relatedPosts: ["ai-transforming-legal-discovery", "jury-selection-psychology"]
  },
  {
    id: "3",
    slug: "building-winning-case",
    title: "Building a Winning Personal Injury Case: A Comprehensive Guide",
    excerpt: "From initial consultation to verdict, learn the critical steps in constructing a compelling personal injury case.",
    tldr: "A winning PI case requires: early evidence preservation, comprehensive medical documentation, liability establishment through investigation, accurate damage calculation, and strategic negotiation or trial preparation.",
    content: "Full article content here...",
    category: "courtroom-strategy",
    author: {
      name: "James Rodriguez",
      role: "Personal Injury Partner",
      image: "/attorneys/james-rodriguez.jpg"
    },
    publishedAt: "2026-04-01",
    readingTime: "15 min read",
    image: "/blog/personal-injury-guide.jpg",
    tags: ["Personal Injury", "Case Strategy", "Client Guide"],
    relatedPosts: ["effective-deposition-techniques", "settlement-vs-trial"]
  },
  {
    id: "4",
    slug: "lexos-expands-criminal-defense",
    title: "LexOS++ Expands Criminal Defense Practice with New Partner",
    excerpt: "We are pleased to announce the addition of former federal prosecutor Elena Vasquez to our criminal defense team.",
    tldr: "LexOS++ welcomes Elena Vasquez, a former federal prosecutor with 15 years experience, as Partner heading our expanded criminal defense practice, bringing expertise in white-collar crime and federal investigations.",
    content: "Full article content here...",
    category: "firm-news",
    author: {
      name: "Sarah Mitchell",
      role: "Managing Partner",
      image: "/attorneys/sarah-mitchell.jpg"
    },
    publishedAt: "2026-03-28",
    readingTime: "4 min read",
    image: "/blog/firm-expansion.jpg",
    tags: ["Firm News", "Criminal Defense", "Team"],
    relatedPosts: ["criminal-defense-rights", "federal-investigation-guide"]
  },
  {
    id: "5",
    slug: "jury-selection-psychology",
    title: "The Psychology of Jury Selection: Data-Driven Approaches",
    excerpt: "How modern trial teams use behavioral science and analytics to inform voir dire strategy.",
    tldr: "Modern jury selection combines traditional voir dire skills with data analytics, behavioral profiling, and social media research to identify favorable jurors and predict verdict tendencies with up to 75% accuracy.",
    content: "Full article content here...",
    category: "courtroom-strategy",
    author: {
      name: "Dr. Amanda Foster",
      role: "Trial Consultant",
      image: "/attorneys/amanda-foster.jpg"
    },
    publishedAt: "2026-03-25",
    readingTime: "10 min read",
    image: "/blog/jury-selection.jpg",
    tags: ["Jury Selection", "Trial Strategy", "Psychology", "Analytics"],
    relatedPosts: ["effective-deposition-techniques", "building-winning-case"]
  },
  {
    id: "6",
    slug: "client-victory-medical-malpractice",
    title: "Client Victory: $4.2M Medical Malpractice Settlement",
    excerpt: "How our team secured justice for a family devastated by surgical negligence.",
    tldr: "Our medical malpractice team secured a $4.2M settlement for the Johnson family after proving surgical negligence through expert testimony, demonstrating hospital protocol failures, and documenting long-term care needs.",
    content: "Full article content here...",
    category: "client-success",
    author: {
      name: "James Rodriguez",
      role: "Personal Injury Partner",
      image: "/attorneys/james-rodriguez.jpg"
    },
    publishedAt: "2026-03-20",
    readingTime: "6 min read",
    image: "/blog/client-victory.jpg",
    tags: ["Medical Malpractice", "Client Success", "Settlement"],
    relatedPosts: ["building-winning-case", "expert-witness-selection"]
  }
]

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return blogPosts.filter(post => post.category === category)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug)
}

export function getRelatedPosts(slugs: string[]): BlogPost[] {
  return blogPosts.filter(post => slugs.includes(post.slug))
}
