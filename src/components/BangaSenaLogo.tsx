import React from 'react';

interface BangaSenaLogoProps {
  className?: string;
  size?: number | string;
  withRing?: boolean;
}

export const BangaSenaLogo: React.FC<BangaSenaLogoProps> = ({ 
  className = "w-9 h-9", 
  size,
  withRing = true 
}) => {
  return (
    <div 
      className={`relative inline-flex items-center justify-center shrink-0 ${
        withRing 
          ? 'bg-white p-1 rounded-2xl border border-orange-200/80 shadow-md shadow-orange-500/10' 
          : ''
      }`}
      style={size ? { width: size, height: size } : undefined}
    >
      <img
        src="/banga-sena-logo.svg"
        alt="Banga Sena (বঙ্গ সেনা) Official Tiger Emblem"
        className={`object-contain transition-transform duration-300 hover:scale-105 ${className}`}
        style={size ? { width: '100%', height: '100%' } : undefined}
      />
    </div>
  );
};
