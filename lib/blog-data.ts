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
  sections: { title: string; content: string }[]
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
    color: "bg-accent/10 text-accent border border-accent/20"
  },
  "firm-news": {
    name: "Firm News",
    description: "Latest updates and announcements from LexOS++",
    color: "bg-primary/10 text-primary border border-primary/20"
  },
  "legal-insights": {
    name: "Legal Insights",
    description: "Deep dives into legal topics and regulatory changes",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
  },
  "client-success": {
    name: "Client Success",
    description: "Stories of how we helped our clients achieve justice",
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
  },
  "industry-trends": {
    name: "Industry Trends",
    description: "Analysis of emerging trends in legal technology",
    color: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20"
  }
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "ai-transforming-legal-discovery",
    title: "How AI is Transforming Legal Discovery in 2026",
    excerpt: "Discover how artificial intelligence is revolutionizing the document review process and what it means for your case strategy.",
    tldr: "AI-powered discovery tools can reduce document review time by 80%, improve accuracy, and significantly cut litigation costs. Key technologies include machine learning classification, natural language processing, and predictive coding.",
    sections: [
      {
        title: "The Shift in Document Review",
        content: "Historically, document review has been the most time-consuming and expensive phase of litigation. In complex corporate cases, millions of documents might require human review, creating bottlenecks and inflating client costs. The introduction of artificial intelligence has fundamentally altered this calculus. By leveraging predictive coding and continuous active learning (CAL), legal teams can now train AI models to identify responsive documents with unparalleled accuracy and speed."
      },
      {
        title: "Enhanced Accuracy Through Machine Learning",
        content: "Unlike traditional keyword searches, which often miss critical documents due to vocabulary mismatch or uncover too many false positives, modern Natural Language Processing (NLP) understands context. An AI system can analyze the semantic meaning behind a phrase. It doesn't just look for the word 'contract'; it recognizes an agreement based on the language patterns used. Studies have shown that technology-assisted review (TAR) can achieve up to 95% recall, far exceeding the average human review accuracy of ~65%."
      },
      {
        title: "Cost Reduction for Clients",
        content: "For clients, the most immediate benefit is financial. When you reduce the manual review burden from 100,000 documents to 10,000 documents by having AI cull the noise, you save thousands of billable hours. This allows law firms to adopt more competitive alternative fee arrangements and focus their attorneys' time on higher-level strategic analysis rather than needle-in-a-haystack reading."
      },
      {
        title: "The Ethical Implications",
        content: "However, this technological leap raises ethical considerations. Attorneys must maintain a basic competence in the technologies they employ. Model Rule 1.1 requires lawyers to keep abreast of changes in the law and its practice, including the benefits and risks associated with relevant technology. Ultimately, the attorney, not the algorithm, must defend the discovery process to the court, making technological transparency and validation essential."
      }
    ],
    category: "industry-trends",
    author: {
      name: "Sarah Mitchell",
      role: "Managing Partner",
      image: "/sarah_chen_portrait_1775993154529.png"
    },
    publishedAt: "2026-04-08",
    readingTime: "8 min read",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800",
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
      image: "/michael_rodriguez_portrait_1775993169333.png"
    },
    publishedAt: "2026-04-05",
    readingTime: "12 min read",
    image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&q=80&w=800",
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
      image: "/robert_thompson_portrait_1775993382653.png"
    },
    publishedAt: "2026-04-01",
    readingTime: "15 min read",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800",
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
      image: "/sarah_chen_portrait_1775993154529.png"
    },
    publishedAt: "2026-03-28",
    readingTime: "4 min read",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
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
      image: "/jennifer_okonkwo_portrait_2_1775993244112.png"
    },
    publishedAt: "2026-03-25",
    readingTime: "10 min read",
    image: "https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&q=80&w=800",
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
      image: "/robert_thompson_portrait_1775993382653.png"
    },
    publishedAt: "2026-03-20",
    readingTime: "6 min read",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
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
