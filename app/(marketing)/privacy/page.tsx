import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/marketing/page-hero"
import { CTASection } from "@/components/marketing/cta-section"
import { Shield, Mail, Phone } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy | LexOS++",
  description:
    "Learn how LexOS++ collects, uses, and protects your personal information in accordance with applicable privacy laws.",
}

const tocItems = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use", label: "How We Use Your Information" },
  { id: "disclosure", label: "Disclosure of Information" },
  { id: "data-security", label: "Data Security" },
  { id: "attorney-client-privilege", label: "Attorney-Client Privilege" },
  { id: "cookies", label: "Cookies & Tracking" },
  { id: "your-rights", label: "Your Rights" },
  { id: "children", label: "Children's Privacy" },
  { id: "changes", label: "Changes to This Policy" },
  { id: "contact", label: "Contact Us" },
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

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 min-h-screen bg-background">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Last updated: April 12, 2026. LexOS++ is committed to protecting your privacy and handling your personal information with the utmost care and discretion."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24 pt-10">
        <div className="lg:grid lg:grid-cols-4 lg:gap-16">

          {/* Sticky TOC */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1" aria-label="Privacy policy sections">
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

            {/* Privilege Notice */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20 mb-8">
              <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Attorney-Client Privilege Notice</p>
                <p className="text-sm text-muted-foreground">Communications through the LexOS++ portal are protected by attorney-client privilege and are not subject to disclosure without your express consent.</p>
              </div>
            </div>

            <SectionHeading id="introduction" number="01" title="Introduction" />
            <Paragraph>LexOS++ ("the Firm," "we," "our," or "us") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at <strong className="text-foreground">lexosplus.com</strong> or use our secure client portal.</Paragraph>
            <Paragraph>By accessing or using our services, you acknowledge that you have read, understood, and agree to be bound by the terms of this Privacy Policy. If you do not agree with its terms, please discontinue use of our website and services.</Paragraph>

            <SectionHeading id="information-we-collect" number="02" title="Information We Collect" />
            <SubHeading>Information You Provide Directly</SubHeading>
            <BulletList items={[
              { label: "Contact Information", text: "Name, email address, phone number, and mailing address when you contact us or submit an inquiry form." },
              { label: "Account Information", text: "Username, password, and profile details when you create a client portal account." },
              { label: "Case Information", text: "Details about your legal matter, documents you upload, and communications within the portal." },
              { label: "Payment Information", text: "Billing address and payment details processed through our secure, PCI-compliant payment processor." },
            ]} />
            <SubHeading>Information Collected Automatically</SubHeading>
            <BulletList items={[
              { label: "Usage Data", text: "Pages visited, time spent on site, referring URLs, browser type, and operating system." },
              { label: "Device Information", text: "IP address, device identifiers, and browser fingerprint data used for security purposes." },
              { label: "Cookies", text: "Session cookies to maintain your login state, and analytics cookies to improve our services (see Section 7)." },
            ]} />

            <SectionHeading id="how-we-use" number="03" title="How We Use Your Information" />
            <Paragraph>We use your personal information for the following purposes:</Paragraph>
            <BulletList items={[
              { text: "To provide, operate, and maintain the LexOS++ client portal and legal services." },
              { text: "To respond to your inquiries, schedule consultations, and communicate about your legal matter." },
              { text: "To process payments and manage billing for legal services rendered." },
              { text: "To send administrative notifications, case updates, and appointment reminders." },
              { text: "To improve the functionality and user experience of our website and portal." },
              { text: "To detect, prevent, and address security incidents, fraud, and illegal activity." },
              { text: "To comply with applicable legal obligations, court orders, and professional ethics rules." },
            ]} />
            <div className="my-4 p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
              <p className="text-sm text-foreground font-semibold">We will <span className="text-emerald-600 dark:text-emerald-400">never</span> sell, rent, or lease your personal information to third parties for marketing purposes.</p>
            </div>

            <SectionHeading id="disclosure" number="04" title="Disclosure of Information" />
            <Paragraph>We may share your information in the following limited circumstances:</Paragraph>
            <BulletList items={[
              { label: "Service Providers", text: "Trusted vendors who assist in delivering our services (e.g., cloud hosting, payment processing, email delivery), bound by strict confidentiality agreements." },
              { label: "Legal Requirements", text: "When required by law, court order, subpoena, or other governmental authority, and only to the extent legally required." },
              { label: "Professional Co-Counsel", text: "With your express written consent, when co-counsel or expert witnesses need access to information relevant to your matter." },
              { label: "Business Transfers", text: "In the event of a merger, acquisition, or sale of firm assets, subject to the same privacy protections." },
              { label: "Emergency Situations", text: "Where disclosure is necessary to protect the vital interests of you or another person." },
            ]} />

            <SectionHeading id="data-security" number="05" title="Data Security" />
            <Paragraph>We implement industry-leading security measures to protect your personal information:</Paragraph>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                { label: "Encryption", text: "TLS 1.3 in transit, AES-256 at rest." },
                { label: "Access Controls", text: "Role-based access to case information." },
                { label: "Audit Logging", text: "All portal access is logged and audited." },
                { label: "Multi-Factor Auth", text: "MFA required for all portal accounts." },
                { label: "SOC 2 Compliance", text: "Infrastructure partners hold SOC 2 Type II." },
                { label: "Breach Response", text: "Notification within legally required timeframes." },
              ].map((item) => (
                <div key={item.label} className="p-4 rounded-xl border border-border bg-card">
                  <p className="text-sm font-semibold text-foreground mb-1">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>

            <SectionHeading id="attorney-client-privilege" number="06" title="Attorney-Client Privilege & Confidentiality" />
            <Paragraph>All communications between you and our attorneys through the LexOS++ portal are protected by attorney-client privilege to the fullest extent provided by law. We maintain strict professional confidentiality obligations under the applicable Rules of Professional Conduct.</Paragraph>
            <Paragraph>Submitting information through our public contact form or case evaluation tool does <strong className="text-foreground">not</strong> establish an attorney-client relationship. A formal relationship is only created upon execution of a signed engagement agreement.</Paragraph>

            <SectionHeading id="cookies" number="07" title="Cookies & Tracking Technologies" />
            <BulletList items={[
              { label: "Essential Cookies", text: "Required for the portal to function. They maintain your session and authentication state. These cannot be disabled." },
              { label: "Analytics Cookies", text: "Used to understand how visitors interact with our website (Google Analytics with IP anonymization). You may opt out via your browser settings." },
              { label: "Preference Cookies", text: "Remember your settings, such as dark/light mode preference." },
            ]} />
            <Paragraph>We do not use advertising or cross-site tracking cookies. You can control cookie settings through your browser preferences at any time.</Paragraph>

            <SectionHeading id="your-rights" number="08" title="Your Privacy Rights" />
            <Paragraph>Depending on your jurisdiction, you may have the following rights regarding your personal information:</Paragraph>
            <BulletList items={[
              { label: "Access", text: "Request a copy of the personal information we hold about you." },
              { label: "Correction", text: "Request correction of inaccurate or incomplete information." },
              { label: "Deletion", text: "Request deletion of your personal information, subject to our legal retention obligations." },
              { label: "Portability", text: "Request your data in a structured, machine-readable format." },
              { label: "Objection", text: "Object to certain types of processing, including direct marketing." },
              { label: "Withdrawal of Consent", text: "Where processing is based on consent, withdraw it at any time." },
            ]} />
            <Paragraph>California residents may have additional rights under the CCPA/CPRA. To exercise any of these rights, contact our Privacy Officer at <strong className="text-foreground">privacy@lexosplus.com</strong>.</Paragraph>

            <SectionHeading id="children" number="09" title="Children's Privacy" />
            <Paragraph>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a minor, please contact us immediately.</Paragraph>

            <SectionHeading id="changes" number="10" title="Changes to This Policy" />
            <Paragraph>We may update this Privacy Policy from time to time. We will notify registered portal users of material changes via email and will post the updated policy with a revised "Last Updated" date. Your continued use of our services after notification constitutes acceptance of the updated policy.</Paragraph>

            <SectionHeading id="contact" number="11" title="Contact Us" />
            <Paragraph>If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Privacy Officer:</Paragraph>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Email</p>
                  <a href="mailto:privacy@lexosplus.com" className="text-sm text-primary hover:underline">privacy@lexosplus.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Phone</p>
                  <a href="tel:+18005550199" className="text-sm text-primary hover:underline">1-800-555-0199</a>
                </div>
              </div>
            </div>

          </article>
        </div>
      </div>

      <CTASection />
    </main>
  )
}
