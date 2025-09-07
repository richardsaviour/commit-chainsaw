import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-gradient min-h-[80vh] md:min-h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden">
      {/* Orange Particle Grid Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="particle-grid"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-montserrat font-black text-4xl md:text-6xl lg:text-7xl text-primary mb-8 leading-tight">
            We Don't Build Brands.
            <span className="block text-gradient">We Birth Movements.</span>
          </h1>
          <p className="font-sans text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
            The Tribe of Richard isn't your typical agency. We're a collective of visionaries, storytellers, and rebels who believe every brand has the power to change the world. We don't just create—we transform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('cta')}
              className="bg-accent text-accent-foreground px-8 py-4 text-lg font-montserrat font-semibold hover:bg-accent/90 transition-all hover-lift"
              data-testid="button-build-together"
            >
              Let's Build Together
            </Button>
            <Button 
              onClick={() => scrollToSection('approach')}
              variant="outline" 
              className="border-2 border-primary text-primary px-8 py-4 text-lg font-montserrat font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
              data-testid="button-discover-process"
            >
              Discover Our Process
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
