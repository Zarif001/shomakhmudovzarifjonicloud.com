import React from 'react';

export const Logo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizes = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-5xl'
  };

  return (
    <div className={`${sizes[size]} inline-flex items-center gap-2`}>
      <span className="text-4xl">🍽️</span>
      <span 
        className="font-semibold text-[#F97316]"
        style={{
          textShadow: '0 0 2px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,0.15)',
          WebkitTextStroke: '1px rgba(255,255,255,0.3)'
        }}
      >
        ObedTime
      </span>
    </div>
  );
};
