import { JourneySection } from '@/components/JourneySection';
import { MapPin, Mail, Phone, Globe, ArrowRight, Users, Sparkles } from 'lucide-react';

export const JoinMovementSection = () => {
  return (
    <JourneySection id="join" className="bg-background/15 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        {/* Convergence design - paths coming together */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-foreground/10 rounded-full px-6 py-2 mb-8">
              <Users className="w-5 h-5 text-foreground/70" />
              <span className="text-sm font-medium text-foreground/80">Paths converging</span>
            </div>
            
            <h2 className="text-6xl md:text-7xl font-bold text-foreground/90 leading-none mb-8">
              Journey
              <span className="block text-4xl md:text-5xl font-light text-muted-foreground">Together</span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every great movement begins with individuals who choose to walk the path together.
            </p>
          </div>
          
          {/* Action-oriented layout */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/5 to-transparent rounded-3xl"></div>
            
            <div className="relative bg-foreground/5 backdrop-blur-sm rounded-3xl p-12 border border-foreground/10">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left - Call to action */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold text-foreground/90">Ready to explore?</h3>
                    <p className="text-lg text-muted-foreground">
                      Join thoughtful explorers discovering life's deepest questions.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <button className="w-full bg-foreground/90 hover:bg-foreground text-background font-semibold py-4 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group">
                      Start Your Journey
                      <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                    
                    <button className="w-full border-2 border-foreground/20 hover:border-foreground/40 text-foreground/80 font-medium py-4 px-8 rounded-2xl transition-all duration-300">
                      Connect with Guides
                    </button>
                  </div>
                </div>
                
                {/* Right - Community visualization */}
                <div className="relative">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="bg-foreground/10 rounded-2xl p-6 text-center">
                        <Sparkles className="w-8 h-8 text-foreground/60 mx-auto mb-2" />
                        <div className="text-sm font-medium text-foreground/80">Discover</div>
                      </div>
                      <div className="bg-foreground/10 rounded-2xl p-6 text-center">
                        <Users className="w-8 h-8 text-foreground/60 mx-auto mb-2" />
                        <div className="text-sm font-medium text-foreground/80">Connect</div>
                      </div>
                    </div>
                    
                    <div className="space-y-4 pt-8">
                      <div className="bg-foreground/10 rounded-2xl p-6 text-center">
                        <MapPin className="w-8 h-8 text-foreground/60 mx-auto mb-2" />
                        <div className="text-sm font-medium text-foreground/80">Explore</div>
                      </div>
                      <div className="bg-foreground/15 rounded-2xl p-6 text-center border border-foreground/20">
                        <div className="text-lg font-bold text-foreground/90 mb-1">You</div>
                        <div className="text-xs text-muted-foreground">Here</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Connection lines */}
                  <div className="absolute inset-0 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 200 200">
                      <path d="M50 50 Q100 100 150 150" stroke="currentColor" strokeWidth="1" fill="none" className="text-foreground/20" strokeDasharray="2,2" />
                      <path d="M150 50 Q100 100 50 150" stroke="currentColor" strokeWidth="1" fill="none" className="text-foreground/20" strokeDasharray="2,2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </JourneySection>
  );
};