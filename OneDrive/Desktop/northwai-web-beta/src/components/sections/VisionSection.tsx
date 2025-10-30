import { Compass } from 'lucide-react';
import diamondCompass from '@/assets/diamond-compass.png';
import { ScrollReveal } from "@/components/ScrollReveal";

export const VisionSection = () => {
  return (
    <section id="vision" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal delay={0.2}>
              <div className="text-center mb-8">
                <h2 className="font-bold leading-tight text-center mb-2" style={{
                  fontSize: '28px',
                  color: '#FFFFFF'
                }}>
                  What if you had a 24/7 source of clarity…
                </h2>
                <p className="font-semibold text-center text-white" style={{
                  fontSize: '24px'
                }}>
                  a system to steer your inner compass?
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <div className="glass-card max-w-3xl mx-auto">
                <p className="glass-text-primary text-xl text-center mb-6">
                  With Northwai, you can:
                </p>
                
                <div className="space-y-3 text-left">
                  <div className="flex items-start gap-4">
                    <span className="text-white text-xl flex-shrink-0">◇</span>
                    <p className="glass-text-primary text-xl">Navigate life with clarity</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-white text-xl flex-shrink-0">◇</span>
                    <p className="glass-text-primary text-xl">Shape <span className="italic">your</span> story</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-white text-xl flex-shrink-0">◇</span>
                    <p className="glass-text-primary text-xl">Live with purpose & joy</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            
            {/* Scroll indicator */}
            <div className="flex flex-col items-center justify-center mt-12">
              <p className="text-center italic mb-2" style={{
                fontSize: '16px',
                color: '#FFFFFF'
              }}>from vision to reality…</p>
              <button onClick={() => {
                const nextSection = document.querySelector('#about');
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
    </section>
  );
};