import React from 'react';
import { Star, Clock, Calendar, ShieldAlert, Ticket, Play, ArrowLeft, Film } from 'lucide-react';
import { Movie } from '../types';
import { useMovieDetails } from '../hooks/useTMDb';

interface MovieDetailsPageProps {
  movieId: string;
  onBack: () => void;
  onBookNow: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
}

export const MovieDetailsPage: React.FC<MovieDetailsPageProps> = ({
  movieId,
  onBack,
  onBookNow,
  onWatchTrailer,
  onSelectMovie
}) => {
  const { movieDetails, loading, error } = useMovieDetails(movieId);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-4 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-[#E50914] border-t-transparent animate-spin" />
        <p className="text-sm font-semibold text-slate-300">Loading TMDb Movie Details...</p>
      </div>
    );
  }

  if (error || !movieDetails) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-4 text-center">
        <p className="text-red-400 font-bold">{error || 'Movie not found.'}</p>
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold"
        >
          Back to Roster
        </button>
      </div>
    );
  }

  const movie = movieDetails;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition text-xs font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Cinema Roster</span>
      </button>

      {/* Hero Backdrop Header */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-800 h-80 sm:h-96">
        <img
          src={movie.backdrop || movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/50 to-transparent" />

        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-6">
          <div className="flex items-end gap-6">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-32 h-48 rounded-2xl object-cover border-2 border-slate-700 shadow-2xl hidden md:block shrink-0"
            />
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-[#E50914] text-white text-xs font-black uppercase tracking-wider">
                Official TMDb Page
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-white drop-shadow-md">
                {movie.title}
              </h1>
              {movie.subtitle && (
                <p className="text-sm font-bold text-amber-400">{movie.subtitle}</p>
              )}
            </div>
          </div>

          <button
            onClick={() => onWatchTrailer(movie)}
            className="px-5 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-amber-400 font-bold text-xs flex items-center gap-2 shadow-xl shrink-0"
          >
            <Play className="w-4 h-4 fill-amber-400" />
            <span>Play Official Trailer</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-3xl bg-[#1E1E2F] border border-slate-800">
        <div className="flex items-center gap-3">
          <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
          <div>
            <div className="text-base font-black text-white">{movie.rating} / 10</div>
            <div className="text-xs text-slate-400">{movie.votesCount} Rating Votes</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Clock className="w-6 h-6 text-slate-400" />
          <div>
            <div className="text-sm font-bold text-white">{movie.duration}</div>
            <div className="text-xs text-slate-400">Runtime</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-amber-400" />
          <div>
            <div className="text-sm font-bold text-white">{movie.releaseDate}</div>
            <div className="text-xs text-slate-400">Release Date</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-blue-400" />
          <div>
            <div className="text-sm font-bold text-white">{movie.certificate}</div>
            <div className="text-xs text-slate-400">CBFC Rating</div>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="p-6 rounded-3xl bg-[#1E1E2F] border border-slate-800 space-y-3">
        <h3 className="text-sm font-black text-white uppercase tracking-wider">Overview</h3>
        <p className="text-slate-300 text-sm leading-relaxed">{movie.overview || movie.plot}</p>
      </div>

      {/* Cast */}
      {movie.cast && movie.cast.length > 0 && (
        <div className="p-6 rounded-3xl bg-[#1E1E2F] border border-slate-800 space-y-4">
          <h3 className="text-sm font-black text-white uppercase tracking-wider">Star Cast & Crew</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {movie.cast.map((c) => (
              <div key={c.id} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
                <img src={c.image} alt={c.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className="overflow-hidden min-w-0">
                  <h4 className="font-bold text-xs text-white truncate">{c.name}</h4>
                  <p className="text-[11px] text-[#E50914] truncate">{c.characterName || c.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similar Movies */}
      {movie.similarMovies && movie.similarMovies.length > 0 && (
        <div className="p-6 rounded-3xl bg-[#1E1E2F] border border-slate-800 space-y-4">
          <h3 className="text-sm font-black text-white uppercase tracking-wider">Similar Recommended Movies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {movie.similarMovies.map((sim) => (
              <div
                key={sim.id}
                onClick={() => onSelectMovie(sim)}
                className="group bg-slate-900 border border-slate-800 rounded-2xl p-2 cursor-pointer hover:border-[#E50914] transition"
              >
                <img src={sim.poster} alt={sim.title} className="w-full aspect-[2/3] object-cover rounded-xl" />
                <h4 className="font-bold text-xs text-white mt-2 truncate group-hover:text-[#E50914]">{sim.title}</h4>
                <div className="flex items-center gap-1 text-[10px] text-amber-400 mt-1">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <span>{sim.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews */}
      {movie.reviews && movie.reviews.length > 0 && (
        <div className="p-6 rounded-3xl bg-[#1E1E2F] border border-slate-800 space-y-4">
          <h3 className="text-sm font-black text-white uppercase tracking-wider">User Reviews</h3>
          <div className="space-y-3">
            {movie.reviews.slice(0, 4).map((r) => (
              <div key={r.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">{r.author}</span>
                  {r.author_details?.rating && (
                    <span className="text-amber-400 text-xs font-bold">{r.author_details.rating} / 10 ★</span>
                  )}
                </div>
                <p className="text-xs text-slate-300 line-clamp-3">{r.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sticky CTA */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
        <div>
          <span className="text-xs text-slate-400">Ready to watch in cinema?</span>
          <div className="text-lg font-black text-white">{movie.title}</div>
        </div>
        <button
          onClick={() => onBookNow(movie)}
          className="px-8 py-4 rounded-2xl bg-[#E50914] hover:bg-red-600 text-white font-black text-sm shadow-xl flex items-center gap-2"
        >
          <Ticket className="w-5 h-5" />
          <span>BOOK TICKETS</span>
        </button>
      </div>

    </div>
  );
};
