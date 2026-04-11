import { ContentPageShell } from "@/components/marketing/content-page-shell";

export default function AboutPage() {
  return (
    <ContentPageShell
      title="About LexOS++"
      description="We build trust-first legal technology for modern firms. Our platform combines case operations, billing, client communication, and AI workflows in a single secure experience."
      ctaHref="/consultation"
      ctaLabel="Schedule Consultation"
    />
  );
}
