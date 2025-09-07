import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 bg-muted" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-montserrat font-bold text-3xl md:text-5xl text-primary mb-6">
            Transformations, Not Services
          </h2>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto">
            We don't just deliver projects—we deliver outcomes. Each offering is designed to elevate your brand from where it is to where it needs to be.
          </p>
        </motion.div>

        {/* Brand Renaissance */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=800" 
              alt="Creative team collaborating in modern workspace" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-brand-renaissance"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <h3 className="font-montserrat font-bold text-2xl md:text-3xl text-primary mb-6">
              Brand Renaissance
            </h3>
            <p className="font-serif text-lg text-muted-foreground mb-6 leading-relaxed">
              From forgotten to unforgettable. We don't just rebrand—we resurrect, reimagine, and revolutionize how the world sees your business.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Complete brand identity transformation",
                "Market positioning that cuts through noise",
                "Visual language that speaks volumes"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <Check className="w-6 h-6 text-accent mr-3 mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Button 
              onClick={() => scrollToSection('cta')}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-montserrat font-semibold"
              data-testid="button-start-renaissance"
            >
              Start Your Renaissance
            </Button>
          </motion.div>
        </div>

        {/* Digital Ecosystem */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div 
            className="lg:order-2"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=800" 
              alt="Modern office with strategy boards and design materials" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-digital-ecosystem"
            />
          </motion.div>
          <motion.div 
            className="lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
          >
            <h3 className="font-montserrat font-bold text-2xl md:text-3xl text-primary mb-6">
              Digital Ecosystem Design
            </h3>
            <p className="font-serif text-lg text-muted-foreground mb-6 leading-relaxed">
              Your website isn't just a digital brochure—it's your brand's home, your conversion engine, your competitive advantage rolled into one powerful experience.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { title: "Conversion-Focused", desc: "Every pixel serves a purpose" },
                { title: "Mobile-First", desc: "Beautiful on every device" },
                { title: "Lightning Fast", desc: "Speed that converts" },
                { title: "Story-Driven", desc: "Narratives that compel" }
              ].map((item, index) => (
                <div key={index} className="bg-background p-4 rounded-lg border border-border" data-testid={`feature-digital-${index}`}>
                  <h4 className="font-montserrat font-semibold text-primary mb-2">{item.title}</h4>
                  <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
            <Button 
              onClick={() => scrollToSection('cta')}
              className="bg-supporting text-supporting-foreground hover:bg-supporting/90 font-montserrat font-semibold"
              data-testid="button-build-digital-home"
            >
              Build Your Digital Home
            </Button>
          </motion.div>
        </div>

        {/* Movement Marketing */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.0 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=800" 
              alt="Brand strategy workshop with sticky notes and creative materials" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-movement-marketing"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.2 }}
          >
            <h3 className="font-montserrat font-bold text-2xl md:text-3xl text-primary mb-6">
              Movement Marketing
            </h3>
            <p className="font-serif text-lg text-muted-foreground mb-6 leading-relaxed">
              Stop chasing customers. Start building communities. We create marketing that doesn't interrupt—it invites, inspires, and ignites passion.
            </p>
            <div className="space-y-4 mb-8">
              {[
                { color: "bg-accent", text: "Content that creates conversations" },
                { color: "bg-supporting", text: "Campaigns that build communities" },
                { color: "bg-primary", text: "Strategies that spark movements" }
              ].map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-3 h-3 ${item.color} rounded-full mr-4`}></div>
                  <span className="font-sans text-muted-foreground">{item.text}</span>
                </div>
              ))}
            </div>
            <Button 
              onClick={() => scrollToSection('cta')}
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground font-montserrat font-semibold"
              data-testid="button-start-movement"
            >
              Start Your Movement
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
