import { useEffect } from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { VisionSection } from '@/components/sections/VisionSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { CrewSection } from '@/components/sections/CrewSection';
import { MissionPurposeSection } from '@/components/sections/MissionPurposeSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { NavigationBar } from '@/components/NavigationBar';
import { GlobalVideoBackground } from '@/components/GlobalVideoBackground';
import { VIDEO_SECTIONS } from '@/constants/videos';

const Index = () => {
  useEffect(() => {
    // Circle-style smooth scroll with momentum
    document.documentElement.style.scrollBehavior = 'auto'; // Disable native smooth scroll for GSAP control
    
    // Disable horizontal overflow
    document.body.style.overflowX = 'hidden';
    
    // Optimize scroll performance
    document.documentElement.style.scrollPaddingTop = '0px';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.overflowX = 'auto';
    };
  }, []);

  return (
    <>
      <GlobalVideoBackground sections={VIDEO_SECTIONS} />
      <NavigationBar />
      <main className="relative" style={{ zIndex: 1 }}>
        <HeroSection />
        <ProblemSection />
        <VisionSection />
        <AboutSection />
        <CrewSection />
        <MissionPurposeSection />
        <ContactSection />
      </main>
    </>
  );
};

export default Index;