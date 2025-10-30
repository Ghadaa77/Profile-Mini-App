import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MaicompassNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  const navigationItems = [
    { name: 'The Problem', href: 'problem' },
    { name: 'The Promise', href: 'promise' },
    { name: 'ProtaFlow Method', href: 'protaflow' },
    { name: 'The 7 Modules', href: 'modules' },
    { name: 'Bonuses', href: 'bonuses' },
    { name: 'Why Trust Northwai', href: 'team' },
    { name: 'MAICOMPASS 55', href: 'mc55' },
    { name: 'FAQ', href: 'faq' },
    { name: 'Contact', href: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Scrollspy logic
      const sections = navigationItems.map(item => item.href).concat(['hero', 'apply']);
      let currentSection = 'hero';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom > 100) {
            currentSection = section;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent, sectionId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      scrollToSection(sectionId);
    }
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-xl border-b border-white/20 shadow-elegant' 
          : 'bg-gradient-to-r from-white/60 to-white/40 backdrop-blur-md'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo & Brand */}
          <button
            onClick={() => scrollToSection('hero')}
            onKeyDown={(e) => handleKeyDown(e, 'hero')}
            className="flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 rounded-lg p-1 transition-all hover:scale-105 group"
            aria-label="Go to top of page"
          >
            <div className="relative">
              <img 
                src="/images/A_maicompass_logo_30_with_alfa_new-5.png" 
                alt="maicompass logo" 
                className="h-6 w-auto sm:h-7 md:h-8 transition-all duration-300 group-hover:scale-110"
                width="32"
                height="32"
              />
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary-glow/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-xl rounded-full px-6 py-3 border border-white/30 shadow-elegant">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  onKeyDown={(e) => handleKeyDown(e, item.href)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 hover:scale-105 ${
                    activeSection === item.href
                      ? 'text-primary font-bold bg-white/30 shadow-sm' 
                      : 'text-slate-700 hover:text-primary hover:bg-white/20'
                  } after:content-[''] after:absolute after:w-0 after:h-0.5 after:bottom-0 after:left-1/2 after:transform after:-translate-x-1/2 after:bg-gradient-to-r after:from-primary after:to-primary-glow after:transition-all after:duration-300 ${
                    activeSection === item.href ? 'after:w-full' : 'hover:after:w-full'
                  }`}
                  aria-current={activeSection === item.href ? 'page' : undefined}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <Button
              onClick={() => scrollToSection('apply')}
              onKeyDown={(e) => handleKeyDown(e, 'apply')}
              className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow text-white font-bold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 shadow-elegant"
            >
              Apply Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-slate-700 hover:bg-white/20 hover:scale-105 focus:ring-2 focus:ring-primary focus:ring-opacity-50 transition-all duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            onKeyDown={handleMenuKeyDown}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div 
            id="mobile-menu"
            className="lg:hidden fixed inset-0 top-16 bg-white/95 backdrop-blur-xl z-40 animate-slide-in-right"
            onKeyDown={handleMenuKeyDown}
          >
            <div className="flex flex-col h-full">
              <div className="flex-1 px-4 py-8 space-y-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    onKeyDown={(e) => handleKeyDown(e, item.href)}
                    className={`w-full text-left py-4 px-4 rounded-lg text-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 hover:scale-102 ${
                      activeSection === item.href
                        ? 'text-primary font-bold bg-primary/10 border-l-4 border-primary shadow-sm'
                        : 'text-slate-700 hover:text-primary hover:bg-white/50'
                    }`}
                    aria-current={activeSection === item.href ? 'page' : undefined}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              
              {/* Mobile CTA */}
              <div className="p-4 border-t border-white/20">
                <Button
                  onClick={() => scrollToSection('apply')}
                  onKeyDown={(e) => handleKeyDown(e, 'apply')}
                  className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow text-white font-bold py-3 rounded-full text-lg focus:ring-2 focus:ring-primary focus:ring-opacity-50 transition-all duration-300"
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default MaicompassNavbar;