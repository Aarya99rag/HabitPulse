import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
  style?: React.CSSProperties;
}

export default function Card({
  children,
  className = '',
  hover = false,
  gradient = false,
  style,
}: CardProps) {
  const baseStyles = 'rounded-xl transition-all duration-300';
  const glassStyles = gradient
    ? 'glass-card bg-gradient-card'
    : 'glass-card';
  const hoverStyles = hover
    ? 'hover:scale-105 hover:shadow-2xl cursor-pointer'
    : '';

  return (
    <div className={`${baseStyles} ${glassStyles} ${hoverStyles} ${className}`} style={style}>
      {children}
    </div>
  );
}
