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
      className={`relative inline-flex items-center justify-center shrink-0 ${withRing ? 'bg-gradient-to-br from-amber-500/20 via-orange-500/15 to-transparent p-1 rounded-xl border border-amber-500/30 shadow-md shadow-orange-500/10' : ''}`}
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
