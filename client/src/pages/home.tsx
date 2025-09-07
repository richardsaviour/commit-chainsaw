import { Navigation } from "@/components/layout/navigation";
import { HeroSection } from "@/components/sections/hero";
import { ManifestoSection } from "@/components/sections/manifesto";
import { ServicesSection } from "@/components/sections/services";
import { ApproachSection } from "@/components/sections/approach";
import { StoriesSection } from "@/components/sections/stories";
import { CTASection } from "@/components/sections/cta";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ManifestoSection />
      <ServicesSection />
      <ApproachSection />
      <StoriesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
