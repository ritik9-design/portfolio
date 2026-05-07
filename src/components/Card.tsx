import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = true }: CardProps) {
  const hoverClass = hover ? 'hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20' : '';
  
  return (
    <div className={`bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 transition-all duration-300 ${hoverClass} ${className}`}>
      {children}
    </div>
  );
}
