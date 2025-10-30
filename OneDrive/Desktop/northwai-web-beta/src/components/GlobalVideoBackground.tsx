import { useEffect, useRef } from 'react';

interface VideoSection {
  id: string;
  videoSrc: string;
  variant?: string;
}

interface GlobalVideoBackgroundProps {
  sections: VideoSection[];
}

export const GlobalVideoBackground = ({ sections }: GlobalVideoBackgroundProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  
  interface LayerState {
    layer: HTMLDivElement;
    vid: HTMLVideoElement;
    src?: string;
    ready?: boolean;
  }
  
  const activeRef = useRef<LayerState | null>(null);
  const standbyRef = useRef<LayerState | null>(null);
  const currentSrcRef = useRef<string | null>(null);
  const preloadedRef = useRef<Map<string, boolean>>(new Map());
  const sharedTimebaseRef = useRef<number>(performance.now());
  
  // Scroll detection state
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isScrollingRef = useRef(false);
  const pendingSectionRef = useRef<string | null>(null);

  useEffect(() => {
    if (!stackRef.current || !layerARef.current || !layerBRef.current) return;
    if (!videoARef.current || !videoBRef.current) return;

    const sectionElements = sections.map(s => document.getElementById(s.id)).filter(Boolean);
    if (!sectionElements.length) return;

    const A: LayerState = { layer: layerARef.current, vid: videoARef.current };
    const B: LayerState = { layer: layerBRef.current, vid: videoBRef.current };
    
    activeRef.current = A;
    standbyRef.current = B;

    // Simplified: videos are already preloaded, just set the source
    const preloadVideo = (layerObj: LayerState, src: string): Promise<void> => {
      return new Promise((resolve) => {
        if (!src || layerObj.src === src) {
          resolve();
          return;
        }
        
        layerObj.vid.src = src;
        layerObj.src = src;
        layerObj.ready = true;
        preloadedRef.current.set(src, true);
        resolve();
      });
    };

    // Start playing video
    const playVideo = async (layerObj: LayerState) => {
      try {
        await layerObj.vid.play();
      } catch {
        // Autoplay blocked; muted should help
      }
    };

    // Removed: videos are preloaded upfront in App.tsx

    // Crossfade observer (trigger at ~35% intersection ratio)
    const crossfadeIO = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting && e.intersectionRatio >= 0.35)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!best) return;

        const sectionId = best.target.id;
        const section = sections.find((s) => s.id === sectionId);
        if (!section) return;

        const nextSrc = section.videoSrc;
        if (!nextSrc || nextSrc === currentSrcRef.current) return;

        // If scrolling, store pending section and wait
        if (isScrollingRef.current) {
          pendingSectionRef.current = sectionId;
          return;
        }

        const active = activeRef.current;
        const standby = standbyRef.current;
        if (!active || !standby) return;

        currentSrcRef.current = nextSrc;

        // Wait for video to be ready if needed
        const triggerCrossfade = () => {
          // Ensure no movement
          ['--bg-x','--bg-y','--bg-scale'].forEach((v) => {
            standby.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
            active.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
          });

          // Mark incoming layer as transitioning
          standby.layer.classList.add('is-transitioning');

          // Start playing standby video
          playVideo(standby);

          // Small delay to ensure video frame is ready
          setTimeout(() => {
            // Bring standby to front with opacity
            standby.layer.classList.add('is-active');
            
            // Wait for overlap period before removing old video
            setTimeout(() => {
              active.layer.classList.remove('is-active');
            }, 400);
          }, 150);

          // Clean up after full transition
          setTimeout(() => {
            standby.layer.classList.remove('is-transitioning');
            // Swap active and standby
            activeRef.current = standby;
            standbyRef.current = active;
            // Re-assert static position after swap
            ['--bg-x','--bg-y','--bg-scale'].forEach((v) => {
              standby.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
              active.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
            });
          }, 2000); // Match CSS 2s duration
        };

        if (standby.src === nextSrc && standby.ready) {
          triggerCrossfade();
        } else {
          preloadVideo(standby, nextSrc).then(triggerCrossfade);
        }
      },
      { threshold: [0.35, 0.5, 0.75, 1] }
    );

    // Observe all sections for crossfade only
    sectionElements.forEach((el) => {
      crossfadeIO.observe(el as Element);
    });

    // Initialize with first section
    const initial = sections[0];
    if (initial) {
      currentSrcRef.current = initial.videoSrc;
      preloadVideo(A, initial.videoSrc).then(() => {
        playVideo(A);
        A.layer.classList.add('is-active');
      });
    }

    // --- Static positioning (no horizontal drift) ---
    const setStaticPosition = () => {
      const active = activeRef.current;
      const standby = standbyRef.current;
      
      if (active) {
        active.layer.style.setProperty('--bg-x', '0');
        active.layer.style.setProperty('--bg-y', '0');
        active.layer.style.setProperty('--bg-scale', '1');
      }
      
      if (standby && standby.layer.classList.contains('is-active')) {
        standby.layer.style.setProperty('--bg-x', '0');
        standby.layer.style.setProperty('--bg-y', '0');
        standby.layer.style.setProperty('--bg-scale', '1');
      }
    };

    setStaticPosition();

    // --- Scroll detection to defer background changes ---
    const handleScroll = () => {
      isScrollingRef.current = true;
      
      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Set timeout to detect scroll stop
      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
        
        // Trigger pending background change if any
        if (pendingSectionRef.current) {
          const sectionId = pendingSectionRef.current;
          const section = sections.find((s) => s.id === sectionId);
          
          if (section) {
            const nextSrc = section.videoSrc;
            if (nextSrc && nextSrc !== currentSrcRef.current) {
              const active = activeRef.current;
              const standby = standbyRef.current;
              
              if (active && standby) {
                currentSrcRef.current = nextSrc;
                
                const triggerCrossfade = () => {
                  ['--bg-x','--bg-y','--bg-scale'].forEach((v) => {
                    standby.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
                    active.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
                  });

                  standby.layer.classList.add('is-transitioning');
                  playVideo(standby);

                  setTimeout(() => {
                    standby.layer.classList.add('is-active');
                    
                    setTimeout(() => {
                      active.layer.classList.remove('is-active');
                    }, 400);
                  }, 150);

                  setTimeout(() => {
                    standby.layer.classList.remove('is-transitioning');
                    activeRef.current = standby;
                    standbyRef.current = active;
                    ['--bg-x','--bg-y','--bg-scale'].forEach((v) => {
                      standby.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
                      active.layer.style.setProperty(v, v === '--bg-scale' ? '1' : '0');
                    });
                  }, 2000);
                };

                if (standby.src === nextSrc && standby.ready) {
                  triggerCrossfade();
                } else {
                  preloadVideo(standby, nextSrc).then(triggerCrossfade);
                }
              }
            }
          }
          
          pendingSectionRef.current = null;
        }
      }, 300); // Wait 300ms after scroll stops
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      crossfadeIO.disconnect();
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [sections]);

  return (
    <div ref={stackRef} className="bg-stack">
      {/* Layer A */}
      <div ref={layerARef} className="bg-layer">
        <video
          ref={videoARef}
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      {/* Layer B */}
      <div ref={layerBRef} className="bg-layer">
        <video
          ref={videoBRef}
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
    </div>
  );
};
