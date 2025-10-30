import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/northwai-logo-new.png';
export const NavigationBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigationItems = [{
    name: 'The Problem',
    href: '#problem'
  }, {
    name: 'Our Vision',
    href: '#vision'
  }, {
    name: 'About Northwai',
    href: '#about'
  }, {
    name: 'The Crew',
    href: '#tribe'
  }, {
    name: 'Our Flagship Solution',
    href: '#mission'
  }, {
    name: 'Connect',
    href: '#contact'
  }];
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };
  return <nav className="navbar fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="brand flex items-center space-x-3">
            <button 
              onClick={() => {
                const hero = document.querySelector('#hero');
                if (hero) {
                  hero.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="cursor-pointer"
            >
              <img 
                src={logo} 
                alt="Northwai logo" 
                className="h-9 w-auto"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <div className="backdrop-blur-sm rounded-full px-6 py-2 border border-white/10 bg-transparent">
              <div className="flex items-center space-x-6">
                {navigationItems.map((item, index) => <button key={item.name} onClick={() => handleNavClick(item.href)} className="text-white/80 hover:text-white transition-colors text-sm font-medium whitespace-nowrap">
                    {item.name}
                  </button>)}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && <div className="lg:hidden py-4 border-t border-white/10">
            <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-4 border border-white/10 mx-4">
              <div className="flex flex-col space-y-4">
                {navigationItems.map(item => <button key={item.name} onClick={() => handleNavClick(item.href)} className="text-white/80 hover:text-white transition-colors text-left py-2 px-4 rounded-lg hover:bg-white/10">
                    {item.name}
                  </button>)}
              </div>
            </div>
          </div>}
      </div>
    </nav>;
};