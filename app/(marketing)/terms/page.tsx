import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"
import { FileText, Mail } from "lucide-react"
import React from "react"

export const metadata: Metadata = {
  title: "Terms of Engagement | LexOS++",
  description:
    "Terms governing your use of the LexOS++ website, client portal, and legal services. Please read carefully before engaging our firm.",
}

const tocItems = [
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "no-attorney-client", label: "No Attorney-Client Relationship" },
  { id: "portal-use", label: "Client Portal Use" },
  { id: "engagement", label: "Engagement & Fees" },
  { id: "confidentiality", label: "Confidentiality" },
  { id: "intellectual-property", label: "Intellectual Property" },
  { id: "disclaimer", label: "Disclaimers" },
  { id: "limitation", label: "Limitation of Liability" },
  { id: "termination", label: "Termination" },
  { id: "governing-law", label: "Governing Law" },
  { id: "contact", label: "Contact" },
]

function SectionHeading({ id, number, title }: { id: string; number: string; title: string }) {
  return (
    <div id={id} className="scroll-mt-24 pt-10 pb-4 border-b border-border mb-6">
      <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-1">{number}</p>
      <h2 className="font-serif text-2xl font-bold text-foreground">{title}</h2>
    </div>
  )
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="font-semibold text-foreground text-base mt-6 mb-3">{children}</h3>
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>
}

function BulletList({ items }: { items: { label?: string; text: string }[] }) {
  return (
    <ul className="space-y-3 mb-4 ml-1">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
          <span>
            {item.label && <strong className="text-foreground">{item.label}: </strong>}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function TermsPage() {
  return (
    <main className="flex-1 min-h-screen bg-background">
      <PageHero
        eyebrow="Legal"
        title="Terms of Engagement"
        subtitle="Last updated: April 12, 2026. These terms govern your use of the LexOS++ website, client portal, and any engagement of our legal services. Please read them carefully."
        breadcrumbs={[{ label: "Terms of Engagement" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24 pt-10">
        <div className="lg:grid lg:grid-cols-4 lg:gap-16">

          {/* Sticky TOC */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1" aria-label="Terms sections">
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

            {/* Important Notice Banner */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 mb-8">
              <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Important Notice</p>
                <p className="text-sm text-muted-foreground">
                  These Terms of Engagement do not constitute legal advice and do not create an attorney-client relationship.
                  A formal relationship is only established upon your signing of a written engagement letter and the Firm&apos;s acceptance thereof.
                </p>
              </div>
            </div>

            <SectionHeading id="acceptance" number="01" title="Acceptance of Terms" />
            <Paragraph>
              By accessing the LexOS++ website (<strong className="text-foreground">lexosplus.com</strong>), creating an account
              on the client portal, or engaging the Firm&apos;s legal services, you agree to be bound by these Terms of Engagement
              ("Terms") and our{" "}
              <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>,
              which is incorporated herein by reference.
            </Paragraph>
            <Paragraph>
              If you are using our services on behalf of an organization, you represent and warrant that you have the authority
              to bind that organization to these Terms, and references to &quot;you&quot; shall include that organization.
            </Paragraph>
            <Paragraph>
              We reserve the right to modify these Terms at any time. Material changes will be communicated via email to
              registered portal users and/or by posting a notice on our website. Continued use after such notice constitutes
              your acceptance of the revised Terms.
            </Paragraph>

            <SectionHeading id="no-attorney-client" number="02" title="No Attorney-Client Relationship" />
            <Paragraph>
              Submitting a contact form, case evaluation request, or any other inquiry through our website does{" "}
              <strong className="text-foreground">not</strong> create an attorney-client relationship between you and LexOS++
              or any of its attorneys. No such relationship is formed until:
            </Paragraph>
            <BulletList items={[
              { text: "We have had the opportunity to review your matter for potential conflicts of interest;" },
              { text: "We have determined that we are able and willing to represent you; and" },
              { text: "You and the Firm have both signed a written engagement agreement setting forth the scope and terms of representation." },
            ]} />
            <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20 mb-6">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Caution:</strong> Until an attorney-client relationship is formally established,
                any information you share with us is <strong className="text-foreground">not privileged</strong> and may be subject
                to disclosure. We strongly advise you not to send confidential or time-sensitive information through our public contact forms.
              </p>
            </div>

            <SectionHeading id="portal-use" number="03" title="Client Portal Use" />
            <SubHeading>Account Responsibility</SubHeading>
            <Paragraph>
              You are responsible for maintaining the confidentiality of your portal login credentials and for all activities
              that occur under your account. You agree to notify us immediately of any unauthorized access or use of your account.
            </Paragraph>
            <SubHeading>Permitted Use</SubHeading>
            <Paragraph>The client portal is made available exclusively for lawful communication and document exchange with your assigned legal team. You agree not to:</Paragraph>
            <BulletList items={[
              { text: "Use the portal for any unlawful purpose or in violation of any applicable regulations;" },
              { text: "Attempt to gain unauthorized access to any other user's account or the Firm's systems;" },
              { text: "Upload malicious code, viruses, or software intended to damage or interfere with our systems;" },
              { text: "Use automated tools to scrape, crawl, or extract data from the portal;" },
              { text: "Impersonate any person or entity." },
            ]} />
            <SubHeading>Document Storage & Retention</SubHeading>
            <Paragraph>
              Documents shared through the portal are stored securely and retained in accordance with applicable professional
              responsibility rules. Upon termination of representation, your file will be made available for download for a
              period not less than the legally required minimum, after which your account may be deactivated.
            </Paragraph>

            <SectionHeading id="engagement" number="04" title="Engagement, Fees & Billing" />
            <Paragraph>
              The specific terms of any legal engagement — including scope of representation, fee arrangement, billing rates,
              and retainer requirements — will be set forth in a separate written engagement letter signed by both you and the
              Firm prior to commencement of representation.
            </Paragraph>
            <SubHeading>Fee Arrangements</SubHeading>
            <Paragraph>
              LexOS++ offers various fee structures including hourly billing, flat fees, contingency arrangements, and hybrid
              models depending on the nature of your matter. All fee arrangements must be agreed upon in writing.
            </Paragraph>
            <SubHeading>Billing & Payment</SubHeading>
            <BulletList items={[
              { text: "Invoices are generated monthly and are due within 30 days of issuance." },
              { text: "Late payments may be subject to interest at the rate of 1.5% per month." },
              { text: "The Firm reserves the right to apply retainer funds to outstanding balances." },
              { text: "Disputed charges must be raised in writing within 15 days of invoice receipt." },
            ]} />

            <SectionHeading id="confidentiality" number="05" title="Confidentiality" />
            <Paragraph>
              All information you share with LexOS++ in the context of an attorney-client relationship is subject to
              attorney-client privilege and our strict professional duty of confidentiality under the applicable Rules of
              Professional Conduct. We will not disclose your confidential information to third parties except as permitted
              by law, required by court order, or with your informed, written consent.
            </Paragraph>

            <SectionHeading id="intellectual-property" number="06" title="Intellectual Property" />
            <Paragraph>
              All content on the LexOS++ website — including text, articles, graphics, logos, and software — is the property
              of LexOS++ or its content suppliers and is protected by applicable copyright and trademark laws.
            </Paragraph>
            <Paragraph>
              Work product created by the Firm specifically for your matter (e.g., briefs, contracts, legal memoranda) shall,
              upon full payment of all fees due, be your property. General legal knowledge, methodologies, precedents, and
              templates remain the intellectual property of the Firm.
            </Paragraph>

            <SectionHeading id="disclaimer" number="07" title="Disclaimers" />
            <Paragraph>
              The information published on this website is provided for general informational purposes only and does{" "}
              <strong className="text-foreground">not</strong> constitute legal advice. Laws vary by jurisdiction and change
              frequently; information provided on this site may not reflect the current state of the law in your jurisdiction.
            </Paragraph>
            <div className="p-4 rounded-xl bg-muted/50 border border-border mb-4 text-sm text-muted-foreground uppercase tracking-wide">
              The website and client portal are provided "as is" and "as available" without warranty of any kind, express or
              implied. Past case results do not guarantee or predict similar outcomes in future matters.
            </div>

            <SectionHeading id="limitation" number="08" title="Limitation of Liability" />
            <Paragraph>
              To the maximum extent permitted by applicable law, LexOS++ and its partners, associates, and employees shall
              not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of
              the website, portal, or any legal services provided.
            </Paragraph>
            <Paragraph>
              Nothing in these Terms limits our liability for professional malpractice claims, which are governed by applicable
              professional liability insurance requirements and state bar rules.
            </Paragraph>

            <SectionHeading id="termination" number="09" title="Termination of Services" />
            <Paragraph>
              Either party may terminate the attorney-client relationship in accordance with the terms of your engagement letter
              and applicable Rules of Professional Conduct. The Firm may withdraw from representation for cause upon reasonable
              notice and subject to court approval where required.
            </Paragraph>
            <Paragraph>
              Upon termination, your portal access will be maintained for a period of 90 days to allow document retrieval,
              after which your account may be deactivated.
            </Paragraph>

            <SectionHeading id="governing-law" number="10" title="Governing Law & Dispute Resolution" />
            <Paragraph>
              These Terms shall be governed by and construed in accordance with the laws of the{" "}
              <strong className="text-foreground">State of New York</strong>, without regard to its conflict of law principles.
            </Paragraph>
            <Paragraph>
              Any dispute that cannot be resolved through good-faith negotiation shall be subject to mandatory mediation before
              any litigation. If mediation is unsuccessful, disputes shall be resolved exclusively in the state or federal courts
              located in New York County, New York, and you consent to the personal jurisdiction of such courts.
            </Paragraph>

            <SectionHeading id="contact" number="11" title="Questions & Contact" />
            <Paragraph>If you have any questions about these Terms of Engagement, please contact our General Counsel:</Paragraph>
            <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card w-fit mt-4">
              <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">General Counsel</p>
                <a href="mailto:legal@lexosplus.com" className="text-sm text-primary hover:underline">legal@lexosplus.com</a>
              </div>
            </div>

          </article>
        </div>
      </div>

      <CTASection />
    </main>
  )
}
