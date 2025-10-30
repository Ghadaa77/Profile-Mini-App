import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const ScrollIndicator = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      setIsVisible(scrolled < 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => {
        const next = document.querySelector('#problem');
        if (next) {
          next.scrollIntoView({ behavior: 'smooth' });
        }
      }}
      aria-label="Scroll to next section"
      className="flex flex-col items-center text-white/70 hover:text-white cursor-pointer transition-colors duration-300"
    >
      <span className="text-sm mb-2 font-light">Scroll to explore</span>
      <ChevronDown className="w-5 h-5 animate-bounce" />
    </button>
  );
};