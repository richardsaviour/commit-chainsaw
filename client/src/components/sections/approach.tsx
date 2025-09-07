import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function ApproachSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: "01",
      title: "Discovery Deep-Dive",
      description: "We dig deep to understand your business, your challenges, and your dreams.",
      color: "bg-accent/10 text-accent",
      delay: 0
    },
    {
      number: "02", 
      title: "Strategy Co-Creation",
      description: "Together, we craft a strategy that's uniquely yours and impossibly compelling.",
      color: "bg-supporting/10 text-supporting",
      delay: 0.2
    },
    {
      number: "03",
      title: "Collaborative Execution", 
      description: "We work side by side, iterating, improving, and perfecting every detail.",
      color: "bg-primary/10 text-primary",
      delay: 0.4
    },
    {
      number: "04",
      title: "Ongoing Partnership",
      description: "Your success is our success. We're in this for the long haul.",
      color: "bg-accent/10 text-accent", 
      delay: 0.6
    }
  ];

  return (
    <section id="approach" className="py-24 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-montserrat font-bold text-3xl md:text-5xl text-primary mb-6">
            Partners, Not Vendors
          </h2>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto">
            We don't believe in the traditional client-agency relationship. We believe in partnerships, collaboration, and shared success.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: step.delay }}
              data-testid={`step-approach-${index}`}
            >
              <div className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <span className="font-montserrat font-bold text-2xl">{step.number}</span>
              </div>
              <h3 className="font-montserrat font-bold text-xl text-primary mb-4">{step.title}</h3>
              <p className="font-sans text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
