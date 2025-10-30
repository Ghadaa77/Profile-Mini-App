import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ScrollBasedAnimations = () => {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    gsap.config({
      nullTargetWarn: false,
    });

    // Clean section entry animations
    gsap.utils.toArray('.journey-section').forEach((section: any) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 85%",
        end: "top 15%",
        onEnter: () => {
          gsap.fromTo(section.querySelectorAll('.journey-card'), 
            { 
              y: 60, 
              opacity: 0,
              scale: 0.95
            },
            { 
              y: 0, 
              opacity: 1,
              scale: 1,
              duration: 1.2, 
              stagger: 0.15, 
              ease: "power3.out" 
            }
          );
        }
      });
    });

    // Title reveal animations
    gsap.utils.toArray('h1, h2, .journey-title').forEach((title: any) => {
      ScrollTrigger.create({
        trigger: title,
        start: "top 90%",
        onEnter: () => {
          gsap.fromTo(title,
            { 
              y: 50, 
              opacity: 0
            },
            { 
              y: 0, 
              opacity: 1,
              duration: 1.5, 
              ease: "power3.out" 
            }
          );
        }
      });
    });

    // Subtle floating animations
    gsap.utils.toArray('.journey-float').forEach((element: any) => {
      gsap.to(element, {
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        y: "+=15",
        rotation: "+=3"
      });
    });

    // Mouse parallax (reduced intensity)
    let mouseX = 0;
    let mouseY = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    };

    document.addEventListener('mousemove', handleMouseMove);

    gsap.utils.toArray('.journey-3d').forEach((element: any) => {
      gsap.ticker.add(() => {
        gsap.to(element, {
          duration: 1.2,
          x: mouseX * 10,
          y: mouseY * 10,
          rotationX: mouseY * 2,
          rotationY: mouseX * 2,
          ease: "power2.out",
          overwrite: "auto"
        });
      });
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return null;
};