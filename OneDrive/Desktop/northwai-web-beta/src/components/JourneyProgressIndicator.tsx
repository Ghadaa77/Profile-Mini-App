import { useEffect, useState } from 'react';

export const JourneyProgressIndicator = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setProgress(Math.min(scrollPercent, 100));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress(); // Initial calculation

    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 pointer-events-none">
      <div className="relative">
        {/* Progress track */}
        <div 
          className="w-1 bg-white/20 rounded-full"
          style={{ height: '200px' }}
        />
        
        {/* Progress indicator */}
        <div 
          className="absolute top-0 left-0 w-1 bg-gradient-to-b from-yellow-400 via-cyan-400 to-purple-400 rounded-full transition-all duration-300 ease-out"
          style={{ height: `${(progress / 100) * 200}px` }}
        />
        
        {/* Current position dot */}
        <div 
          className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-lg transition-all duration-300 ease-out"
          style={{ 
            top: `${(progress / 100) * 200 - 6}px`,
            boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)'
          }}
        />
        
        {/* Section markers */}
        {[12.5, 25, 37.5, 50, 62.5, 75, 87.5].map((percent, index) => (
          <div
            key={index}
            className="absolute left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-white/40 transition-opacity duration-300"
            style={{ 
              top: `${(percent / 100) * 200 - 4}px`,
              opacity: progress >= percent ? 1 : 0.3
            }}
          />
        ))}
      </div>
      
      {/* Progress percentage */}
      <div className="mt-4 text-center">
        <span className="text-xs text-white/60 font-light">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
};