import { ScrollReveal } from "@/components/ScrollReveal";

export const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="max-w-4xl mx-auto text-center">
            {/* Section Title */}
            <ScrollReveal delay={0.2}>
              <h2 className="font-normal leading-tight text-center mb-8" style={{
                fontSize: '28px',
                color: '#FFFFFF'
              }}>
                About Northwai
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="glass-card max-w-3xl mx-auto">
                <p className="glass-text-primary text-center mb-6 text-xl">
                  At <span className="font-semibold">Northwai</span>, we empower people to navigate to their <span className="text-white font-semibold">true north</span> and live with clarity and purpose.
                </p>
                
                <p className="glass-text-secondary text-center text-lg">
                  We blend <span className="text-white">personalized life navigation tools</span> with <span className="text-white">real-world experiences</span> to ignite lasting <span className="font-semibold">transformation</span> and <span className="font-semibold">fulfillment</span>.
                </p>
              </div>
            </ScrollReveal>
            
            {/* Scroll indicator */}
            <div className="flex flex-col items-center justify-center mt-12">
              <p className="text-center italic mb-2" style={{
              fontSize: '16px',
              color: '#FFFFFF'
            }}>meet the crew…</p>
              <button onClick={() => {
              const nextSection = document.querySelector('#tribe');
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