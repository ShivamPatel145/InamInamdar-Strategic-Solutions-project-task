import { ContentPageShell } from "@/components/marketing/content-page-shell";

export default function ConsultationPage() {
  return (
    <ContentPageShell
      title="Book a Free Consultation"
      description="Share your matter details and our legal team will follow up with a confidential intake call. No attorney-client relationship is formed until a signed engagement agreement is in place."
      ctaHref="/contact"
      ctaLabel="Start Intake"
    />
  );
}
