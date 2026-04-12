import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"
import { Accessibility, CheckCircle2, Mail, Phone, Monitor, Keyboard, Eye, Volume2 } from "lucide-react"
import React from "react"

export const metadata: Metadata = {
  title: "Accessibility Statement | LexOS++",
  description:
    "LexOS++ is committed to making our website and client portal accessible to everyone. Learn about our WCAG 2.2 AA compliance and how to request support.",
}

const tocItems = [
  { id: "commitment", label: "Our Commitment" },
  { id: "standards", label: "Conformance Standards" },
  { id: "features", label: "Accessibility Features" },
  { id: "assistive-technology", label: "Assistive Technology" },
  { id: "known-limitations", label: "Known Limitations" },
  { id: "feedback", label: "Feedback & Contact" },
  { id: "formal-complaints", label: "Formal Complaints" },
]

const accessibilityFeatures = [
  {
    Icon: Keyboard,
    title: "Full Keyboard Navigation",
    description: "All interactive elements are fully accessible via keyboard, with clearly visible focus indicators meeting WCAG 2.2 AA contrast requirements.",
  },
  {
    Icon: Eye,
    title: "High Contrast Support",
    description: "Our design system maintains a minimum 4.5:1 contrast ratio for body text and 3:1 for large text and UI components across both light and dark themes.",
  },
  {
    Icon: Monitor,
    title: "Screen Reader Compatible",
    description: "Semantic HTML5, ARIA labels, and landmark roles are used throughout to ensure compatibility with NVDA, JAWS, and VoiceOver.",
  },
  {
    Icon: Volume2,
    title: "Text Alternatives",
    description: "All non-decorative images include descriptive alt text. Videos and multimedia content include captions and transcripts where applicable.",
  },
]

const additionalFeatures = [
  "Responsive design that adapts to all screen sizes and orientations",
  "Dark mode support to reduce eye strain",
  "No automatic content refresh or time limits (except for security session timeouts with clear warnings)",
  "Skip-to-content links on all pages",
  "Form fields have associated visible labels and descriptive error messages",
  "Error identification and suggestions are provided in text, not color alone",
  "Language declared in HTML for all pages (lang=\"en\")",
  "PDFs generated for case documents include accessibility tags",
]

const assistiveTech = [
  "NVDA + Firefox on Windows",
  "JAWS + Chrome on Windows",
  "VoiceOver + Safari on macOS and iOS",
  "TalkBack + Chrome on Android",
  "Dragon NaturallySpeaking voice control on Windows",
  "Switch Access on iOS and Android",
  "ZoomText screen magnification on Windows",
]

function SectionHeading({ id, number, title }: { id: string; number: string; title: string }) {
  return (
    <div id={id} className="scroll-mt-24 pt-10 pb-4 border-b border-border mb-6">
      <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-1">{number}</p>
      <h2 className="font-serif text-2xl font-bold text-foreground">{title}</h2>
    </div>
  )
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 mb-4 ml-1">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function AccessibilityPage() {
  return (
    <main className="flex-1 min-h-screen bg-background">
      <PageHero
        eyebrow="Inclusion"
        title="Accessibility Statement"
        subtitle="LexOS++ is committed to ensuring equal access to justice for everyone. We work continuously to make our digital services accessible to all users, including those with disabilities."
        breadcrumbs={[{ label: "Accessibility" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24 pt-10">
        <div className="lg:grid lg:grid-cols-4 lg:gap-16">

          {/* Sticky TOC */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1" aria-label="Accessibility sections">
              <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">On This Page</p>
              {tocItems.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1.5 border-l-2 border-transparent hover:border-primary pl-3"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <article className="lg:col-span-3 min-w-0">

            {/* Conformance Banner */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 mb-8">
              <Accessibility className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">WCAG 2.2 Level AA Conformance Target</p>
                <p className="text-sm text-muted-foreground">
                  LexOS++ strives to conform to the{" "}
                  <strong className="text-foreground">Web Content Accessibility Guidelines (WCAG) 2.2 Level AA</strong>.
                  We are actively working to verify conformance across all pages and continuously improving our accessibility posture.
                </p>
              </div>
            </div>

            <SectionHeading id="commitment" number="01" title="Our Commitment" />
            <Paragraph>
              At LexOS++, we believe that equal access to legal representation begins with equal access to information.
              We are deeply committed to making our website and secure client portal accessible to individuals with visual,
              auditory, motor, cognitive, and other disabilities.
            </Paragraph>
            <Paragraph>
              Accessibility is not a checkbox for us — it is an ongoing responsibility. We regularly review and test our
              digital properties against current accessibility standards and incorporate user feedback into our continuous
              improvement process.
            </Paragraph>
            <Paragraph>
              This statement was prepared on <strong className="text-foreground">April 12, 2026</strong> and is reviewed
              annually or following significant site updates.
            </Paragraph>

            <SectionHeading id="standards" number="02" title="Conformance Standards" />
            <Paragraph>
              Our target conformance standard is <strong className="text-foreground">WCAG 2.2 Level AA</strong>, as published
              by the World Wide Web Consortium (W3C). WCAG 2.2 defines success criteria organized around four principles:
            </Paragraph>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                { title: "Perceivable", desc: "Information and UI components must be presentable in ways users can perceive." },
                { title: "Operable", desc: "UI components and navigation must be operable by all users, including keyboard-only users." },
                { title: "Understandable", desc: "Information and the operation of the UI must be understandable to users of different abilities." },
                { title: "Robust", desc: "Content must be robust enough to be reliably interpreted by assistive technologies." },
              ].map((p) => (
                <div key={p.title} className="p-4 rounded-xl border border-border bg-card">
                  <p className="text-sm font-semibold text-primary mb-1">{p.title}</p>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
            <Paragraph>
              We use a combination of automated testing tools (axe, Lighthouse) and manual user testing to evaluate our conformance.
            </Paragraph>

            <SectionHeading id="features" number="03" title="Accessibility Features" />
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {accessibilityFeatures.map(({ Icon, title, description }) => (
                <div key={title} className="flex gap-4 p-5 rounded-xl border border-border/50 bg-card">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl border border-border/50 bg-card mb-6">
              <h3 className="font-semibold text-foreground text-sm mb-4">Additional Features</h3>
              <ul className="space-y-2.5">
                {additionalFeatures.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <SectionHeading id="assistive-technology" number="04" title="Tested Assistive Technologies" />
            <Paragraph>We have tested the LexOS++ website and portal with the following assistive technology combinations:</Paragraph>
            <BulletList items={assistiveTech} />
            <Paragraph>
              If you encounter issues with a specific assistive technology not listed here, please let us know so we can investigate.
            </Paragraph>

            <SectionHeading id="known-limitations" number="05" title="Known Limitations" />
            <Paragraph>While we strive for full WCAG 2.2 AA conformance, some areas are still under active improvement:</Paragraph>
            <div className="space-y-3 mb-6">
              {[
                {
                  title: "Embedded Maps",
                  desc: "Third-party embedded maps on our Contact page may have limited keyboard navigation. A text-alternative address and directions link is always provided.",
                },
                {
                  title: "Complex Data Tables",
                  desc: "Some tables within the client portal are being updated to include proper header associations and summary attributes.",
                },
                {
                  title: "Older PDF Documents",
                  desc: "Legacy PDF files in client records may not be fully tagged. Please contact us and we will provide an accessible version upon request.",
                },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                  <p className="text-sm font-semibold text-foreground mb-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>

            <SectionHeading id="feedback" number="06" title="Feedback & Accessibility Support" />
            <Paragraph>
              We welcome your feedback on the accessibility of the LexOS++ website and portal. If you experience any difficulty
              or require information in an alternative format, please contact our Accessibility Coordinator:
            </Paragraph>
            <div className="grid sm:grid-cols-3 gap-4 my-6">
              <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Email</p>
                  <a href="mailto:accessibility@lexosplus.com" className="text-xs text-primary hover:underline break-all">accessibility@lexosplus.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Phone (TTY)</p>
                  <a href="tel:+18005550199" className="text-sm text-primary hover:underline">1-800-555-0199</a>
                  <p className="text-xs text-muted-foreground mt-0.5">TTY available on request</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                <Accessibility className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Response Time</p>
                  <p className="text-sm text-muted-foreground">Within <strong className="text-foreground">2 business days</strong>.</p>
                </div>
              </div>
            </div>

            <SectionHeading id="formal-complaints" number="07" title="Formal Complaints" />
            <Paragraph>
              If you are not satisfied with our response to your accessibility feedback, you may contact the relevant national
              or regional accessibility authority in your jurisdiction. In the United States, you may file a complaint with the{" "}
              <strong className="text-foreground">U.S. Department of Justice Civil Rights Division</strong> regarding
              website accessibility under the Americans with Disabilities Act (ADA).
            </Paragraph>
            <Paragraph>
              We take all accessibility complaints seriously and are committed to providing an equal experience to all users.
              Our goal is to resolve any issues before formal complaints become necessary.
            </Paragraph>
            <div className="flex gap-4 mt-4">
              <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer"
                className="text-sm text-primary hover:underline font-medium">
                WCAG 2.2 Standards →
              </a>
              <a href="https://www.ada.gov/" target="_blank" rel="noopener noreferrer"
                className="text-sm text-primary hover:underline font-medium">
                ADA Web Requirements →
              </a>
            </div>

          </article>
        </div>
      </div>

      <CTASection />
    </main>
  )
}
