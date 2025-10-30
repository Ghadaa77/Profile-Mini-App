import { ScrollReveal } from "@/components/ScrollReveal";

export const MaicompassSystemSection = () => {
  return (
    <section id="maicompass-system" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="max-w-6xl mx-auto text-center space-y-12">
            {/* Title outside card */}
            <ScrollReveal delay={0.2}>
              <h2 className="font-normal leading-tight text-center mb-8" style={{
                fontSize: '28px',
                color: '#FFFFFF'
              }}>
                The Maiwai System guides you toward your true north with:
              </h2>
            </ScrollReveal>
            
            {/* Card with content */}
            <ScrollReveal delay={0.3}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 max-w-5xl mx-auto">
                {/* Two column layout */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left column - Personalized Digital Tools */}
                  <div className="text-left">
                    <h3 className="font-bold mb-6 text-center" style={{
                      fontSize: '24px',
                      color: '#FFFFFF'
                    }}>
                      Personalized Digital Tools
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <span className="text-white mt-1" style={{ fontSize: '12px' }}>◆</span>
                        <p className="text-white" style={{ fontSize: '18px' }}>Life navigation courses</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-white mt-1" style={{ fontSize: '12px' }}>◆</span>
                        <p className="text-white" style={{ fontSize: '18px' }}>Purpose discovery maps</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-white mt-1" style={{ fontSize: '12px' }}>◆</span>
                        <p className="text-white" style={{ fontSize: '18px' }}>24/7 AI mentoring</p>
                      </div>
                    </div>
                  </div>

                  {/* Right column - Immersive Live Experiences */}
                  <div className="text-left">
                    <h3 className="font-bold mb-6 text-center" style={{
                      fontSize: '24px',
                      color: '#FFFFFF'
                    }}>
                      Immersive Live Experiences
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <span className="text-white mt-1" style={{ fontSize: '12px' }}>◆</span>
                        <p className="text-white" style={{ fontSize: '18px' }}>Real-world transformation weekends</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-white mt-1" style={{ fontSize: '12px' }}>◆</span>
                        <p className="text-white" style={{ fontSize: '18px' }}>Curated community events</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-white mt-1" style={{ fontSize: '12px' }}>◆</span>
                        <p className="text-white" style={{ fontSize: '18px' }}>Live mentoring & support</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Scroll indicator */}
            <div className="flex flex-col items-center justify-center mt-12">
              <p className="text-center italic mb-2" style={{ fontSize: '16px', color: '#FFFFFF' }}>connect with us...</p>
              <button onClick={() => {
                const nextSection = document.querySelector('#about');
                if (nextSection) {
                  nextSection.scrollIntoView({ behavior: 'smooth' });
                }
              }} className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-white cursor-pointer hover:border-t-white/70 transition-colors" aria-label="Scroll to next section"></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
