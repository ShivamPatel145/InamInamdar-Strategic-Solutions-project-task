import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/marketing/header"
import { Footer } from "@/components/marketing/footer"
import { CTASection } from "@/components/marketing/cta-section"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { 
  ChevronRight, 
  UserRound, 
  Heart, 
  Scale, 
  Briefcase, 
  FileText, 
  Globe,
  CheckCircle
} from "lucide-react"

export const metadata: Metadata = {
  title: "Practice Areas | LexOS++",
  description: "Explore our comprehensive legal services including personal injury, family law, criminal defense, business law, estate planning, and immigration law.",
}

const practiceAreas = [
  {
    id: "personal-injury",
    title: "Personal Injury",
    icon: UserRound,
    description: "We fight aggressively to secure maximum compensation for accident victims and their families.",
    longDescription: "Our personal injury attorneys have recovered over $500 million for injured clients. We handle car accidents, truck accidents, motorcycle accidents, slip and falls, medical malpractice, wrongful death, and more. We work on a contingency fee basis, meaning you pay nothing unless we win your case.",
    services: [
      "Car & Truck Accidents",
      "Motorcycle Accidents",
      "Medical Malpractice",
      "Slip and Fall Injuries",
      "Wrongful Death Claims",
      "Product Liability",
      "Workplace Injuries",
      "Brain & Spinal Injuries",
    ],
    stats: { value: "$500M+", label: "Recovered for Clients" },
  },
  {
    id: "family-law",
    title: "Family Law",
    icon: Heart,
    description: "Compassionate legal guidance through life&apos;s most challenging family transitions.",
    longDescription: "Our family law team understands that family matters require sensitivity and discretion. We provide strategic counsel while protecting your interests and those of your children. Our attorneys are skilled negotiators and, when necessary, aggressive litigators.",
    services: [
      "Divorce & Separation",
      "Child Custody & Support",
      "Alimony & Spousal Support",
      "Prenuptial Agreements",
      "Domestic Violence Protection",
      "Adoption Services",
      "Paternity Cases",
      "Modification of Orders",
    ],
    stats: { value: "2,000+", label: "Families Helped" },
  },
  {
    id: "criminal-defense",
    title: "Criminal Defense",
    icon: Scale,
    description: "Aggressive defense of your rights and freedom. Available 24/7 for emergencies.",
    longDescription: "When your freedom is at stake, you need experienced criminal defense attorneys who know the system inside and out. Our team includes former prosecutors who understand both sides. We handle everything from misdemeanors to serious felonies with the same dedication to protecting your rights.",
    services: [
      "DUI/DWI Defense",
      "Drug Crimes",
      "Assault & Battery",
      "Theft & Fraud",
      "White Collar Crimes",
      "Federal Crimes",
      "Expungements",
      "Probation Violations",
    ],
    stats: { value: "95%", label: "Case Dismissal Rate" },
  },
  {
    id: "business-law",
    title: "Business Law",
    icon: Briefcase,
    description: "Strategic legal counsel for corporations, startups, and entrepreneurs.",
    longDescription: "From formation to exit strategy, our business law team provides comprehensive legal support for companies of all sizes. We help you navigate complex regulations, negotiate contracts, protect intellectual property, and resolve disputes efficiently.",
    services: [
      "Business Formation",
      "Contract Drafting & Review",
      "Mergers & Acquisitions",
      "Intellectual Property",
      "Employment Law",
      "Commercial Litigation",
      "Real Estate Transactions",
      "Regulatory Compliance",
    ],
    stats: { value: "500+", label: "Businesses Served" },
  },
  {
    id: "estate-planning",
    title: "Estate Planning",
    icon: FileText,
    description: "Protect your legacy with comprehensive wills, trusts, and asset protection.",
    longDescription: "Proper estate planning ensures your wishes are honored and your loved ones are protected. Our estate planning attorneys create customized plans that minimize taxes, avoid probate, and provide for your family&apos;s future security.",
    services: [
      "Wills & Living Wills",
      "Revocable & Irrevocable Trusts",
      "Power of Attorney",
      "Healthcare Directives",
      "Probate Administration",
      "Trust Administration",
      "Asset Protection",
      "Charitable Planning",
    ],
    stats: { value: "$2B+", label: "In Assets Protected" },
  },
  {
    id: "immigration",
    title: "Immigration",
    icon: Globe,
    description: "Expert guidance through visa applications, citizenship, and immigration matters.",
    longDescription: "Navigating the U.S. immigration system requires experienced guidance. Our immigration attorneys help individuals, families, and businesses with all immigration matters, from visa applications to deportation defense.",
    services: [
      "Family-Based Immigration",
      "Employment Visas (H-1B, L-1)",
      "Green Card Applications",
      "Naturalization & Citizenship",
      "Deportation Defense",
      "Asylum Applications",
      "DACA Renewals",
      "Business Immigration",
    ],
    stats: { value: "98%", label: "Visa Approval Rate" },
  },
]

const faqs = [
  {
    question: "How much does a consultation cost?",
    answer: "We offer free initial consultations for most practice areas. During this meeting, we&apos;ll discuss your case, explain your options, and answer any questions you have. There&apos;s no obligation to hire us.",
  },
  {
    question: "Do you work on contingency fees?",
    answer: "For personal injury cases, we work on a contingency fee basis, meaning you pay nothing unless we win your case. For other practice areas, we offer various fee arrangements including hourly rates, flat fees, and retainer agreements.",
  },
  {
    question: "How long will my case take?",
    answer: "Case timelines vary depending on the complexity of your matter, the court&apos;s schedule, and whether the case settles or goes to trial. During your consultation, we&apos;ll provide a realistic timeline based on your specific situation.",
  },
  {
    question: "Will my case go to trial?",
    answer: "Most cases settle before trial. However, we prepare every case as if it will go to trial, which often leads to better settlement offers. If your case does go to trial, our experienced litigators will represent you aggressively.",
  },
  {
    question: "Can I switch attorneys if I already have one?",
    answer: "Yes, you have the right to change attorneys at any time. If you&apos;re unhappy with your current representation, we can help you understand the process of transitioning your case to our firm.",
  },
  {
    question: "What should I bring to my consultation?",
    answer: "Bring any relevant documents such as police reports, medical records, contracts, court papers, or correspondence related to your case. The more information you provide, the better we can evaluate your situation.",
  },
]

export default function PracticeAreasPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary py-16 sm:py-24" aria-labelledby="practice-areas-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 
                id="practice-areas-heading" 
                className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl"
              >
                Practice Areas
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
                Comprehensive legal services tailored to your unique needs. 
                Our experienced attorneys provide strategic counsel across a wide range of practice areas.
              </p>
            </div>
          </div>
        </section>

        {/* Practice Areas Detail */}
        <section className="py-16 sm:py-24" aria-label="Practice areas details">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {practiceAreas.map((area, index) => (
                <article 
                  key={area.id}
                  id={area.id}
                  className={`scroll-mt-24 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
                >
                  <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
                    {/* Content */}
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <area.icon className="h-7 w-7" aria-hidden="true" />
                        </div>
                        <div>
                          <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                            {area.title}
                          </h2>
                          <p className="text-sm text-muted-foreground">{area.stats.value} {area.stats.label}</p>
                        </div>
                      </div>

                      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                        {area.longDescription}
                      </p>

                      <Button asChild className="mt-8 min-h-[48px]">
                        <Link href="/consultation" className="flex items-center gap-2">
                          Schedule a Consultation
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>

                    {/* Services List */}
                    <div className={`rounded-2xl bg-secondary/50 p-6 sm:p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <h3 className="text-lg font-semibold text-foreground mb-4">Services We Offer</h3>
                      <ul className="grid gap-3 sm:grid-cols-2" role="list">
                        {area.services.map((service) => (
                          <li key={service} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" aria-hidden="true" />
                            <span className="text-muted-foreground">{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {index < practiceAreas.length - 1 && (
                    <hr className="mt-16 border-border" />
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-secondary/30 py-16 sm:py-24" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 
                id="faq-heading" 
                className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Get answers to common questions about our legal services.
              </p>
            </div>

            <Accordion type="single" collapsible className="mt-12">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-foreground hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
