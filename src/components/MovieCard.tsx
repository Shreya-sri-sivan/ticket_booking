import React from 'react';
import { Star, Ticket, Play, Info, Calendar, Clock } from 'lucide-react';
import { Movie } from '../types';
import { SmartImage } from './SmartImage';

interface MovieCardProps {
  movie: Movie;
  onSelectMovie: (movie: Movie) => void;
  onBookNow: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  onSelectMovie,
  onBookNow,
  onWatchTrailer
}) => {
  return (
    <div className="group relative bg-[#1E1E2F]/90 border border-slate-800 hover:border-[#E50914]/60 rounded-3xl overflow-hidden transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#E50914]/20 flex flex-col h-full">
      
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-900 cursor-pointer" onClick={() => onSelectMovie(movie)}>
        <SmartImage
          src={movie.poster}
          alt={movie.title}
          fallbackType="movie"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E2F] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-md border border-slate-700 text-amber-400 text-xs font-black flex items-center gap-1 shadow-md">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{movie.rating}</span>
          </span>

          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-md ${
            movie.certificate === 'A' 
              ? 'bg-red-700 text-white border border-red-500 shadow-red-600/30' 
              : 'bg-[#E50914] text-white'
          }`}>
            {movie.certificate === 'A' ? 'A (18+)' : movie.certificate}
          </span>
        </div>

        {/* Quick Play Trailer Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 bg-slate-950/40 backdrop-blur-[2px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onWatchTrailer(movie);
            }}
            className="w-12 h-12 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition"
            title="Watch Trailer"
          >
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </button>
        </div>
      </div>

      {/* Card Body Info */}
      <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={() => onSelectMovie(movie)}
              className="font-black text-lg text-white group-hover:text-[#E50914] transition cursor-pointer line-clamp-1"
            >
              {movie.title}
            </h3>
          </div>

          {movie.subtitle && (
            <p className="text-xs font-bold text-amber-400/90 line-clamp-1 mt-0.5">
              {movie.subtitle}
            </p>
          )}

          {/* Release date & duration */}
          <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-500" />
              <span>{movie.releaseDate}</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-500" />
              <span>{movie.duration}</span>
            </span>
          </div>

          <div className="text-[11px] text-slate-300 font-medium mt-1">
            {movie.genres.join(' • ')}
          </div>

          {/* Languages & Formats */}
          <div className="flex flex-wrap items-center gap-1 mt-2">
            {movie.languages.slice(0, 3).map((lang) => (
              <span
                key={lang}
                className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-semibold"
              >
                {lang}
              </span>
            ))}
            {movie.languages.length > 3 && (
              <span className="text-[10px] text-slate-500 font-bold">
                +{movie.languages.length - 3}
              </span>
            )}
          </div>

          {/* Overview / Plot snippet */}
          <p className="text-[11px] text-slate-400 line-clamp-2 mt-2 leading-relaxed">
            {movie.overview || movie.plot}
          </p>
        </div>

        {/* Cast Preview */}
        {movie.cast && movie.cast.length > 0 && (
          <div className="pt-2 border-t border-slate-800/80">
            <div className="text-[10px] uppercase font-bold text-slate-400 mb-0.5">Starring:</div>
            <p className="text-xs text-slate-300 font-medium truncate">
              {movie.cast.map((c) => c.name).join(', ')}
            </p>
          </div>
        )}

        {/* Action CTAs */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={() => onSelectMovie(movie)}
            className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-xs border border-slate-700 transition flex items-center justify-center gap-1"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>

          <button
            onClick={() => onBookNow(movie)}
            className="py-2.5 px-3 rounded-xl bg-[#E50914] hover:bg-red-600 text-white font-black text-xs shadow-lg shadow-[#E50914]/30 transition active:scale-95 flex items-center justify-center gap-1"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Book</span>
          </button>
        </div>

      </div>
    </div>
  );
};

