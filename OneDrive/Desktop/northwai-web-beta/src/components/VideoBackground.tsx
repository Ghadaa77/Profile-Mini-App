import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface VideoBackgroundProps {
  videoSrc: string;
  variant?: 'calm-ocean' | 'ships-motion' | 'harbor-sunset' | 'waves' | 'sailing';
  overlayOpacity?: number;
}

export const VideoBackground = ({ 
  videoSrc, 
  variant = 'calm-ocean',
  overlayOpacity = 0.4 
}: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const blurOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    const layer1 = layer1Ref.current;
    const layer2 = layer2Ref.current;
    const blurOverlay = blurOverlayRef.current;
    
    if (!video || !container || !layer1 || !layer2 || !blurOverlay) return;

    // Ensure video plays smoothly with high quality
    video.play().catch(() => {
      video.muted = true;
      video.play();
    });

    // Disabled mouse parallax during scroll for smoother experience
    let scrollTimeout: NodeJS.Timeout;
    let isScrolling = false;

    const handleScroll = () => {
      isScrolling = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 150);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isScrolling) return; // Skip mouse parallax while scrolling
      
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const moveX = (clientX - centerX) / centerX;
      const moveY = (clientY - centerY) / centerY;

      gsap.to(layer1, {
        x: moveX * 8,
        y: moveY * 8,
        duration: 1,
        ease: 'power2.out',
      });

      gsap.to(layer2, {
        x: moveX * 10,
        y: moveY * 10,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);

    const ctx = gsap.context(() => {
      // Circle-style extended crossfade (1.2-1.5s feel, massive overlap)
      gsap.fromTo(
        container,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'power1.inOut',
          immediateRender: false,
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'top 15%', // Extended fade-in range
            scrub: 1.3, // 1.2-1.5s cinematic timing
          },
        }
      );

      gsap.to(container, {
        opacity: 0,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: container,
          start: 'bottom 85%', // Start fading early for overlap
          end: 'bottom 25%',
          scrub: 1.3, // Matching fade duration
        },
      });

      // Blur easing during mid-transition (Circle's soft blur effect)
      gsap.fromTo(blurOverlay, {
        filter: 'blur(0px)',
        opacity: 0,
      }, {
        filter: 'blur(8px)',
        opacity: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'top center',
          scrub: 0.8,
        },
      });

      gsap.to(blurOverlay, {
        filter: 'blur(0px)',
        opacity: 0,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: container,
          start: 'top center',
          end: 'top 15%',
          scrub: 0.8,
        },
      });

      // Add blur on exit transition
      gsap.to(blurOverlay, {
        filter: 'blur(8px)',
        opacity: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: container,
          start: 'bottom 85%',
          end: 'bottom 50%',
          scrub: 0.8,
        },
      });

      // 5-10% Horizontal drift with subtle diagonal (Circle's alive feeling)
      gsap.fromTo(video, {
        x: '-7%',
        y: '2%',
        scale: 1.15,
      }, {
        x: '7%',
        y: '-2%',
        scale: 1.2,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2.5, // Slower = parallax effect (background lags)
        },
      });

      // Gradient layers with deep parallax (creates 3D depth illusion)
      gsap.fromTo(layer1, {
        x: '-10%',
        y: '6%',
      }, {
        x: '10%',
        y: '-6%',
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 3, // Slower than video for layered depth
        },
      });

      gsap.fromTo(layer2, {
        x: '8%',
        y: '-5%',
      }, {
        x: '-8%',
        y: '5%',
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 3.5, // Even slower = maximum depth
        },
      });
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(scrollTimeout);
      ctx.revert();
    };
  }, []);

  const getOverlayColor = () => {
    switch (variant) {
      case 'calm-ocean':
        return 'from-blue-950/60 via-slate-900/50 to-blue-950/60';
      case 'ships-motion':
        return 'from-slate-900/60 via-blue-900/50 to-slate-900/60';
      case 'harbor-sunset':
        return 'from-orange-950/60 via-slate-900/50 to-purple-950/60';
      case 'waves':
        return 'from-cyan-950/60 via-blue-900/50 to-cyan-950/60';
      case 'sailing':
        return 'from-indigo-950/60 via-slate-900/50 to-indigo-950/60';
      default:
        return 'from-slate-900/60 via-slate-900/50 to-slate-900/60';
    }
  };

  const getGradientLayers = () => {
    switch (variant) {
      case 'harbor-sunset':
        return {
          layer1: 'radial-gradient(ellipse at 20% 30%, rgba(255, 107, 0, 0.12) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 80% 70%, rgba(138, 43, 226, 0.1) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 50% 50%, rgba(0, 89, 178, 0.08) 0%, transparent 60%)',
        };
      case 'waves':
        return {
          layer1: 'radial-gradient(ellipse at 30% 40%, rgba(0, 207, 255, 0.12) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 70% 60%, rgba(0, 150, 199, 0.1) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 50% 80%, rgba(138, 43, 226, 0.08) 0%, transparent 60%)',
        };
      case 'ships-motion':
        return {
          layer1: 'radial-gradient(ellipse at 40% 30%, rgba(138, 43, 226, 0.12) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 60% 70%, rgba(0, 207, 255, 0.1) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 80% 50%, rgba(0, 89, 178, 0.08) 0%, transparent 60%)',
        };
      case 'calm-ocean':
        return {
          layer1: 'radial-gradient(ellipse at 50% 40%, rgba(0, 207, 255, 0.12) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 70% 60%, rgba(0, 150, 199, 0.1) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 30% 70%, rgba(138, 43, 226, 0.08) 0%, transparent 60%)',
        };
      case 'sailing':
        return {
          layer1: 'radial-gradient(ellipse at 60% 30%, rgba(75, 0, 130, 0.12) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 40% 70%, rgba(0, 89, 178, 0.1) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 80% 50%, rgba(0, 207, 255, 0.08) 0%, transparent 60%)',
        };
      default:
        return {
          layer1: 'radial-gradient(ellipse at 50% 50%, rgba(0, 207, 255, 0.1) 0%, transparent 50%)',
          layer2: 'radial-gradient(ellipse at 30% 70%, rgba(138, 43, 226, 0.08) 0%, transparent 50%)',
          layer3: 'radial-gradient(ellipse at 70% 30%, rgba(0, 89, 178, 0.06) 0%, transparent 60%)',
        };
    }
  };

  const gradientLayers = getGradientLayers();

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden bg-slate-950"
      style={{
        willChange: 'opacity, transform',
        transform: 'translate3d(0,0,0)', // Force GPU acceleration
      }}
    >
      {/* Video Element - Sharp quality with drift range */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        key={videoSrc}
        style={{
          minWidth: '120%',
          minHeight: '120%',
          transform: 'scale(1.25)', // Room for 7% drift + zoom
          filter: 'none',
          willChange: 'transform',
          objectFit: 'cover',
        }}
      >
        <source src={`${videoSrc}?v=${Date.now()}`} type="video/mp4" />
        <source src={`${videoSrc.replace('.mp4', '.webm')}?v=${Date.now()}`} type="video/webm" />
      </video>

      {/* Blur overlay for mid-transition softness (Circle effect) */}
      <div
        ref={blurOverlayRef}
        className="absolute inset-0 pointer-events-none bg-slate-950/10"
        style={{
          willChange: 'filter, opacity',
          backdropFilter: 'blur(0px)',
        }}
      />

      {/* Simplified gradient layers (2 instead of 3) for better performance */}
      <div
        ref={layer1Ref}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: gradientLayers.layer1,
          mixBlendMode: 'screen',
          opacity: 0.25,
          filter: 'blur(40px)',
          willChange: 'transform',
          transform: 'translate3d(0,0,0)',
        }}
      />

      <div
        ref={layer2Ref}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: gradientLayers.layer2,
          mixBlendMode: 'overlay',
          opacity: 0.2,
          filter: 'blur(50px)',
          willChange: 'transform',
          transform: 'translate3d(0,0,0)',
        }}
      />

      {/* Gradient Overlay for readability */}
      <div 
        className={`absolute inset-0 bg-gradient-to-b ${getOverlayColor()}`}
        style={{ 
          opacity: overlayOpacity,
          transition: 'opacity 0.8s ease-out',
        }}
      />

      {/* Noise texture overlay (very subtle film grain) */}
      <div
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Cinematic vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0, 0, 0, 0.35) 100%)',
        }}
      />
    </div>
  );
};
