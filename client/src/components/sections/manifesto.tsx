import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Users, Heart } from "lucide-react";

export function ManifestoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-accent" />,
      title: "Disruptive Thinking",
      description: "We question everything, challenge assumptions, and find opportunities where others see obstacles.",
      delay: 0
    },
    {
      icon: <Users className="w-8 h-8 text-supporting" />,
      title: "Collective Genius",
      description: "Our diverse tribe brings together unique perspectives, creating solutions no single mind could imagine.",
      delay: 0.2
    },
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: "Human-Centered",
      description: "Every decision, every design, every word is crafted with real people and real emotions at the heart.",
      delay: 0.4
    }
  ];

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-montserrat font-bold text-3xl md:text-5xl text-primary mb-6">
            Beyond Traditional. Beyond Expected.
          </h2>
          <p className="font-serif text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            In a world saturated with sameness, we dare to be different. We're not here to follow trends—we're here to set them. Every project is a rebellion against the ordinary.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="hover-lift"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: feature.delay }}
            >
              <div className="bg-card p-8 rounded-xl border border-border" data-testid={`card-manifesto-${index}`}>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-montserrat font-bold text-xl text-primary mb-4">{feature.title}</h3>
                <p className="font-sans text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
