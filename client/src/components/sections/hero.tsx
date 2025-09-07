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
    <section className="hero-gradient py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Orange Particle Grid Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="particle-grid"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          className="text-center lg:text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-montserrat font-black text-4xl md:text-5xl lg:text-6xl text-primary mb-6 leading-tight">
            We Don't Build Brands.
            <span className="block text-gradient">We Birth Movements.</span>
          </h1>
          <p className="font-sans text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            The Tribe of Richard isn't your typical agency. We're a collective of visionaries, storytellers, and rebels who believe every brand has the power to change the world. We don't just create—we transform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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

        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=800" 
            alt="Creative team collaborating on brand strategy with design materials and digital devices in modern workspace" 
            className="rounded-xl shadow-2xl w-full h-auto object-cover"
            data-testid="img-hero-creative-workspace"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-xl"></div>
        </motion.div>
      </div>
    </section>
  );
}
