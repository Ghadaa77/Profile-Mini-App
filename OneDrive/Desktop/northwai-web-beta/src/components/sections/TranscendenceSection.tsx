import { JourneySection } from '@/components/JourneySection';
import { Sparkles, Mountain, Infinity } from 'lucide-react';

export const TranscendenceSection = () => {
  return (
    <JourneySection id="transcendence" className="bg-background/[0.02] backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Minimal, impactful design */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="relative mb-16">
              {/* Central focal element */}
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-3xl transform scale-150"></div>
                <div className="relative w-32 h-32 mx-auto bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center journey-float border border-white/20">
                  <Sparkles className="w-16 h-16 text-white" />
                </div>
              </div>
              
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mt-12 mb-8 leading-none">
                Wonder
              </h2>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 inline-block">
                <div className="text-2xl md:text-3xl text-white/90 font-light leading-relaxed">
                  Beyond knowing lies
                  <span className="block text-white font-medium">experiencing</span>
                </div>
              </div>
            </div>
            
            {/* Interactive elements - reduced from 3 cards to single experience */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-full blur-2xl"></div>
              
              <div className="relative grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="text-center p-4">
                  <Mountain className="w-8 h-8 text-white/70 mx-auto mb-2" />
                  <div className="text-white/60 text-sm">Peak</div>
                </div>
                <div className="text-center p-4">
                  <Infinity className="w-8 h-8 text-white/70 mx-auto mb-2" />
                  <div className="text-white/60 text-sm">Infinite</div>
                </div>
                <div className="text-center p-4">
                  <Sparkles className="w-8 h-8 text-white/70 mx-auto mb-2" />
                  <div className="text-white/60 text-sm">Sacred</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </JourneySection>
  );
};