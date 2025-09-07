import { Twitter, Linkedin } from "lucide-react";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-background border-t border-border py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="font-montserrat font-bold text-2xl text-primary mb-4">The Tribe of Richard</h3>
            <p className="font-sans text-muted-foreground mb-6 leading-relaxed">
              A visionary creative collective transforming brands into movements. We don't follow trends—we create them.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-montserrat font-semibold text-primary mb-4">Services</h4>
            <ul className="space-y-2 font-sans text-muted-foreground">
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent transition-colors text-left">Brand Renaissance</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent transition-colors text-left">Digital Ecosystem</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent transition-colors text-left">Movement Marketing</button></li>
              <li><button onClick={() => scrollToSection('approach')} className="hover:text-accent transition-colors text-left">Strategy Sessions</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-montserrat font-semibold text-primary mb-4">Contact</h4>
            <ul className="space-y-2 font-sans text-muted-foreground">
              <li>hello@thetribeofrıchard.com</li>
              <li>+1 (555) 123-TRIBE</li>
              <li>San Francisco, CA</li>
              <li>
                <button 
                  onClick={() => scrollToSection('cta')}
                  className="text-accent hover:text-accent/80 transition-colors"
                  data-testid="link-book-discovery"
                >
                  Book Discovery Call
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-sans text-sm text-muted-foreground">© 2024 The Tribe of Richard. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors">Terms</a>
            <a href="#" className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
