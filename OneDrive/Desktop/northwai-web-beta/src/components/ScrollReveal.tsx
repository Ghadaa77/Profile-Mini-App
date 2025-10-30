import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
}

export const ScrollReveal = ({ 
  children, 
  delay = 0, 
  direction = "up",
  duration = 1.2 
}: ScrollRevealProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const directions = {
      up: { y: 25, x: 0 },
      down: { y: -25, x: 0 },
      left: { y: 0, x: 25 },
      right: { y: 0, x: -25 },
    };

    const { y, x } = directions[direction];

    gsap.fromTo(
      element,
      {
        opacity: 0,
        y,
        x,
        scale: 0.98,
      },
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: duration * 0.6, // Faster animations
        delay,
        ease: "power2.out", // Smoother, more natural easing
        scrollTrigger: {
          trigger: element,
          start: "top 95%", // Start earlier
          end: "top 60%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [delay, direction, duration]);

  return <div ref={elementRef}>{children}</div>;
};
