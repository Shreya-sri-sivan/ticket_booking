import React, { useState } from 'react';
import { Film, MapPin, Search, Ticket, User as UserIcon, Coins, ChevronDown, Sparkles, Database } from 'lucide-react';
import { City, Movie, User } from '../types';

interface NavbarProps {
  cities: City[];
  selectedCity: City;
  onSelectCity: (city: City) => void;
  selectedLanguage: string;
  onSelectLanguage: (lang: string) => void;
  user: User;
  onOpenAuth: () => void;
  onOpenBookings: () => void;
  onOpenDbInspector?: () => void;
  activeBookingsCount: number;
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cities,
  selectedCity,
  onSelectCity,
  selectedLanguage,
  onSelectLanguage,
  user,
  onOpenAuth,
  onOpenBookings,
  onOpenDbInspector,
  activeBookingsCount,
  movies,
  onSelectMovie
}) => {
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const languages = ['All', 'Tamil', 'Hindi', 'English', 'Telugu', 'Kannada', 'Malayalam'];

  const filteredSearchResults = searchQuery.trim()
    ? movies.filter(
        (m) =>
          m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.cast.some(
            (c) =>
              c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              c.characterName?.toLowerCase().includes(searchQuery.toLowerCase())
          )
      )
    : [];

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A]/90 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#E50914] to-red-600 flex items-center justify-center shadow-lg shadow-[#E50914]/40 group-hover:scale-105 transition">
                <Film className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-black text-2xl tracking-tight text-white">
                    Cine<span className="text-[#E50914]">Verse</span>
                  </span>
                  <span className="text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-amber-500/20 text-[#FACC15] border border-amber-500/30">
                    INDIA
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium tracking-wide">
                  Cinema Booking Portal
                </span>
              </div>
            </a>

            {/* City Location Selector Dropdown */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-200 hover:border-[#E50914] transition text-xs font-semibold"
              >
                <MapPin className="w-4 h-4 text-[#E50914]" />
                <div className="text-left">
                  <div className="text-white font-bold">{selectedCity.name}</div>
                  <div className="text-[10px] text-slate-400 font-normal">
                    Regional: {selectedCity.defaultLanguage}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
              </button>

              {/* City Menu */}
              {isCityDropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-[#1E1E2F] border border-slate-700/80 rounded-2xl shadow-2xl z-50 p-2 space-y-1 animate-in fade-in duration-200">
                  <div className="px-3 py-1.5 text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                    Select Indian Cinema City
                  </div>
                  {cities.map((city) => (
                    <button
                      key={city.id}
                      onClick={() => {
                        onSelectCity(city);
                        setIsCityDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition ${
                        selectedCity.id === city.id
                          ? 'bg-[#E50914]/20 border border-[#E50914]/40 text-white font-bold'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{city.name}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 font-medium">
                        {city.defaultLanguage}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Instant Search Bar */}
          <div className="relative flex-1 max-w-md hidden sm:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                placeholder="Search Jana Nayagan, Spider-Man, Vijay, Tom Holland..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition"
              />
            </div>

            {/* Instant Search Results Box */}
            {isSearchOpen && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#1E1E2F] border border-slate-700 rounded-2xl shadow-2xl z-50 p-2 max-h-80 overflow-y-auto">
                {filteredSearchResults.length > 0 ? (
                  filteredSearchResults.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        onSelectMovie(m);
                        setSearchQuery('');
                        setIsSearchOpen(false);
                      }}
                      className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/80 text-left transition group"
                    >
                      <img
                        src={m.poster}
                        alt={m.title}
                        className="w-10 h-14 object-cover rounded-lg border border-slate-700"
                      />
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-[#E50914] transition">
                          {m.title}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {m.genres.join(', ')} • {m.certificate}
                        </div>
                        <div className="text-[10px] text-amber-400 font-semibold mt-0.5">
                          ★ {m.rating} ({m.languages.join(', ')})
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No movies or actors found matching "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">

            {/* DB Inspector Button */}
            {onOpenDbInspector && (
              <button
                onClick={onOpenDbInspector}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60 hover:text-white transition text-xs font-bold"
                title="View live Firestore Database records"
              >
                <Database className="w-4 h-4 text-emerald-400" />
                <span className="hidden lg:inline">Database Inspector</span>
              </button>
            )}
            
            {/* My Bookings Button */}
            <button
              onClick={onOpenBookings}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-200 hover:border-[#E50914] hover:text-white transition text-xs font-semibold"
            >
              <Ticket className="w-4 h-4 text-[#E50914]" />
              <span className="hidden sm:inline">M-Tickets</span>
              {activeBookingsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#E50914] text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                  {activeBookingsCount}
                </span>
              )}
            </button>

            {/* CineCoins Balance Pill */}
            {user.isLoggedIn && (
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>{user.cineCoinsBalance} Coins</span>
              </div>
            )}

            {/* Profile Avatar Badge or Sign In */}
            {user.isLoggedIn ? (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-slate-900 border border-slate-700/80 hover:border-[#E50914] transition group"
                title="Account Settings"
              >
                {/* Neutral User Profile Avatar Badge with Custom Initials */}
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E50914] to-amber-500 text-white font-bold text-xs flex items-center justify-center shadow-md ring-1 ring-slate-600 group-hover:scale-105 transition">
                  {user.avatarInitials || 'U'}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-slate-100 max-w-[100px] truncate">
                    {user.fullName}
                  </div>
                  <div className="text-[9px] text-emerald-400 flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    SignedIn
                  </div>
                </div>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#E50914] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-xs shadow-lg shadow-[#E50914]/30 transition active:scale-95"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile City Selector & Regional Languages Bar */}
        <div className="py-2.5 border-t border-slate-800/80 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
          
          {/* Mobile City button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white font-semibold whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
              <span>{selectedCity.name}</span>
            </button>
          </div>

          {/* Regional Languages Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline">
              Languages:
            </span>
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => onSelectLanguage(lang)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  selectedLanguage === lang
                    ? 'bg-[#E50914] text-white shadow-md shadow-[#E50914]/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Regional auto-filter notice badge */}
          <div className="hidden lg:flex items-center gap-1 text-[11px] text-amber-400/90 font-medium whitespace-nowrap">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Auto-filtered for {selectedCity.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
