import { useEffect, useState, useCallback } from 'react';

interface BackgroundConfig {
  [key: string]: string;
}

export const DynamicBackground = () => {
  const [currentBackground, setCurrentBackground] = useState('hero');
  const [previousBackground, setPreviousBackground] = useState('hero');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [imageCache, setImageCache] = useState<Set<string>>(new Set());

  // Background mapping in chronological order for optimal preloading
  const sectionOrder = ['hero', 'problem', 'vision', 'about', 'tribe', 'mission-purpose', 'contact'];
  
  const backgroundConfig: BackgroundConfig = {
    'hero': '/images/slide1.webp',
    'problem': '/images/slide2.webp',
    'vision': '/images/slide3.webp', 
    'about': '/images/slide4.webp',
    'tribe': '/images/slide5.webp',
    'mission-purpose': '/images/slide6.webp',
    'contact': '/images/slide7.webp'
  };

  // Preload ALL images before showing website
  useEffect(() => {
    const preloadAllImages = async () => {
      // Create preload function for individual images
      const preloadImage = (src: string): Promise<string> => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          
          // Optimize for crisp rendering
          img.style.imageRendering = 'crisp-edges';
          img.style.imageRendering = '-webkit-optimize-contrast';
          img.style.imageRendering = 'optimize-contrast';
          
          img.onload = () => {
            setImageCache(prev => new Set(prev).add(src));
            resolve(src);
          };
          img.onerror = reject;
          
          // High priority preload with proper sizing hints
          img.loading = 'eager';
          img.decoding = 'async';
          img.src = src;
        });
      };

      try {
        // Load ALL images in chronological order before showing website
        const imagePromises = sectionOrder.map(sectionId => {
          const imageSrc = backgroundConfig[sectionId];
          return preloadImage(imageSrc);
        });
        
        // Wait for all images to load
        await Promise.all(imagePromises);
        
        // Only show website when everything is ready
        setIsLoading(false);
        
      } catch (error) {
        console.error('Error preloading images:', error);
        // Show website even if some images fail to load
        setIsLoading(false);
      }
    };

    preloadAllImages();
  }, []);

  // Optimized intersection observer - wait for content to be ready
  useEffect(() => {
    // Only start observer after loading is complete and content is available
    if (isLoading) return;

    // Add a small delay to ensure DOM elements are ready
    const timer = setTimeout(() => {
      const observerOptions = {
        root: null,
        rootMargin: '-10% 0px -10% 0px',
        threshold: [0.3, 0.5, 0.7] // Multiple thresholds for better detection
      };

      const observer = new IntersectionObserver((entries) => {
        // Find the most visible section
        let mostVisible = entries.reduce((prev, current) => 
          current.intersectionRatio > prev.intersectionRatio ? current : prev
        );

        if (mostVisible.isIntersecting && mostVisible.intersectionRatio > 0.3) {
          const sectionId = mostVisible.target.id;
          if (backgroundConfig[sectionId] && sectionId !== currentBackground) {
            console.log('Changing background to:', sectionId); // Debug log
            
            // Start transition
            setIsTransitioning(true);
            setPreviousBackground(currentBackground);
            
            // Small delay to ensure smooth transition
            setTimeout(() => {
              setCurrentBackground(sectionId);
              
              // End transition after background change
              setTimeout(() => {
                setIsTransitioning(false);
              }, 50);
            }, 50);
          }
        }
      }, observerOptions);

      // Observe all sections
      Object.keys(backgroundConfig).forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          console.log('Observing section:', sectionId); // Debug log
          observer.observe(section);
        } else {
          console.warn('Section not found:', sectionId); // Debug log
        }
      });

      return () => observer.disconnect();
    }, 500); // Wait 500ms for content to render

    return () => clearTimeout(timer);
  }, [isLoading, currentBackground]);

  // Memoized background styles for crossfade effect
  const currentBackgroundStyle = useCallback(() => {
    const currentBackgroundUrl = backgroundConfig[currentBackground];
    
    return {
      backgroundImage: `url('${currentBackgroundUrl}')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      imageRendering: 'crisp-edges' as const,
      WebkitImageRendering: '-webkit-optimize-contrast',
      MozImageRendering: 'crisp-edges',
      msInterpolationMode: 'nearest-neighbor',
      transform: 'translateZ(0)',
      willChange: 'opacity'
    };
  }, [currentBackground]);

  const previousBackgroundStyle = useCallback(() => {
    const previousBackgroundUrl = backgroundConfig[previousBackground];
    
    return {
      backgroundImage: `url('${previousBackgroundUrl}')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      imageRendering: 'crisp-edges' as const,
      WebkitImageRendering: '-webkit-optimize-contrast',
      MozImageRendering: 'crisp-edges',
      msInterpolationMode: 'nearest-neighbor',
      transform: 'translateZ(0)',
      willChange: 'opacity'
    };
  }, [previousBackground]);

  return (
    <>
      {/* Preload link tags in chronological order for optimal loading */}
      {sectionOrder.map((sectionId, index) => (
        <link
          key={backgroundConfig[sectionId]}
          rel="preload"
          as="image"
          href={backgroundConfig[sectionId]}
          fetchPriority={index < 3 ? "high" : "low"}
        />
      ))}
      
      {/* Previous background layer for smooth crossfade */}
      <div 
        className="fixed inset-0 z-[-2] transition-opacity duration-700 ease-out"
        style={{
          ...previousBackgroundStyle(),
          opacity: isTransitioning ? 1 : 0
        }}
      />
      
      {/* Current background layer */}
      <div 
        className="fixed inset-0 z-[-1] transition-opacity duration-700 ease-out"
        style={{
          ...currentBackgroundStyle(),
          opacity: 1
        }}
      >
        {/* Reduced overlay opacity for better image visibility */}
        <div className="absolute inset-0 bg-black/10" />
        
        {/* Full-screen loading indicator */}
        {isLoading && (
          <div 
            className="fixed inset-0 z-50 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center"
            data-loading="true"
          >
            <div className="text-center max-w-md mx-auto px-8">
              <div className="mb-8">
                <div className="w-16 h-16 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin mx-auto mb-4"></div>
                <h2 className="text-2xl font-semibold text-white mb-2">Preparing Your Journey</h2>
                <p className="text-slate-300">Loading all background images for the best experience...</p>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};