import { FeatureGrid } from "@/components/landing/feature-grid";
import { HeroSection } from "@/components/landing/hero";
import { SampleDashboardSection } from "@/components/landing/sample-dashboard";
import { TestimonialsSection } from "@/components/landing/testimonials";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <FeatureGrid />
      <SampleDashboardSection />
      <TestimonialsSection />
      <SiteFooter />
    </main>
  );
}
