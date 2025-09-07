import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Palette, Zap, Target, Sparkles, Triangle, Circle, Square, Minus } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-gradient min-h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden">
      {/* Animated Background Graphics */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Brand Icons */}
        <motion.div
          className="absolute top-20 left-10 text-accent/40"
          animate={{ 
            y: [0, -20, 0], 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1] 
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          <Palette className="w-16 h-16" />
        </motion.div>

        <motion.div
          className="absolute top-40 right-16 text-supporting/40"
          animate={{ 
            y: [0, 15, -10, 0], 
            rotate: [0, -8, 8, 0],
            scale: [1, 0.9, 1.2, 1] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1 
          }}
        >
          <Target className="w-12 h-12" />
        </motion.div>

        <motion.div
          className="absolute bottom-32 left-20 text-primary/40"
          animate={{ 
            y: [0, -25, 10, 0], 
            rotate: [0, 15, -10, 0] 
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2 
          }}
        >
          <Zap className="w-20 h-20" />
        </motion.div>

        <motion.div
          className="absolute top-60 right-32 text-accent/40"
          animate={{ 
            y: [0, 12, -8, 0], 
            rotate: [0, -12, 12, 0],
            scale: [1, 1.3, 0.8, 1] 
          }}
          transition={{ 
            duration: 7, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 0.5 
          }}
        >
          <Sparkles className="w-14 h-14" />
        </motion.div>

        {/* Geometric Shapes */}
        <motion.div
          className="absolute top-32 right-10 text-supporting/40"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1] 
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          <Triangle className="w-24 h-24" />
        </motion.div>

        <motion.div
          className="absolute bottom-40 right-8 text-primary/40"
          animate={{ 
            y: [0, -30, 0],
            scale: [1, 0.7, 1.1, 1] 
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 3 
          }}
        >
          <Circle className="w-18 h-18" />
        </motion.div>

        <motion.div
          className="absolute top-16 left-1/3 text-accent/40"
          animate={{ 
            rotate: [0, 45, -45, 0],
            y: [0, 20, -15, 0] 
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1.5 
          }}
        >
          <Square className="w-16 h-16" />
        </motion.div>

        {/* Lines and Additional Shapes */}
        <motion.div
          className="absolute top-24 right-1/4 text-primary/40"
          animate={{ 
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 1.2, 1] 
          }}
          transition={{ 
            duration: 14, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1 
          }}
        >
          <Minus className="w-20 h-20" />
        </motion.div>

        <motion.div
          className="absolute bottom-20 right-1/3 text-supporting/40"
          animate={{ 
            rotate: [0, -45, 45, 0],
            y: [0, -15, 15, 0] 
          }}
          transition={{ 
            duration: 11, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2.5 
          }}
        >
          <div className="w-16 h-1 bg-current"></div>
        </motion.div>

        <motion.div
          className="absolute top-1/3 left-16 text-accent/40"
          animate={{ 
            rotate: [0, 180],
            scale: [1, 0.8, 1.1, 1] 
          }}
          transition={{ 
            duration: 13, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 3.5 
          }}
        >
          <div className="w-1 h-12 bg-current"></div>
        </motion.div>

        {/* Floating Typography Elements */}
        <motion.div
          className="absolute bottom-20 left-8 font-montserrat font-black text-6xl text-supporting/40 select-none"
          animate={{ 
            y: [0, -40, 20, 0],
            rotate: [0, 3, -3, 0] 
          }}
          transition={{ 
            duration: 16, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2.5 
          }}
        >
          &
        </motion.div>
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
