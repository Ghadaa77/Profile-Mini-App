import { Target, Compass, Lightbulb } from 'lucide-react';
import { ScrollReveal } from "@/components/ScrollReveal";

export const MissionPurposeSection = () => {
  return (
    <section id="mission" className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col items-center justify-center">
          <div className="max-w-6xl mx-auto text-center">
            {/* Section Title */}
            <ScrollReveal delay={0.2}>
              <h2 className="font-normal leading-tight text-center mb-8" style={{
                fontSize: '28px',
                color: '#FFFFFF'
              }}>
                The Maiwai System guides you toward your true north with:
              </h2>
            </ScrollReveal>
            
            <div className="max-w-5xl mx-auto mb-16">
              <ScrollReveal delay={0.4}>
                <div className="glass-card">{/* ... keep existing code */}
                  {/* Digital Tools and Live Experiences Section */}
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="text-left">
                      <h4 className="font-bold mb-6 text-white text-2xl">
                        Personalized Digital Tools
                      </h4>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                          <span className="text-white mt-1 flex-shrink-0">◇</span>
                          <span className="glass-text-primary text-lg">Life navigation courses</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-white mt-1 flex-shrink-0">◇</span>
                          <span className="glass-text-primary text-lg">Purpose discovery maps</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-white mt-1 flex-shrink-0">◇</span>
                          <span className="glass-text-primary text-lg">24/7 AI mentoring</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="text-left">
                      <h4 className="font-bold mb-6 text-white text-2xl">
                        Immersive Live Experiences
                      </h4>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                          <span className="text-white mt-1 flex-shrink-0">◇</span>
                          <span className="glass-text-primary text-lg">Real-world transformation weekends</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-white mt-1 flex-shrink-0">◇</span>
                          <span className="glass-text-primary text-lg">Curated community events</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-white mt-1 flex-shrink-0">◇</span>
                          <span className="glass-text-primary text-lg">Live mentoring & support</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            
            {/* Scroll indicator */}
            <div className="flex flex-col items-center justify-center mt-16">
              <p className="text-center italic mb-2" style={{
                fontSize: '16px',
                color: '#FFFFFF'
              }}>connect with us…</p>
              <button onClick={() => {
                const contact = document.querySelector('#contact');
                if (contact) contact.scrollIntoView({
                  behavior: 'smooth'
                });
              }} className="block w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-white cursor-pointer hover:border-t-white/70 transition-colors mx-auto"></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};