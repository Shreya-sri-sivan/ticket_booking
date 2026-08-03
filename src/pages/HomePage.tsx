import React from 'react';
import { Movie, City, Theatre } from '../types';
import { HeroBanner } from '../components/HeroBanner';
import { MovieCard } from '../components/MovieCard';
import { MovieCategory } from '../hooks/useTMDb';
import { TrendingUp, MapPin, Filter, Film, Sparkles, RefreshCw, AlertTriangle, Search } from 'lucide-react';

interface HomePageProps {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  category: MovieCategory;
  onSelectCategory: (cat: MovieCategory) => void;
  selectedCity: City;
  selectedLanguage: string;
  onSelectLanguage: (lang: string) => void;
  cityTheatres: Theatre[];
  onSelectMovie: (movie: Movie) => void;
  onBookNow: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
  onRetry: () => void;
  searchQuery?: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  movies,
  loading,
  error,
  category,
  onSelectCategory,
  selectedCity,
  selectedLanguage,
  onSelectLanguage,
  cityTheatres,
  onSelectMovie,
  onBookNow,
  onWatchTrailer,
  onRetry,
  searchQuery
}) => {
  const categories: { key: MovieCategory; label: string; icon: string }[] = [
    { key: 'now_playing', label: 'Now Playing', icon: '🎬' },
    { key: 'popular', label: 'Popular', icon: '🔥' },
    { key: 'trending', label: 'Trending', icon: '📈' },
    { key: 'top_rated', label: 'Top Rated', icon: '⭐' },
    { key: 'upcoming', label: 'Upcoming', icon: '🚀' },
  ];

  // Filter movies by language if user selected a language
  const filteredMovies = movies.filter((m) => {
    if (selectedLanguage === 'All') return true;
    return m.languages.some((l) => l.toLowerCase() === selectedLanguage.toLowerCase());
  });

  return (
    <div className="space-y-10">
      
      {/* Hero Banner Showcase (renders top TMDb movies) */}
      {!loading && movies.length > 0 && (
        <HeroBanner
          movies={movies.slice(0, 5)}
          onSelectMovie={onSelectMovie}
          onBookNow={onBookNow}
          onWatchTrailer={onWatchTrailer}
        />
      )}

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-12">
        
        {/* TMDb Category Tabs & Filter Section */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#E50914]" />
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {searchQuery ? `Search Results for "${searchQuery}"` : `Live TMDb Movies in ${selectedCity.name}`}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914] text-xs font-bold flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{selectedCity.name}</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Real-time TMDb data feed synced for {selectedCity.name} ({selectedCity.state})
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => onSelectCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    category === cat.key && !searchQuery
                      ? 'bg-[#E50914] text-white shadow-lg shadow-[#E50914]/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Loading Skeletons */}
          {loading && (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-slate-400 text-xs py-2">
                <RefreshCw className="w-4 h-4 animate-spin text-[#E50914]" />
                <span>Fetching live movies from TMDb API...</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="h-80 rounded-3xl bg-slate-900/60 border border-slate-800 animate-pulse" />
                ))}
              </div>
            </div>
          )}

          {/* Error State with Retry Button */}
          {!loading && error && (
            <div className="p-8 text-center bg-red-950/40 rounded-3xl border border-red-500/30 space-y-3">
              <AlertTriangle className="w-10 h-10 text-red-500 mx-auto" />
              <p className="text-sm font-bold text-red-200">{error}</p>
              <button
                onClick={onRetry}
                className="px-5 py-2.5 rounded-xl bg-[#E50914] hover:bg-red-600 text-white text-xs font-bold transition flex items-center gap-2 mx-auto"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry TMDb API Request</span>
              </button>
            </div>
          )}

          {/* Movies Grid */}
          {!loading && !error && filteredMovies.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onSelectMovie={onSelectMovie}
                  onBookNow={onBookNow}
                  onWatchTrailer={onWatchTrailer}
                />
              ))}
            </div>
          )}

          {/* Empty Results State */}
          {!loading && !error && filteredMovies.length === 0 && (
            <div className="p-12 text-center bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
              <Film className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">
                No movies found for language filter "{selectedLanguage}" in {selectedCity.name}.
              </p>
              <button
                onClick={() => onSelectLanguage('All')}
                className="px-4 py-2 rounded-xl bg-[#E50914] text-white text-xs font-bold"
              >
                Reset Language Filter
              </button>
            </div>
          )}
        </section>

        {/* Famous Regional Theatres Section */}
        <section className="p-6 sm:p-8 rounded-3xl bg-[#1E1E2F]/80 border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase text-amber-400 tracking-wider">
                Regional Cinema Hubs
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                Famous Multiplexes in {selectedCity.name}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                IMAX 3D • 4K RGB Laser • Dolby Atmos • Recliner Lounges
              </p>
            </div>

            <span className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200">
              {cityTheatres.length} Verified Multiplexes
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cityTheatres.map((th) => (
              <div
                key={th.id}
                className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-black text-base text-white">{th.name}</h4>
                    <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {th.distanceKm} km
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                    <span className="truncate">{th.address}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1">
                    {th.facilities.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-semibold text-slate-300"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => movies.length > 0 && onBookNow(movies[0])}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-[#E50914] text-slate-200 hover:text-white text-xs font-bold border border-slate-700 transition"
                  >
                    View Shows
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};
