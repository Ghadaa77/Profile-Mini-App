import { cn } from '@/lib/utils';

interface JourneySectionProps {
  id: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const JourneySection = ({ 
  id, 
  className, 
  style,
  children
}: JourneySectionProps) => {
  return (
    <section 
      id={id}
      className={cn('journey-section', className)}
      style={style}
    >
      {children}
    </section>
  );
};