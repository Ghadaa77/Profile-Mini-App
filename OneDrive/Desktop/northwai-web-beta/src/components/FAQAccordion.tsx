import { useState, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 'experience',
    question: 'Do I need prior experience?',
    answer: 'No, this course is for complete beginners and advanced seekers alike. MAICOMPASS 7 meets you wherever you are in your journey.'
  },
  {
    id: 'duration',
    question: 'How much time will it take?',
    answer: 'Modules are self-paced, and most participants complete the course in 2–4 weeks. You can go faster or slower based on your schedule and needs.'
  },
  {
    id: 'refund',
    question: 'Is there a refund policy?',
    answer: 'Yes, we offer a full refund within 14 days if you don\'t feel this course is the right fit for you.'
  },
  {
    id: 'acceptance',
    question: 'What if I don\'t get accepted?',
    answer: 'You\'ll receive personalized feedback and be invited to reapply when you\'re ready. We want to ensure every participant gets the most from this experience.'
  },
  {
    id: 'different',
    question: 'What makes this different from other self-help programs?',
    answer: 'MAICOMPASS 7 combines science-based psychology with interactive storytelling and AI personalization. Instead of just learning concepts, you actively experience your transformation through the ProtaFlow methodology.'
  }
];

const FAQAccordion = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const panelRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const toggleItem = (id: string) => {
    const isOpening = openItem !== id;
    setOpenItem(openItem === id ? null : id);
    
    // Scroll into view when opening with offset for sticky header
    if (isOpening) {
      setTimeout(() => {
        const button = document.getElementById(`faq-q-${id}`);
        if (button) {
          const rect = button.getBoundingClientRect();
          const offset = 80; // Account for sticky header
          window.scrollTo({
            top: window.pageYOffset + rect.top - offset,
            behavior: 'smooth'
          });
        }
      }, 50);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent, id: string) => {
    const items = faqs.map(faq => faq.id);
    const currentIndex = items.indexOf(id);

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        const nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
        document.getElementById(`faq-q-${items[nextIndex]}`)?.focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
        document.getElementById(`faq-q-${items[prevIndex]}`)?.focus();
        break;
      case 'Home':
        event.preventDefault();
        document.getElementById(`faq-q-${items[0]}`)?.focus();
        break;
      case 'End':
        event.preventDefault();
        document.getElementById(`faq-q-${items[items.length - 1]}`)?.focus();
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        toggleItem(id);
        break;
      case 'Escape':
        event.preventDefault();
        if (openItem) {
          setOpenItem(null);
        }
        break;
    }
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq) => {
        const isOpen = openItem === faq.id;
        const panelId = `faq-a-${faq.id}`;
        const buttonId = `faq-q-${faq.id}`;
        
        return (
          <div
            key={faq.id}
            className="faq-item bg-card backdrop-blur-sm rounded-xl shadow-lg border border-border overflow-hidden"
          >
            <button
              id={buttonId}
              className="faq-q w-full px-6 py-5 text-left flex items-center justify-between hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background transition-colors duration-200 group"
              onClick={() => toggleItem(faq.id)}
              onKeyDown={(e) => handleKeyDown(e, faq.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="font-heading font-bold text-lg text-foreground pr-4 leading-tight">
                {faq.question}
              </span>
              <span 
                className="faq-icon flex-shrink-0 text-muted-foreground group-hover:text-primary group-focus:text-primary transition-colors duration-200" 
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-5 w-5" />
                ) : (
                  <Plus className="h-5 w-5" />
                )}
              </span>
            </button>
            
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              ref={(el) => (panelRefs.current[faq.id] = el)}
              className="transition-all duration-300 ease-in-out overflow-hidden"
              style={{
                maxHeight: isOpen ? `${panelRefs.current[faq.id]?.scrollHeight || 200}px` : '0px'
              }}
              hidden={!isOpen}
            >
              <div className="px-6 pb-5 pt-1">
                <p className="font-body text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FAQAccordion;