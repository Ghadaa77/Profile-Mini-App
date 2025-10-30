import { ScrollReveal } from "@/components/ScrollReveal";
export const ProblemSection = () => {
  return <section id="problem" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="text-center space-y-8 max-w-6xl mx-auto">
            <ScrollReveal delay={0.2}>
              <h2 className="semi-bold mb-8 text-center" style={{
              fontSize: '28px',
              color: '#FFFFFF'
            }}>
                Millions are drifting through life, <span className="italic font-bold text-white">uncertain and unfulfilled.</span>
              </h2>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <div className="glass-card max-w-4xl mx-auto">
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 mt-1.5 text-white text-xs">●</span>
                    <p className="glass-text-primary text-xl">
                      Most people feel disconnected from their true purpose.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 mt-1.5 text-white text-xs">●</span>
                    <p className="glass-text-primary text-xl">Burnout and loneliness are at record highs.</p>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <span className="flex-shrink-0 mt-1.5 text-white text-xs">●</span>
                    <p className="glass-text-primary text-xl">
                      Chasing &quot;success&quot; often feels empty.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Scroll indicator */}
            <div className="flex flex-col items-center justify-center mt-12">
              <p className="text-center italic mb-2" style={{
              fontSize: '16px',
              color: '#FFFFFF'
            }}>cut through the fog…</p>
              <button onClick={() => {
              const nextSection = document.querySelector('#vision');
              if (nextSection) {
                nextSection.scrollIntoView({
                  behavior: 'smooth'
                });
              }
            }} className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-white cursor-pointer hover:border-t-white/70 transition-colors"></button>
            </div>
          </div>
        </div>
      </div>
    </section>;
};