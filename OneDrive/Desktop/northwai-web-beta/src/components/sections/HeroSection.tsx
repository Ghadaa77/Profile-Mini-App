import { ScrollReveal } from "@/components/ScrollReveal";
export const HeroSection = () => {
  return <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal delay={0.2}>
              <h1 className="font-normal leading-tight text-center mb-8 animate-[gentle-float_4s_ease-in-out_infinite]" style={{
              fontSize: '60px',
              color: '#FFFFFF'
            }}>
                Find Your True North
              </h1>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <div className="glass-card max-w-md mx-auto">
                <p className="glass-text-primary text-center font-semibold text-2xl">Personalized Life Navigation System</p>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Scroll indicator */}
          <div className="flex flex-col items-center justify-center mt-12">
            <p className="text-center italic mb-2" style={{
            fontSize: '16px',
            color: '#FFFFFF'
          }}>Ready for a life with purpose?</p>
            <button onClick={() => {
            const nextSection = document.querySelector('#problem');
            if (nextSection) {
              nextSection.scrollIntoView({
                behavior: 'smooth'
              });
            }
          }} className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-white cursor-pointer hover:border-t-white/70 transition-colors" aria-label="Scroll to next section"></button>
          </div>
        </div>
      </div>
    </section>;
};