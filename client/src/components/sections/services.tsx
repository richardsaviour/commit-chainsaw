import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Palette, Target, Users, Calendar, Megaphone, Zap, Camera } from "lucide-react";

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    {
      icon: Video,
      title: "Video Production & Editing",
      description: "From corporate testimonials to viral social content, we create videos that captivate and convert",
      features: [
        "Corporate video production",
        "Social media video content",
        "Product demos & explainers",
        "Event coverage & documentaries",
        "Motion graphics & animations",
        "Video ad campaigns"
      ],
      highlight: "Turn viewers into customers with cinematic storytelling"
    },
    {
      icon: Palette,
      title: "Branding & Rebranding",
      description: "Transform your brand from forgettable to unforgettable with strategic identity design",
      features: [
        "Complete brand identity development",
        "Logo design & brand guidelines",
        "Rebranding & brand refresh",
        "Brand strategy & positioning",
        "Visual identity systems",
        "Brand voice & messaging"
      ],
      highlight: "Stand out in crowded markets with powerful brand identity"
    },
    {
      icon: Target,
      title: "Lead Generation Systems",
      description: "Automated systems that attract, nurture, and convert your ideal clients 24/7",
      features: [
        "Sales funnel development",
        "Landing page optimization",
        "Email marketing automation",
        "Lead magnet creation",
        "CRM integration & setup",
        "Conversion rate optimization"
      ],
      highlight: "Generate qualified leads while you sleep"
    },
    {
      icon: Users,
      title: "Virtual Assistant Services",
      description: "Professional VA team to handle your business operations so you can focus on growth",
      features: [
        "Administrative support",
        "Customer service management",
        "Content creation assistance",
        "Social media management",
        "Email & calendar management",
        "Research & data entry"
      ],
      highlight: "Scale your business without scaling your stress"
    },
    {
      icon: Calendar,
      title: "Done-For-You Social Media",
      description: "Complete social media management with content calendars that keep your audience engaged",
      features: [
        "Monthly content calendar creation",
        "Daily post scheduling & publishing",
        "Community management & engagement",
        "Hashtag research & optimization",
        "Story & reel production",
        "Analytics & performance reporting"
      ],
      highlight: "30 days of content delivered monthly - just approve and watch engagement soar"
    },
    {
      icon: Megaphone,
      title: "Digital Marketing Mastery",
      description: "Full-spectrum digital marketing that dominates your competition and captures market share",
      features: [
        "PPC advertising (Google & Facebook)",
        "SEO & content marketing",
        "Influencer partnerships",
        "Email marketing campaigns",
        "Marketing automation setup",
        "Performance analytics & optimization"
      ],
      highlight: "ROI-focused campaigns that turn ad spend into profit"
    },
    {
      icon: Zap,
      title: "Growth Strategy & Consulting",
      description: "Strategic guidance to accelerate your business growth and maximize market opportunities",
      features: [
        "Business growth strategy",
        "Market analysis & research",
        "Competitive positioning",
        "Revenue optimization",
        "Scaling & expansion planning",
        "Performance measurement & KPIs"
      ],
      highlight: "Strategic insights that transform businesses into market leaders"
    },
    {
      icon: Camera,
      title: "Content Creation Powerhouse",
      description: "Engaging content that builds communities and drives conversions across all platforms",
      features: [
        "Blog writing & SEO content",
        "Social media content creation",
        "Video scripts & storyboards",
        "Graphic design & visual assets",
        "Photography & image editing",
        "Content strategy & planning"
      ],
      highlight: "Content that doesn't just fill feeds - it fills sales pipelines"
    }
  ];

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
            Services That Make Clients Salivate
          </h2>
          <p className="font-sans text-xl text-muted-foreground max-w-4xl mx-auto">
            Everything your business needs to dominate your market. From video production to lead generation, we deliver results that make competitors jealous and clients obsessed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              >
                <Card className="h-full group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-background border-border hover:border-accent" data-testid={`card-service-${index}`}>
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="font-montserrat font-bold text-lg text-primary group-hover:text-accent transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="font-sans text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 mr-3 flex-shrink-0"></div>
                          <span className="font-sans text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="p-3 bg-accent/5 rounded-lg border border-accent/20">
                      <p className="font-montserrat font-semibold text-xs text-accent text-center">
                        {service.highlight}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-accent/10 to-supporting/10 rounded-2xl p-8 mb-8">
            <h3 className="font-montserrat font-bold text-2xl md:text-3xl text-primary mb-4">
              Ready to Dominate Your Market?
            </h3>
            <p className="font-sans text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Stop watching competitors steal your customers. These services work together to create an unstoppable growth engine for your business.
            </p>
            <Button 
              onClick={() => scrollToSection('cta')}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-montserrat font-bold px-8 py-4 text-lg"
              data-testid="button-dominate-market"
            >
              Let's Build Your Empire
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
