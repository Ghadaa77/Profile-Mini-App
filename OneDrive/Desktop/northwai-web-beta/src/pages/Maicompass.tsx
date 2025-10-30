import { useEffect } from 'react';
import FAQAccordion from '@/components/FAQAccordion';
import { Button } from '@/components/ui/button';
import { CheckCircle, Star, Users, BookOpen, Target, Shield, Clock, TrendingUp, Lightbulb, Brain, Heart, Rocket, Award, MapPin, Eye, Compass } from 'lucide-react';
import diamondCompass from '@/assets/diamond-compass.png';
const Maicompass = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    document.body.style.overflowX = 'hidden';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.overflowX = 'auto';
    };
  }, []);
  const scrollToSection = (sectionId: string) => {
    const section = document.querySelector(`#${sectionId}`);
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <>

      <main className="relative">
        {/* Light Elegant Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(215,45%,96%),transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(220,35%,94%),transparent_70%)]"></div>
        </div>

        {/* Hero Section */}
        <section id="hero" className="relative pt-8 md:pt-10 lg:pt-12 min-h-screen">
          <div className="container mx-auto px-6 pt-6 md:pt-8 lg:pt-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight text-foreground">
                Find clarity, purpose, and the courage to take charge of your life's story.
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-5xl mx-auto font-body leading-relaxed">
                Go from feeling lost and directionless to reconnecting with your inner compass, seeing your life as a meaningful story you can understand, shape, and live as its active hero, rather than a passive bystander.
              </p>

              {/* Video Sales Letter Placeholder */}
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-8 mb-8 max-w-2xl mx-auto border border-white/40 shadow-elegant">
                <div className="aspect-video bg-muted/20 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-muted-foreground">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <p className="text-center">Video Sales Letter</p>
                  </div>
                </div>
              </div>
              
              <Button onClick={() => scrollToSection('apply')} className="bg-primary hover:bg-primary-glow text-white font-heading font-bold text-xl px-12 py-4 rounded-full shadow-glow hover:shadow-xl transition-all duration-300 hover:scale-105">
                Apply Now to Start Your Journey
              </Button>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="problem" className="py-20 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-foreground italic">Why do so many feel lost in today's world?</h2>
              
              <div className="prose prose-lg mx-auto mb-12 text-muted-foreground">
                <p className="text-xl leading-relaxed mb-6">
                  We live in a world of <strong>fast-food happiness</strong> and endless scrolling, quick dopamine hits, and superficial fixes.
                </p>
                <p className="text-xl leading-relaxed mb-6">
                  We're <strong>more connected than ever</strong>, yet somehow… <strong>emptier than ever</strong>.
                </p>
                <p className="text-xl leading-relaxed mb-8">
                  Most of us are:
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="text-destructive mb-4">
                    <Target className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Directionless</h3>
                </div>
                
                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="text-destructive mb-4">
                    <Clock className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Overwhelmed</h3>
                </div>
                
                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="text-destructive mb-4">
                    <Users className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Passive Bystanders</h3>
                </div>
              </div>

              <div className="bg-secondary/20 p-8 rounded-lg mb-8">
                <p className="text-xl text-muted-foreground mb-4">This isn't your fault.</p>
                <p className="text-lg text-muted-foreground mb-4">
                  The modern world trains us to consume, not to <strong>create our own path</strong>.
                </p>
                <p className="text-lg text-muted-foreground italic">
                  And without a clear inner compass, we drift like a ship lost in fog.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Promise Section */}
        <section id="promise" className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-foreground italic">Imagine living as the hero of your own story.</h2>
              
              <div className="prose prose-lg mx-auto mb-12 text-muted-foreground">
                <p className="text-xl leading-relaxed mb-6">
                  What if you could finally <strong>understand your life's story</strong> and its past chapters, present challenges, and future possibilities?
                </p>
                <p className="text-xl leading-relaxed mb-8">
                  What if you had a <strong>clear inner compass</strong> guiding you through every decision and obstacle?
                </p>
              </div>

              <div className="bg-primary/10 p-8 rounded-lg mb-12 border-l-4 border-primary">
                <h3 className="text-3xl font-bold text-primary mb-4">That's what MAICOMPASS 7 delivers:</h3>
                <blockquote className="text-xl text-foreground leading-relaxed italic border-l-4 border-primary pl-4">
                  A step-by-step journey to reconnect with your inner compass, gain clarity and purpose, and take control of your story, rising as the hero of your own life.
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Method Section - ProtaFlow */}
        <section id="protaflow" className="py-20 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">A Science-Based Framework for Lasting Transformation</h2>
                
                <div className="prose prose-lg mx-auto mb-12 text-muted-foreground">
                  <p className="text-xl leading-relaxed mb-6">
                    At the heart of <em>MAICOMPASS 7</em> is <strong>ProtaFlow</strong>, a unique, science-based method co-created by experts in:
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <Brain className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Positive psychology and mental health</h4>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <BookOpen className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Next-Gen Education and leadership</h4>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <Heart className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Immersive storytelling and entertainment</h4>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <Lightbulb className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Personalized AI solutions</h4>
                  </div>
                </div>
                
                <div className="bg-primary/10 p-8 rounded-lg border border-primary/30 mb-8">
                  <blockquote className="text-lg text-foreground mb-6 italic">
                    <strong>ProtaFlow</strong> turns passive bystanders into active protagonists, guiding you step-by-step through your own hero's journey:
                  </blockquote>
                  
                  <div className="grid md:grid-cols-5 gap-4 mb-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-primary-foreground font-bold text-xl">P</span>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2"><strong>P</strong>erceive</h4>
                      <p className="text-sm text-muted-foreground">the world and your challenges</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-primary-foreground font-bold text-xl">R</span>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2"><strong>R</strong>eflect</h4>
                      <p className="text-sm text-muted-foreground">and react</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-primary-foreground font-bold text-xl">O</span>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2"><strong>O</strong>rder</h4>
                      <p className="text-sm text-muted-foreground">your path and plan</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-primary-foreground font-bold text-xl">T</span>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2"><strong>T</strong>ake action</h4>
                      <p className="text-sm text-muted-foreground">and try new ways forward</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-primary-foreground font-bold text-xl">A</span>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2"><strong>A</strong>dapt</h4>
                      <p className="text-sm text-muted-foreground">and achieve</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-xl font-semibold text-primary mb-4">So you can:</p>
                    <div className="flex flex-wrap justify-center gap-4 text-lg font-medium">
                      <span><strong>F</strong>ind your way →</span>
                      <span><strong>L</strong>ive it →</span>
                      <span><strong>O</strong>wn it →</span>
                      <span><strong>W</strong>alk it</span>
                    </div>
                  </div>
                </div>

                <blockquote className="bg-secondary/20 p-6 rounded-lg text-lg italic text-center">
                  "Tell me and I'll forget, teach me and I may remember, involve me and I'll learn."
                  <footer className="text-muted-foreground mt-2">– Benjamin Franklin</footer>
                </blockquote>

                <p className="text-xl text-muted-foreground mt-8">
                  <em>MAICOMPASS 7</em> doesn't just teach. It <strong>involves</strong> you through interactive tools, personal reflection, and guided action.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Course Breakdown - 7 Modules */}
        <section id="modules" className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">The 7-Module Journey: From Lost to Found</h2>
                <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-body leading-relaxed">
                  Each module of the <em>MAICOMPASS 7</em> online course combines <strong>video lessons, interactive tools, and guided reflections</strong>.
                </p>
                <p className="text-lg text-muted-foreground mt-4">
                  You move at your own pace while always feeling supported.
                </p>
              </div>
              
              <div className="space-y-8">
                {/* Module 1 */}
                <div className="bg-card p-8 rounded-lg border-l-4 border-primary border border-border shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-2xl">1</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">MODULE 1 – Lost in the Fog</h3>
                      <p className="text-primary font-semibold mb-4">Goal: Awareness & Curiosity</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>Identify what's keeping you stuck.</li>
                        <li>Discover your "fog factors": confusion, overwhelm, stagnation.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" /><em>Interactive Fog Map</em> to see your current state visualized.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Module 2 */}
                <div className="bg-card p-8 rounded-lg border-l-4 border-primary border border-border shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-2xl">2</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">MODULE 2 – Mapping Your Past</h3>
                      <p className="text-primary font-semibold mb-4">Goal: Understand your story</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Build a timeline of your life's key chapters.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Identify hidden patterns and cycles holding you back.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Gain relief and insight: "Ah, now I understand why this keeps happening."</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Module 3 */}
                <div className="bg-card p-8 rounded-lg border-l-4 border-primary border border-border shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-2xl">3</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">MODULE 3 – Claiming the Hero Role</h3>
                      <p className="text-primary font-semibold mb-4">Goal: Identity Shift</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Discover the roles you've been playing (Victim, Villain, Mentor, Hero).</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Learn the universal <strong>hero's journey</strong> and how it applies to your life.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Step into the role of <strong>active hero</strong>, ready to rewrite your story.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Module 4 */}
                <div className="bg-card p-8 rounded-lg border-l-4 border-primary border border-border shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-2xl">4</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">MODULE 4 – Forging the Compass</h3>
                      <p className="text-primary font-semibold mb-4">Goal: Clarity of Direction</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Identify your <strong>core values</strong> as your inner compass.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Create a <strong>True North Vision</strong> of your ideal life.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Walk away with a visual, AI-generated compass graphic.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Module 5 */}
                <div className="bg-card p-8 rounded-lg border-l-4 border-primary border border-border shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-2xl">5</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">MODULE 5 – Facing Trials</h3>
                      <p className="text-primary font-semibold mb-4">Goal: Build Resilience</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Learn powerful tools for emotional regulation and stress management.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Transform fears into growth opportunities.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Interactive mini-game: <em>Tame Your Inner Dragon.</em></li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Module 6 */}
                <div className="bg-card p-8 rounded-lg border-l-4 border-primary border border-border shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-2xl">6</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">MODULE 6 – Integration & Flow</h3>
                      <p className="text-primary font-semibold mb-4">Goal: Connect the Dots</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />See how all modules fit together in the <strong>ProtaFlow system</strong>.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Map your journey so far.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Optional group share through <strong><em>TribeHood</em></strong>.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Module 7 */}
                <div className="bg-card p-8 rounded-lg border-l-4 border-primary border border-border shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-2xl">7</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">MODULE 7 – Navigating to your True North</h3>
                      <p className="text-primary font-semibold mb-4">Goal: Inspiration & Next Steps</p>
                      <ul className="space-y-2 text-muted-foreground">
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Write your personal <strong>True North Declaration</strong>.</li>
                        <li><img src={diamondCompass} alt="" className="inline w-3 h-3 opacity-80 mr-2" />Choose your next adventure:</li>
                        <li className="ml-4">- Join <strong><em>TribeHood</em></strong>,</li>
                        <li className="ml-4">- Apply for the immersive <strong><em>MAICOMPASS 55</em> weekend</strong>,</li>
                        <li className="ml-4">- Or continue with guided mentorship.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Exclusive Bonuses */}
        <section id="bonuses" className="py-20 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">Transform Faster with These Bonuses</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="text-primary mb-4">
                    <Rocket className="h-12 w-12" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">1. Premium Personalized Apps</h3>
                  <p className="text-muted-foreground">
                    Tools that let you see your life as a story, reveal hidden patterns, and even turn key life moments into cinematic "trailers."
                  </p>
                </div>

                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="text-primary mb-4">
                    <Users className="h-12 w-12" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">2. Early Access to TribeHood</h3>
                  <p className="text-muted-foreground">
                    Join our curated community of seekers, mentors, and guides before the public launch.
                  </p>
                </div>

                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="text-primary mb-4">
                    <Heart className="h-12 w-12" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">3. Free 1-on-1 Coaching Session</h3>
                  <p className="text-muted-foreground mb-2">
                    <strong>(First 50 Users Only)</strong>
                  </p>
                  <p className="text-muted-foreground">
                    A private 30-minute session with a top expert in mental health and positive psychology.
                  </p>
                </div>

                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="text-primary mb-4">
                    <BookOpen className="h-12 w-12" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">4. Visual Cheat Sheets</h3>
                  <p className="text-muted-foreground">
                    Beautifully designed PDFs and posters that make remembering core concepts easy and fun.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Trust NorthWAI - Team */}
        <section id="team" className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">A Team of Global Experts Behind Your Transformation</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">Raúl Erdossy, CEO & Founder</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    20+ years creating world-class immersive experiences for <strong>LEGO, Red Bull, Europa-Park</strong>, and others, blending storytelling, psychology, and technology.
                  </p>
                </div>

                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Heart className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">Isabell (Chief Health & Mindset Officer)</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    10+ years guiding clients with <strong>positive psychology, CBT, and holistic life coaching</strong>.
                  </p>
                </div>

                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">Miguel (CPTO)</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    20+ years delivering <strong>cutting-edge digital products and AI personalization</strong> at global companies like DataCamp, Wayfair, and Zalando.
                  </p>
                </div>

                <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">Chrissie Sorenson (Educational Advisor)</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    Expert in building transformational learning systems with decades of leadership experience.
                  </p>
                </div>
              </div>

              <div className="text-center mt-12">
                <p className="text-xl text-muted-foreground">
                  Together, they created <strong>ProtaFlow</strong>, combining science, storytelling, and technology to help you <strong>become the hero of your own story</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MAICOMPASS 55 */}
        <section id="maicompass55" className="py-20 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">Take Your Journey Into the Real World</h2>
              
              <div className="prose prose-lg mx-auto mb-8 text-muted-foreground">
                <p className="text-xl leading-relaxed mb-6">
                  MAICOMPASS 7 is just the beginning.
                </p>
                <p className="text-xl leading-relaxed mb-6">
                  Graduates can apply for <strong>MAICOMPASS 55</strong>, our premium <strong>55-hour immersive experience</strong> — where you step into a personalized, movie-like weekend designed to activate everything you've learned.
                </p>
                <p className="text-lg leading-relaxed mb-8 italic">
                  Think <em>The Game</em> (1997 film) — but transformational, safe, and deeply meaningful.
                </p>
              </div>

              <div className="bg-card p-8 rounded-lg border border-border shadow-lg mb-8">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">MAICOMPASS 55</h3>
                </div>
                <p className="text-3xl font-bold text-primary mb-2">€3,450 per person</p>
                <p className="text-muted-foreground">Limited spots, application required.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action with Scarcity */}
        <section id="apply" className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-foreground">Are You Ready to Find Your True North?</h2>
              
              <div className="prose prose-lg mx-auto mb-12 text-muted-foreground">
                <p className="text-xl leading-relaxed mb-6">
                  Enrollment is <strong>application-based</strong> to ensure every participant is ready for this journey.
                </p>
                <p className="text-xl leading-relaxed mb-8">
                  We limit spaces to maintain a deeply <strong>personalized, high-touch experience</strong>.
                </p>
              </div>

              <div className="bg-primary/10 p-8 rounded-lg border border-primary/30 mb-8">
                <p className="text-lg text-muted-foreground mb-4">
                  <strong>Note:</strong> First 50 applicants receive a <strong>free 1-on-1 coaching session</strong> with a top mindset / CBT expert.
                </p>
              </div>

              <Button onClick={() => scrollToSection('apply')} className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading font-bold text-2xl px-16 py-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200">
                Apply Now – Begin Your Journey
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">Frequently Asked Questions</h2>
              </div>
              
              <FAQAccordion />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="final-cta" className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <blockquote className="text-2xl md:text-3xl font-heading italic mb-8 text-muted-foreground leading-relaxed">
                "The longer you stay lost, the harder it becomes to find your way.
              </blockquote>
              <p className="text-xl md:text-2xl font-heading font-bold mb-12 text-foreground">
                Begin your journey today and awaken your inner compass."
              </p>
              
              <Button onClick={() => scrollToSection('apply')} className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading font-bold text-2xl px-16 py-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200">
                Apply Now – Start Your Journey
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>;
};
export default Maicompass;