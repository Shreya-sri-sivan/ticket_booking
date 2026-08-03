import React, { useState } from 'react';
import { Film, User as UserIcon } from 'lucide-react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackType?: 'movie' | 'cast' | 'theatre' | 'food';
  fallbackText?: string;
  className?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  fallbackType = 'movie',
  fallbackText,
  className = '',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    const textToShow = fallbackText || alt || 'CineVerse';
    
    if (fallbackType === 'cast') {
      const initials = textToShow
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

      return (
        <div
          className={`bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/60 text-slate-200 flex flex-col items-center justify-center font-bold select-none p-2 text-center ${className}`}
        >
          <div className="w-10 h-10 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 flex items-center justify-center text-[#E50914] text-base mb-1">
            {initials || <UserIcon className="w-5 h-5" />}
          </div>
          <span className="text-xs font-medium text-slate-300 line-clamp-1">{textToShow}</span>
        </div>
      );
    }

    if (fallbackType === 'food') {
      return (
        <div
          className={`bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950 border border-amber-500/20 text-amber-300 flex flex-col items-center justify-center p-3 text-center ${className}`}
        >
          <span className="text-2xl mb-1">🍿</span>
          <span className="text-xs font-semibold text-amber-200">{textToShow}</span>
        </div>
      );
    }

    // Default Movie Poster / Backdrop Fallback
    return (
      <div
        className={`bg-gradient-to-br from-slate-900 via-[#1E1E2F] to-[#0F172A] border border-slate-700/50 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden group ${className}`}
      >
        <div className="absolute inset-0 bg-radial from-[#E50914]/10 to-transparent pointer-events-none" />
        <div className="w-12 h-12 rounded-2xl bg-[#E50914]/20 border border-[#E50914]/40 flex items-center justify-center text-[#E50914] mb-2 shadow-lg shadow-[#E50914]/20">
          <Film className="w-6 h-6" />
        </div>
        <span className="font-bold text-sm text-slate-100 max-w-[85%] line-clamp-2 leading-tight">
          {textToShow}
        </span>
        <span className="text-[10px] uppercase tracking-widest text-[#FACC15] mt-1 font-semibold">
          CINEVERSE CINEMA
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-800/80 animate-pulse flex items-center justify-center">
          <Film className="w-6 h-6 text-slate-600" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
};
