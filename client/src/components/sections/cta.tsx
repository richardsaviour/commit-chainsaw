import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: ""
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: data.message,
      });
      setFormData({ name: "", email: "", message: "" });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields before submitting.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="cta" className="py-24 bg-primary text-primary-foreground" ref={ref}>
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-montserrat font-bold text-3xl md:text-5xl mb-6">
            Ready to Transform Your Brand?
          </h2>
          <p className="font-sans text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Your transformation starts with a conversation. Let's explore what's possible when you partner with visionaries who see beyond the ordinary.
          </p>
          
          <div className="bg-background/10 backdrop-blur-sm rounded-xl p-8 max-w-md mx-auto">
            <form className="space-y-4" onSubmit={handleSubmit} data-testid="form-contact">
              <Input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-background text-foreground border border-border focus:ring-2 focus:ring-accent focus:outline-none"
                data-testid="input-name"
              />
              <Input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-background text-foreground border border-border focus:ring-2 focus:ring-accent focus:outline-none"
                data-testid="input-email"
              />
              <Textarea
                placeholder="Tell us about your vision..."
                rows={4}
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-background text-foreground border border-border focus:ring-2 focus:ring-accent focus:outline-none resize-none"
                data-testid="textarea-message"
              />
              <Button 
                type="submit" 
                disabled={contactMutation.isPending}
                className="w-full bg-accent text-accent-foreground px-8 py-4 text-lg font-montserrat font-semibold hover:bg-accent/90 transition-colors disabled:opacity-50"
                data-testid="button-submit-contact"
              >
                {contactMutation.isPending ? "Sending..." : "Book Your Discovery Call"}
              </Button>
            </form>
            <p className="font-sans text-sm text-primary-foreground/60 mt-4">
              Free 30-minute strategy session • No obligations • Just possibilities
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
