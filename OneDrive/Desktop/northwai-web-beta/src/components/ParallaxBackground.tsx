import React, { useEffect, useRef } from 'react';

interface ParallaxBackgroundProps {
  children: React.ReactNode;
  sectionId: string;
  backgroundPosition?: string;
  overlayOpacity?: number;
}

export const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({ 
  children, 
  sectionId, 
  backgroundPosition = '0%',
  overlayOpacity = 0.3 
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress for this section
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      // Only apply parallax when section is in viewport
      if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
        const scrollProgress = (windowHeight - sectionTop) / (windowHeight + sectionHeight);
        const parallaxOffset = scrollProgress * 30; // Smooth horizontal parallax
        
        animationFrameId = requestAnimationFrame(() => {
          if (sectionRef.current) {
            // Use transform for better performance
            sectionRef.current.style.transform = `translateX(${parallaxOffset * 0.5}px)`;
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id={sectionId}
      className="relative min-h-screen hero-bg"
      style={{
        background: `url('/images/northwai-journey-bg.webp') center center / cover no-repeat`,
        willChange: 'transform',
        transform: 'translate3d(0, 0, 0)',
        backfaceVisibility: 'hidden'
      }}
    >
      <div 
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
};

export default ParallaxBackground;