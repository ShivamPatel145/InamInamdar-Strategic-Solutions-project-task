import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, MessageSquare, FileQuestion } from "lucide-react";

// FAQ Data organized by category - sourced from real intake scenarios
const faqCategories = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: FileQuestion,
    faqs: [
      {
        question: "How do I schedule an initial consultation?",
        answer:
          "You can schedule a consultation through our online booking system by clicking 'Book Consultation' on any page, calling our office at 1-800-555-0199, or completing the contact form. Initial consultations are confidential and help us understand your legal needs. We typically respond within 24 hours to schedule a convenient time.",
      },
      {
        question: "What should I bring to my first meeting with an attorney?",
        answer:
          "Please bring any documents related to your case, including contracts, correspondence, police reports, medical records, photographs, or other evidence. Also bring a valid ID, a list of questions you want answered, and a timeline of events. The more information you provide, the better we can evaluate your situation.",
      },
      {
        question: "Do you offer free consultations?",
        answer:
          "Yes, we offer free initial consultations for personal injury, criminal defense, and family law matters. During this meeting, we will discuss your situation, explain your legal options, and outline potential strategies. There is no obligation to hire us after the consultation.",
      },
      {
        question: "Can I speak with an attorney before hiring your firm?",
        answer:
          "Absolutely. We believe it is important for you to feel comfortable with your attorney before making any commitments. During your initial consultation, you will meet directly with an attorney who can answer your questions and help you understand the legal process ahead.",
      },
    ],
  },
  {
    id: "fees-payments",
    title: "Fees & Payments",
    icon: MessageSquare,
    faqs: [
      {
        question: "How much does it cost to hire an attorney?",
        answer:
          "Legal fees vary depending on the type of case and its complexity. Personal injury cases are typically handled on a contingency fee basis, meaning you pay nothing unless we win. For other matters, we offer hourly rates, flat fees, or payment plans. We provide transparent fee structures during your initial consultation.",
      },
      {
        question: "What is a contingency fee?",
        answer:
          "A contingency fee means you do not pay attorney fees unless we successfully recover compensation for you. Our fee is a percentage of the settlement or verdict, typically 33.3% for cases settled before trial. This arrangement allows anyone to access quality legal representation regardless of their financial situation.",
      },
      {
        question: "Do you offer payment plans?",
        answer:
          "Yes, we offer flexible payment plans for many types of cases. We understand that legal expenses can be a concern, and we work with clients to create manageable payment schedules. Discuss your situation with us during the initial consultation, and we will find a solution that works for you.",
      },
      {
        question: "Are there any upfront costs?",
        answer:
          "For contingency fee cases like personal injury, there are no upfront costs. For other case types, we may require a retainer fee, which is an advance payment applied toward future work. We will clearly explain all costs before you decide to proceed.",
      },
    ],
  },
  {
    id: "case-process",
    title: "The Legal Process",
    icon: Phone,
    faqs: [
      {
        question: "How long will my case take?",
        answer:
          "Case duration varies significantly based on complexity, court schedules, and whether settlement negotiations are successful. Simple cases may resolve in a few months, while complex litigation can take 1-3 years. We will provide a realistic timeline estimate during your consultation and keep you informed throughout the process.",
      },
      {
        question: "Will I have to go to court?",
        answer:
          "Not necessarily. Many cases settle through negotiation or mediation without ever going to trial. However, we prepare every case as if it will go to court to ensure we are ready for any outcome. If trial becomes necessary, we will thoroughly prepare you for what to expect.",
      },
      {
        question: "How will I be kept informed about my case?",
        answer:
          "We prioritize client communication. You will have access to our Client Portal where you can view case updates, documents, and upcoming deadlines. Your attorney will also provide regular status updates and is available to answer questions. We return calls within 24 hours.",
      },
      {
        question: "What happens if I am not satisfied with my attorney?",
        answer:
          "Your satisfaction is important to us. If you have concerns about your representation, please discuss them with your attorney or our managing partner immediately. We will work to address your concerns. Clients have the right to change attorneys at any time, though this may affect case strategy and costs.",
      },
    ],
  },
  {
    id: "specific-cases",
    title: "Specific Case Types",
    icon: FileQuestion,
    faqs: [
      {
        question: "I was in a car accident. What should I do first?",
        answer:
          "First, seek medical attention even if you feel fine, as some injuries appear later. Document the accident scene with photos, get contact information from witnesses, and file a police report. Do not admit fault or discuss the accident with insurance companies before consulting an attorney. Contact us as soon as possible to protect your rights.",
      },
      {
        question: "How do I know if I have a personal injury case?",
        answer:
          "You may have a case if you were injured due to someone else&apos;s negligence. This includes car accidents, slip and falls, medical malpractice, defective products, or workplace injuries. We evaluate factors like liability, the extent of your injuries, and available insurance coverage during your free consultation.",
      },
      {
        question: "What are my rights if I am arrested?",
        answer:
          "You have the right to remain silent, the right to an attorney, and the right to a fair trial. Do not answer questions or sign anything without an attorney present. You should contact a criminal defense attorney immediately. Time is critical in criminal cases to preserve evidence and protect your rights.",
      },
      {
        question: "How is property divided in a divorce?",
        answer:
          "Property division depends on state laws and whether assets are considered marital or separate property. Courts typically aim for equitable distribution, which means fair but not necessarily equal. Factors include marriage length, each spouse&apos;s contributions, and future needs. We help protect your interests throughout this process.",
      },
    ],
  },
  {
    id: "client-portal",
    title: "Client Portal & Technology",
    icon: MessageSquare,
    faqs: [
      {
        question: "How do I access the Client Portal?",
        answer:
          "After becoming a client, you will receive login credentials via email. Visit our website and click 'Client Portal' in the navigation menu. The portal allows you to view case documents, track deadlines, communicate securely with your legal team, and make payments online.",
      },
      {
        question: "Is my information secure in the Client Portal?",
        answer:
          "Yes, we use bank-level encryption and security measures to protect your data. Our portal complies with legal industry standards for confidentiality and data protection. All communications through the portal are privileged and protected by attorney-client confidentiality.",
      },
      {
        question: "Can I sign documents electronically?",
        answer:
          "Yes, our platform supports secure electronic signatures that are legally binding. You can review and sign documents from any device without visiting our office. This saves time and allows for faster case progression while maintaining full legal validity.",
      },
    ],
  },
];

// Generate FAQ Schema Markup for SEO
function generateFAQSchema() {
  const allFaqs = faqCategories.flatMap((category) =>
    category.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  );

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs,
  };
}

export const metadata: Metadata = {
  title: "Frequently Asked Questions | LexOS++ Legal Services",
  description:
    "Find answers to common legal questions about consultations, fees, case processes, and working with our attorneys. Get the information you need to make informed decisions.",
  keywords: [
    "legal FAQ",
    "attorney questions",
    "law firm FAQ",
    "legal fees",
    "consultation questions",
  ],
};

export default function FAQPage() {
  const faqSchema = generateFAQSchema();

  return (
    <>
      {/* JSON-LD Schema Markup */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
                Frequently Asked Questions
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 leading-relaxed">
                Get answers to common questions about our legal services, fees,
                and processes. Cannot find what you are looking for? Contact us
                directly.
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="lg:grid lg:grid-cols-4 lg:gap-12">
            {/* Sidebar Navigation */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                  Jump to Section
                </h2>
                <nav className="space-y-2" aria-label="FAQ categories">
                  {faqCategories.map((category) => (
                    <a
                      key={category.id}
                      href={`#${category.id}`}
                      className="flex items-center gap-2 p-3 rounded-lg hover:bg-muted transition-colors text-sm min-h-[44px]"
                    >
                      <category.icon
                        className="h-4 w-4 text-primary"
                        aria-hidden="true"
                      />
                      {category.title}
                    </a>
                  ))}
                </nav>

                {/* Contact CTA */}
                <Card className="mt-8 bg-primary text-primary-foreground">
                  <CardHeader>
                    <CardTitle className="text-lg font-serif">
                      Still Have Questions?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-primary-foreground/80 mb-4">
                      Our team is ready to help with your specific situation.
                    </p>
                    <Button
                      asChild
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 min-h-[44px]"
                    >
                      <Link href="/contact">Contact Us</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </aside>

            {/* FAQ Content */}
            <div className="lg:col-span-3">
              {faqCategories.map((category) => (
                <section
                  key={category.id}
                  id={category.id}
                  className="mb-12 scroll-mt-24"
                  aria-labelledby={`${category.id}-heading`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <category.icon
                        className="h-5 w-5 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <h2
                      id={`${category.id}-heading`}
                      className="text-2xl font-serif font-bold text-foreground"
                    >
                      {category.title}
                    </h2>
                  </div>

                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`${category.id}-${index}`}
                        className="border rounded-lg px-6 data-[state=open]:bg-muted/30"
                      >
                        <AccordionTrigger className="text-left font-medium hover:no-underline py-4 min-h-[44px]">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </section>
              ))}

              {/* Bottom CTA */}
              <Card className="mt-12 border-2">
                <CardContent className="p-8 text-center">
                  <h2 className="text-2xl font-serif font-bold mb-4">
                    Ready to Discuss Your Case?
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                    Schedule a free consultation with one of our experienced
                    attorneys to discuss your legal needs and explore your
                    options.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      asChild
                      className="bg-primary text-primary-foreground min-h-[44px]"
                    >
                      <Link
                        href="/consultation"
                        className="flex items-center gap-2"
                      >
                        Book Free Consultation
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild className="min-h-[44px]">
                      <a
                        href="tel:+1-800-555-0199"
                        className="flex items-center gap-2"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call 1-800-555-0199
                      </a>
                    </Button>
                  </div>

                  {/* Legal Disclaimer */}
                  <p className="mt-6 text-xs text-muted-foreground">
                    <strong>No Attorney-Client Relationship:</strong> The
                    information provided on this page is for general
                    informational purposes only and does not constitute legal
                    advice or create an attorney-client relationship.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
