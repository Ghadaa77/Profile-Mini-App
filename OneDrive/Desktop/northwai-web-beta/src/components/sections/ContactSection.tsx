import { useState } from 'react';
import { Mail } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';

export const ContactSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setError('Please enter a valid email.');
      return;
    }
    
    // Success state
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-24 relative">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal delay={0.2}>
              <div className="glass-card max-w-2xl mx-auto">
                {/* Icon above Connect */}
                <div className="flex justify-center mb-6">
                  <Mail className="w-12 h-12 text-northwai-blue" />
                </div>
                
                <h2 className="font-bold mb-8 leading-tight text-center text-3xl glass-text-primary">
                  Connect
                </h2>
                
                <p className="max-w-2xl mx-auto mb-12 text-center text-lg glass-text-secondary">
                  Every end is a new beginning. Let's explore what comes next.
                </p>
                
                {/* Email capture form */}
                <div className="max-w-md mx-auto mb-8">
                  {isSubmitted ? (
                    <div className="text-center">
                      <p className="glass-text-primary text-lg mb-4">Thanks! We'll be in touch soon.</p>
                      <button 
                        onClick={() => setIsSubmitted(false)}
                        className="text-sm underline hover:no-underline transition-all text-northwai-blue"
                      >
                        Submit another email
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          required
                          className="w-full px-4 py-3 rounded-lg bg-black/20 backdrop-blur-sm border border-white/20 glass-text-primary placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-northwai-blue focus:border-transparent transition-all"
                        />
                        {error && (
                          <p className="text-red-400 text-sm mt-2">{error}</p>
                        )}
                      </div>
                      <button
                        type="submit"
                        className="w-full px-6 py-3 font-bold rounded-lg bg-northwai-blue text-black transition-all hover:brightness-110 hover:scale-[1.02]"
                      >
                        Subscribe to our mailing list
                      </button>
                    </form>
                  )}
                </div>
                
                <p className="text-center glass-text-secondary">
                  Global explorers welcome
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};