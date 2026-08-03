import React, { useState } from 'react';
import { X, Star, Clock, ShieldAlert, Ticket, Play, User as UserIcon, Film, Sparkles, Calendar, MessageSquare, ThumbsUp } from 'lucide-react';
import { Movie } from '../types';
import { SmartImage } from './SmartImage';
import { useMovieDetails } from '../hooks/useTMDb';

interface MovieDetailsModalProps {
  movie: Movie | null;
  onClose: () => void;
  onBookNow: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
  onSelectMovie?: (movie: Movie) => void;
}

export const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({
  movie: initialMovie,
  onClose,
  onBookNow,
  onWatchTrailer,
  onSelectMovie
}) => {
  if (!initialMovie) return null;

  // Fetch full live TMDb movie details including cast, similar movies, reviews, videos
  const { movieDetails, loading, error } = useMovieDetails(initialMovie.id);

  const movie = movieDetails || initialMovie;
  const [activeTab, setActiveTab] = useState<'overview' | 'similar' | 'reviews'>('overview');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div 
        className="relative w-full max-w-4xl bg-[#1E1E2F] border border-slate-700 rounded-3xl shadow-2xl shadow-black overflow-hidden text-slate-100 my-8 max-h-[90vh] flex flex-col"
        id="movie-details-modal"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-[#E50914] text-slate-300 hover:text-white flex items-center justify-center transition shadow-lg border border-slate-700"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Modal Container */}
        <div className="overflow-y-auto flex-1">
          {/* Hero Backdrop Header */}
          <div className="relative h-64 sm:h-80 overflow-hidden">
            <SmartImage
              src={movie.backdrop || movie.poster}
              alt={movie.title}
              fallbackType="movie"
              className="w-full h-full object-cover brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E2F] via-[#1E1E2F]/60 to-transparent" />

            {/* Poster & Main Header Info */}
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-24 h-36 sm:w-28 sm:h-40 rounded-xl object-cover border-2 border-slate-700 shadow-xl hidden sm:block shrink-0"
                />
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#E50914] text-white text-xs font-black uppercase tracking-wider">
                    TMDb Verified Roster
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black text-white mt-1 drop-shadow-lg">
                    {movie.title}
                  </h2>
                  {movie.subtitle && (
                    <p className="text-sm font-bold text-amber-400 flex items-center gap-1.5 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{movie.subtitle}</span>
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() => onWatchTrailer(movie)}
                className="px-4 py-2.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-amber-400 font-bold text-xs flex items-center gap-2 shadow-xl shrink-0"
              >
                <Play className="w-4 h-4 fill-amber-400" />
                <span className="hidden sm:inline">Play Trailer</span>
              </button>
            </div>
          </div>

          {/* Main Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Key Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400 shrink-0" />
                <div>
                  <div className="text-sm font-black text-white">{movie.rating} / 10</div>
                  <div className="text-[10px] text-slate-400">{movie.votesCount} Votes</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-slate-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">{movie.duration}</div>
                  <div className="text-[10px] text-slate-400">Run Time</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">{movie.releaseDate}</div>
                  <div className="text-[10px] text-slate-400">Release Date</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <ShieldAlert className={`w-5 h-5 ${movie.certificate === 'A' ? 'text-red-500' : 'text-blue-400'} shrink-0`} />
                <div>
                  <div className={`text-xs font-bold ${movie.certificate === 'A' ? 'text-red-400' : 'text-white'}`}>
                    {movie.certificate} {movie.certificate === 'A' ? '(18+)' : ''}
                  </div>
                  <div className="text-[10px] text-slate-400">Certificate</div>
                </div>
              </div>
            </div>

            {/* Languages & Formats Badges */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Genres & Audio Languages:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {movie.genres.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 text-xs font-bold"
                  >
                    {g}
                  </span>
                ))}
                <span className="text-slate-600">|</span>
                {movie.languages.map((l) => (
                  <span
                    key={l}
                    className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center border-b border-slate-800 gap-4 text-xs font-bold">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-3 border-b-2 transition ${
                  activeTab === 'overview'
                    ? 'border-[#E50914] text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Overview & Cast
              </button>
              <button
                onClick={() => setActiveTab('similar')}
                className={`pb-3 border-b-2 transition flex items-center gap-1.5 ${
                  activeTab === 'similar'
                    ? 'border-[#E50914] text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>Similar Movies</span>
                {movie.similarMovies && (
                  <span className="px-1.5 py-0.5 rounded-full bg-slate-800 text-[10px]">
                    {movie.similarMovies.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 border-b-2 transition flex items-center gap-1.5 ${
                  activeTab === 'reviews'
                    ? 'border-[#E50914] text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>Reviews</span>
                {movie.reviews && (
                  <span className="px-1.5 py-0.5 rounded-full bg-slate-800 text-[10px]">
                    {movie.reviews.length}
                  </span>
                )}
              </button>
            </div>

            {/* TAB CONTENT: Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Synopsis */}
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider mb-2">
                    About the Movie
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-2xl border border-slate-800/80">
                    {movie.overview || movie.plot}
                  </p>
                </div>

                {/* Director & Cast */}
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider mb-3 flex items-center justify-between">
                    <span>Star Cast & Director ({movie.director})</span>
                    <span className="text-xs font-normal text-amber-400">TMDb Credits</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {movie.cast.map((actor) => (
                      <div
                        key={actor.id}
                        className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition flex items-center gap-3"
                      >
                        <img
                          src={actor.image}
                          alt={actor.name}
                          className="w-11 h-11 rounded-xl object-cover border border-slate-700 shrink-0"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                        <div className="overflow-hidden min-w-0">
                          <h4 className="font-bold text-xs text-white truncate">{actor.name}</h4>
                          <p className="text-[11px] font-semibold text-[#E50914] truncate mt-0.5">
                            {actor.characterName || actor.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Similar Movies */}
            {activeTab === 'similar' && (
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider mb-3">
                  Similar TMDb Recommended Titles
                </h3>
                {movie.similarMovies && movie.similarMovies.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {movie.similarMovies.map((sim) => (
                      <div
                        key={sim.id}
                        onClick={() => {
                          if (onSelectMovie) onSelectMovie(sim);
                        }}
                        className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden cursor-pointer hover:border-[#E50914] transition p-2"
                      >
                        <div className="aspect-[2/3] overflow-hidden rounded-xl bg-slate-950">
                          <img
                            src={sim.poster}
                            alt={sim.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                        </div>
                        <h4 className="font-bold text-xs text-white mt-2 truncate group-hover:text-[#E50914]">
                          {sim.title}
                        </h4>
                        <div className="flex items-center gap-1 text-[10px] text-amber-400 mt-0.5">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{sim.rating}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400 bg-slate-900/50 rounded-2xl">
                    No similar movies found for this title.
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: Reviews */}
            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider mb-3">
                  User & Critic Reviews (TMDb)
                </h3>
                {movie.reviews && movie.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {movie.reviews.slice(0, 5).map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 font-bold text-xs text-amber-400 flex items-center justify-center">
                              {rev.author.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-bold text-xs text-white">{rev.author}</span>
                          </div>
                          {rev.author_details?.rating && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold flex items-center gap-1">
                              <Star className="w-3 h-3 fill-amber-400" />
                              <span>{rev.author_details.rating} / 10</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">
                          {rev.content}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400 bg-slate-900/50 rounded-2xl">
                    No user reviews posted yet for this movie.
                  </div>
                )}
              </div>
            )}

            {/* Bottom Sticky Action Footer */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Ticket Prices Starting From</span>
                <span className="text-xl font-black text-white">₹160 <span className="text-xs text-slate-400 font-normal">to ₹480 (Recliner)</span></span>
              </div>

              <button
                onClick={() => onBookNow(movie)}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#E50914] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-black text-sm shadow-xl shadow-[#E50914]/40 transition active:scale-95 flex items-center gap-2"
              >
                <Ticket className="w-5 h-5" />
                <span>SELECT SHOWTIMES & SEATS</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

