const crewMembers = [{
  name: "Raúl Erdossy",
  role: "Founder & CEO",
  description: "Visionary leader",
  image: "/images/raul-photo.png",
  linkedin: "https://www.linkedin.com/in/raul-erdossy/"
}, {
  name: "Miguel Angel Rodriguez",
  role: "Co-Founder & CPTO",
  description: "Tech strategist",
  image: "/images/miguel-photo.png",
  linkedin: "https://www.linkedin.com/in/miguelangelrodriguez/"
}, {
  name: "Ghada Mejri",
  role: "Software Engineer",
  description: "Purpose-driven builder",
  image: "/images/ghada-photo.png",
  linkedin: "https://www.linkedin.com/in/ghada-mejri-928b1b227/"
}, {
  name: "Bochra Allagui",
  role: "Software Engineer",
  description: "Purpose-driven builder",
  image: "/images/bochra-photo.png",
  linkedin: "https://www.linkedin.com/in/bochra-allagui-3284a3217/"
}, {
  name: "Isabell Motzkus",
  role: "Health and Mindset Advisor",
  description: "M.D. and Positive Psychology Expert",
  image: "/images/isabel-photo.png",
  linkedin: "https://www.linkedin.com/in/isabell-motzkus/"
}, {
  name: "Chrissie Sorenson",
  role: "Education and Community Advisor", 
  description: "International Education Expert",
  image: "/images/chrissie-photo.png",
  linkedin: "https://www.linkedin.com/in/cpjsorenson/"
}];

import { ScrollReveal } from '@/components/ScrollReveal';

export const CrewSection = () => {
  return (
    <section id="tribe" className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <ScrollReveal delay={0.2}>
              <div className="text-center mb-16">
                <h3 className="font-bold mb-4 text-center text-white" style={{ fontSize: '36px' }}>
                  The Northwai Crew
                </h3>
                <p className="text-center" style={{ fontSize: '18px', color: '#FFFFFF' }}>
                  A diverse team of experts united by a shared mission to help people find their true north.
                </p>
              </div>
            </ScrollReveal>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {crewMembers.map((member, index) => (
              <ScrollReveal key={index} delay={0.1 * (index + 1)}>
                <div className="glass-card glass-card-sm text-center">
                  {member.linkedin ? (
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden bg-gray-600 hover:ring-2 hover:ring-northwai-blue transition-all duration-300"
                    >
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover object-center" />
                    </a>
                  ) : (
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden bg-gray-600">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover object-center" />
                    </div>
                  )}
                  {member.linkedin ? (
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xl font-bold glass-text-primary mb-2 hover:text-northwai-blue transition-colors duration-300 inline-block"
                    >
                      {member.name}
                    </a>
                  ) : (
                    <h4 className="text-xl font-bold glass-text-primary mb-2">
                      {member.name}
                    </h4>
                  )}
                  <p className="font-semibold text-white mb-2 text-base">
                    {member.role}
                  </p>
                  {member.description && (
                    <p className="glass-text-secondary text-sm">
                      {member.description}
                    </p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Team Banner */}
          

            {/* Scroll indicator */}
            <div className="flex flex-col items-center justify-center mt-16">
              <p className="text-center italic mb-2" style={{ fontSize: '16px', color: '#FFFFFF' }}>our flagship system…</p>
              <button onClick={() => {
                const nextSection = document.querySelector('#mission');
                if (nextSection) {
                  nextSection.scrollIntoView({ behavior: 'smooth' });
                }
              }} className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-white cursor-pointer hover:border-t-white/70 transition-colors"></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};