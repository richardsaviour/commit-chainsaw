import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50 transition-shadow duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="font-montserrat font-bold text-xl text-primary">The Tribe of Richard</h1>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('services')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-services"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('approach')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-approach"
            >
              Approach
            </button>
            <button 
              onClick={() => scrollToSection('stories')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-stories"
            >
              Stories
            </button>
            <Button 
              onClick={() => scrollToSection('cta')}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-medium"
              data-testid="nav-discovery-call"
            >
              Discovery Call
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
