import { useEffect, useState } from 'react';

interface VideoLoadingScreenProps {
  progress: number;
  isComplete: boolean;
}

export const VideoLoadingScreen = ({ progress, isComplete }: VideoLoadingScreenProps) => {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    if (isComplete) {
      const timer = setTimeout(() => setShouldRender(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isComplete]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-500 ${
        isComplete ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ backgroundColor: '#0f172a' }}
    >
      <div className="text-center space-y-6">
        <div className="relative">
          <svg
            className="w-16 h-16 mx-auto animate-spin text-white"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-white">
            Preparing Your Journey
          </h2>
          <p className="text-sm text-white/80">
            {progress}% loaded
          </p>
        </div>

        <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden mx-auto">
          <div
            className="h-full bg-white transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
