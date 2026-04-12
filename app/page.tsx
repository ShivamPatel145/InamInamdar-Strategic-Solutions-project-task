import { Header } from "@/components/marketing/header"
import { Hero } from "@/components/marketing/hero"
import { Certifications } from "@/components/marketing/certifications"
import { Insights } from "@/components/marketing/insights"
import { AttorneysPreview } from "@/components/marketing/attorneys-preview"
import { SuccessMetrics } from "@/components/marketing/success-metrics"
import { PracticeAreasSummary } from "@/components/marketing/practice-areas-summary"
import { CaseVerdicts } from "@/components/marketing/case-verdicts"
import { Testimonials } from "@/components/marketing/testimonials"
import { CTASection } from "@/components/marketing/cta-section"
import { Footer } from "@/components/marketing/footer"
import { CaseAssistant } from "@/components/ai/case-assistant"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <SuccessMetrics />
        <PracticeAreasSummary />
        <CaseVerdicts />
        <AttorneysPreview />
        <Insights />
        <Testimonials />
        <Certifications />
        <CTASection />
      </main>
      <Footer />
      <CaseAssistant />
    </div>
  )
}

