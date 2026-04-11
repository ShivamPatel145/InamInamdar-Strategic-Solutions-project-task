import { Hero } from "@/components/marketing/hero";
import { SuccessMetrics } from "@/components/marketing/success-metrics";

export default function HomePage() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />
      <SuccessMetrics />
    </main>
  );
}
