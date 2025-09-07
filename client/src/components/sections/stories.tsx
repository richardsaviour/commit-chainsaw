import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function StoriesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stories = [
    {
      initials: "SC",
      company: "SolarCraft",
      industry: "Clean Energy Startup",
      quote: "The Tribe didn't just give us a new brand—they gave us a new identity. Our revenue grew 300% in the first year after launch.",
      metrics: [
        { value: "300%", label: "Revenue Growth" },
        { value: "500%", label: "Web Traffic" },
        { value: "85%", label: "Brand Recognition" }
      ],
      color: "bg-accent",
      delay: 0
    },
    {
      initials: "MW",
      company: "MindfulWorks", 
      industry: "Wellness Platform",
      quote: "They transformed us from another wellness app into a movement. Our community grew from 1K to 100K in six months.",
      metrics: [
        { value: "100K", label: "Active Users" },
        { value: "950%", label: "User Growth" },
        { value: "4.9", label: "App Rating" }
      ],
      color: "bg-supporting",
      delay: 0.2
    }
  ];

  return (
    <section id="stories" className="py-24 bg-muted" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-montserrat font-bold text-3xl md:text-5xl text-primary mb-6">
            Stories of Transformation
          </h2>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto">
            These aren't just case studies—they're transformation stories. Real businesses, real challenges, extraordinary results.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              className="bg-background p-8 rounded-xl border border-border hover-lift"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: story.delay }}
              data-testid={`story-${index}`}
            >
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 ${story.color} rounded-lg flex items-center justify-center mr-4`}>
                  <span className="font-montserrat font-bold text-white">{story.initials}</span>
                </div>
                <div>
                  <h3 className="font-montserrat font-bold text-primary">{story.company}</h3>
                  <p className="font-sans text-sm text-muted-foreground">{story.industry}</p>
                </div>
              </div>
              <p className="font-serif text-lg text-muted-foreground mb-6 leading-relaxed">
                "{story.quote}"
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                {story.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex} data-testid={`metric-${index}-${metricIndex}`}>
                    <div className={`font-montserrat font-bold text-2xl ${
                      metricIndex === 0 ? 'text-accent' :
                      metricIndex === 1 ? 'text-supporting' : 'text-primary'
                    }`}>
                      {metric.value}
                    </div>
                    <div className="font-sans text-xs text-muted-foreground">{metric.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
