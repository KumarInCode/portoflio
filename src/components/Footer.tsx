import { Heart, ArrowUp } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Back to Top Button */}
          <div className="text-center mb-8">
            <Button
              onClick={scrollToTop}
              variant="outline"
              size="sm"
              className="rounded-full hover:bg-primary/10 hover:border-primary/50"
            >
              <ArrowUp size={16} className="mr-2" />
              Back to Top
            </Button>
          </div>

          {/* Footer Content */}
          <div className="text-center">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gradient mb-2">Alex Johnson</h3>
              <p className="text-muted-foreground">
                Full Stack Developer crafting digital experiences
              </p>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const element = document.getElementById(item.toLowerCase());
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Copyright */}
            <div className="pt-8 border-t border-border/50">
              <p className="text-muted-foreground text-sm flex items-center justify-center">
                © {currentYear} Alex Johnson. Built with
                <Heart size={16} className="mx-2 text-red-500" />
                using React & TypeScript
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;