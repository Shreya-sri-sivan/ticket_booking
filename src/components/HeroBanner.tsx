import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Ticket, Star, Clock, ShieldAlert, Sparkles, User } from 'lucide-react';
import { Movie } from '../types';
import { SmartImage } from './SmartImage';

interface HeroBannerProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  onBookNow: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  movies,
  onSelectMovie,
  onBookNow,
  onWatchTrailer
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeMovie = movies[currentIndex] || movies[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [movies.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  if (!activeMovie) return null;

  return (
    <div className="relative w-full h-[520px] sm:h-[580px] lg:h-[640px] bg-slate-950 overflow-hidden text-white select-none">
      
      {/* Background Backdrop Image */}
      <div className="absolute inset-0">
        <SmartImage
          src={activeMovie.backdrop || activeMovie.poster}
          alt={activeMovie.title}
          fallbackType="movie"
          className="w-full h-full object-cover scale-105 transition-all duration-1000 brightness-75"
        />
        {/* Dark Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent" />
      </div>

      {/* Content Area */}
      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full pt-8">
          
          {/* Left Text & Info (8 cols) */}
          <div className="lg:col-span-8 space-y-4 animate-in fade-in slide-in-from-left duration-500">
            
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#E50914] text-white text-xs font-black tracking-wider uppercase shadow-lg shadow-[#E50914]/40">
                In Theatres Now
              </span>

              <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-[#FACC15] text-xs font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{activeMovie.rating} IMDb</span>
                <span className="text-slate-400 font-normal">({activeMovie.votesCount})</span>
              </span>

              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-blue-400" />
                <span>{activeMovie.certificate}</span>
              </span>

              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{activeMovie.duration}</span>
              </span>
            </div>

            {/* Movie Title */}
            <div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white drop-shadow-md leading-tight">
                {activeMovie.title}
              </h1>
              {activeMovie.subtitle && (
                <p className="text-lg sm:text-xl font-bold text-amber-400 mt-1 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{activeMovie.subtitle}</span>
                </p>
              )}
            </div>

            {/* Languages & Formats */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-400">Available in:</span>
              {activeMovie.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-2.5 py-0.5 rounded-md bg-slate-800/90 text-slate-200 border border-slate-700 text-xs font-medium"
                >
                  {lang}
                </span>
              ))}
              <span className="text-slate-600 mx-1">•</span>
              {activeMovie.formats.map((fmt) => (
                <span
                  key={fmt}
                  className="px-2 py-0.5 rounded bg-red-950/60 border border-red-500/40 text-red-300 text-[11px] font-bold"
                >
                  {fmt}
                </span>
              ))}
            </div>

            {/* Synopsis Plot */}
            <p className="text-sm text-slate-300 max-w-2xl line-clamp-2 sm:line-clamp-3 leading-relaxed font-normal">
              {activeMovie.plot}
            </p>

            {/* Cast Highlights */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Starring Official Cast:
              </div>
              <div className="flex flex-wrap gap-2">
                {activeMovie.cast.map((actor) => (
                  <div
                    key={actor.id}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-200 shadow-md"
                  >
                    <User className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                    <span className="font-bold text-white">{actor.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium">({actor.characterName || actor.role})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => onBookNow(activeMovie)}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#E50914] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-black text-sm shadow-xl shadow-[#E50914]/40 hover:shadow-[#E50914]/60 transition active:scale-95 flex items-center gap-2.5"
              >
                <Ticket className="w-5 h-5" />
                <span>BOOK TICKETS NOW</span>
              </button>

              <button
                onClick={() => onWatchTrailer(activeMovie)}
                className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm transition active:scale-95 flex items-center gap-2"
              >
                <Play className="w-4 h-4 text-[#FACC15] fill-amber-400" />
                <span>Watch Official Trailer</span>
              </button>

              <button
                onClick={() => onSelectMovie(activeMovie)}
                className="text-xs text-slate-400 hover:text-white underline underline-offset-4 transition font-medium"
              >
                View Full Cast Details & Bios
              </button>
            </div>
          </div>

          {/* Right Poster Showcase (4 cols) */}
          <div className="hidden lg:col-span-4 lg:flex justify-end animate-in fade-in slide-in-from-right duration-500">
            <div
              onClick={() => onSelectMovie(activeMovie)}
              className="relative w-72 rounded-3xl overflow-hidden border-2 border-slate-700/80 shadow-2xl shadow-black group cursor-pointer hover:border-[#E50914] transition duration-300"
            >
              <SmartImage
                src={activeMovie.poster}
                alt={activeMovie.title}
                fallbackType="movie"
                className="w-full h-96 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <span className="text-xs font-bold text-[#FACC15] uppercase tracking-widest block">
                  Directed by {activeMovie.director}
                </span>
                <span className="text-[11px] text-slate-300 font-medium">
                  Click to view full details
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Manual Arrow Controls (< and >) */}
      <button
        onClick={handlePrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 border border-slate-700/80 hover:bg-[#E50914] text-slate-200 hover:text-white flex items-center justify-center transition shadow-2xl z-20 group"
        aria-label="Previous movie banner"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 border border-slate-700/80 hover:bg-[#E50914] text-slate-200 hover:text-white flex items-center justify-center transition shadow-2xl z-20 group"
        aria-label="Next movie banner"
      >
        <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition" />
      </button>

      {/* Slide Indicators Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {movies.map((m, idx) => (
          <button
            key={m.id}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === idx ? 'w-8 bg-[#E50914]' : 'w-2 bg-slate-600 hover:bg-slate-400'
            }`}
            aria-label={`Go to banner slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
