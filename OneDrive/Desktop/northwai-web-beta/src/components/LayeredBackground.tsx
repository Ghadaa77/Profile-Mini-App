import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LayeredBackgroundProps {
  variant: 'hero' | 'problem' | 'vision' | 'about' | 'crew' | 'mission' | 'contact';
}

export const LayeredBackground = ({ variant }: LayeredBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const noiseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const layer1 = layer1Ref.current;
    const layer2 = layer2Ref.current;
    const layer3 = layer3Ref.current;

    if (!container || !layer1 || !layer2 || !layer3) return;

    // Mouse parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const moveX = (clientX - centerX) / centerX;
      const moveY = (clientY - centerY) / centerY;

      gsap.to(layer1, {
        x: moveX * 20,
        y: moveY * 20,
        duration: 2,
        ease: 'power2.out',
      });

      gsap.to(layer2, {
        x: moveX * 35,
        y: moveY * 35,
        duration: 2.5,
        ease: 'power2.out',
      });

      gsap.to(layer3, {
        x: moveX * 50,
        y: moveY * 50,
        duration: 3,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Scroll-based animations
    const ctx = gsap.context(() => {
      // Gentle drift animation
      gsap.to(layer1, {
        x: '+=30',
        y: '-=20',
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(layer2, {
        x: '-=40',
        y: '+=30',
        duration: 25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(layer3, {
        x: '+=25',
        y: '+=25',
        duration: 30,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll parallax
      gsap.to(layer1, {
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 3,
        },
        y: '20%',
        ease: 'none',
      });

      gsap.to(layer2, {
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
        y: '-15%',
        ease: 'none',
      });

      gsap.to(layer3, {
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
        y: '10%',
        ease: 'none',
      });

      // Fade in/out on scroll
      gsap.fromTo(
        container,
        { opacity: 0 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, []);

  const getGradients = () => {
    switch (variant) {
      case 'hero':
        return {
          layer1: 'radial-gradient(ellipse at 20% 30%, rgba(255, 107, 0, 0.15) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 80% 70%, rgba(138, 43, 226, 0.12) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 50% 50%, rgba(0, 89, 178, 0.1) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #0a0e27 0%, #1a1f3a 100%)',
        };
      case 'problem':
        return {
          layer1: 'radial-gradient(ellipse at 30% 40%, rgba(0, 150, 199, 0.15) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 70% 60%, rgba(0, 89, 178, 0.12) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 50% 80%, rgba(138, 43, 226, 0.08) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #0d1425 0%, #1a2333 100%)',
        };
      case 'vision':
        return {
          layer1: 'radial-gradient(ellipse at 40% 30%, rgba(138, 43, 226, 0.15) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 60% 70%, rgba(0, 207, 255, 0.12) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 80% 50%, rgba(0, 89, 178, 0.1) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #1a1f3a 0%, #0f1829 100%)',
        };
      case 'about':
        return {
          layer1: 'radial-gradient(ellipse at 50% 40%, rgba(0, 207, 255, 0.15) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 70% 60%, rgba(0, 150, 199, 0.1) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 30% 70%, rgba(138, 43, 226, 0.08) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #0f1829 0%, #1a2844 100%)',
        };
      case 'crew':
        return {
          layer1: 'radial-gradient(ellipse at 60% 30%, rgba(75, 0, 130, 0.15) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 40% 70%, rgba(0, 89, 178, 0.12) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 80% 50%, rgba(0, 207, 255, 0.1) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #1a1f3a 0%, #0d1425 100%)',
        };
      case 'mission':
        return {
          layer1: 'radial-gradient(ellipse at 50% 50%, rgba(0, 150, 199, 0.15) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 30% 70%, rgba(138, 43, 226, 0.12) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 70% 30%, rgba(0, 207, 255, 0.1) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #0d1425 0%, #1a2333 100%)',
        };
      case 'contact':
        return {
          layer1: 'radial-gradient(ellipse at 40% 40%, rgba(0, 207, 255, 0.15) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 80% 60%, rgba(0, 89, 178, 0.1) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 20% 80%, rgba(138, 43, 226, 0.08) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #1a2844 0%, #0a0e27 100%)',
        };
      default:
        return {
          layer1: 'radial-gradient(ellipse at 50% 50%, rgba(0, 207, 255, 0.1) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 30% 70%, rgba(138, 43, 226, 0.08) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 70% 30%, rgba(0, 89, 178, 0.06) 0%, transparent 60%)',
          base: 'linear-gradient(180deg, #0a0e27 0%, #1a1f3a 100%)',
        };
    }
  };

  const gradients = getGradients();

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      style={{ 
        background: gradients.base,
      }}
    >
      {/* Layer 1 - Slowest */}
      <div
        ref={layer1Ref}
        className="absolute inset-0 opacity-80 blur-3xl"
        style={{
          background: gradients.layer1,
          transform: 'scale(1.5)',
        }}
      />

      {/* Layer 2 - Medium */}
      <div
        ref={layer2Ref}
        className="absolute inset-0 opacity-70 blur-2xl"
        style={{
          background: gradients.layer2,
          transform: 'scale(1.4)',
        }}
      />

      {/* Layer 3 - Fastest */}
      <div
        ref={layer3Ref}
        className="absolute inset-0 opacity-60 blur-xl"
        style={{
          background: gradients.layer3,
          transform: 'scale(1.3)',
        }}
      />

      {/* Noise texture overlay */}
      <div
        ref={noiseRef}
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.4) 100%)',
        }}
      />
    </div>
  );
};
