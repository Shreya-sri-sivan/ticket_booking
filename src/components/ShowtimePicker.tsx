import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Sparkles, Navigation, ShieldCheck, Info } from 'lucide-react';
import { City, Movie, Showtime, Theatre } from '../types';

interface ShowtimePickerProps {
  movie: Movie;
  city: City;
  theatres: Theatre[];
  onSelectShowtime: (
    movie: Movie,
    theatre: Theatre,
    showtime: Showtime,
    dateString: string
  ) => void;
  onClose?: () => void;
}

export const ShowtimePicker: React.FC<ShowtimePickerProps> = ({
  movie,
  city,
  theatres,
  onSelectShowtime
}) => {
  // Generate next 6 dates starting today
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short' });
      const dateNum = d.getDate();
      const monthName = d.toLocaleDateString('en-IN', { month: 'short' });
      dates.push({
        fullDate: d.toISOString().split('T')[0],
        displayDate: `${dayName}, ${dateNum} ${monthName}`,
        dayName,
        dateNum,
        monthName
      });
    }
    return dates;
  };

  const datesList = generateDates();
  const [selectedDate, setSelectedDate] = useState(datesList[0]);
  const [selectedFormatFilter, setSelectedFormatFilter] = useState('All');

  const availableFormats = ['All', ...Array.from(new Set(movie.formats))];

  return (
    <div className="bg-[#1E1E2F]/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
      
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs font-extrabold uppercase text-[#E50914] tracking-wider">
            Showtimes & Theatre Selection
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
            {movie.title}
          </h2>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
            <span>Showing at famous theatres in <strong className="text-white">{city.name}</strong></span>
          </p>
        </div>

        {/* Format Badges Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-xs text-slate-400 font-semibold mr-1">Formats:</span>
          {availableFormats.map((fmt) => (
            <button
              key={fmt}
              onClick={() => setSelectedFormatFilter(fmt)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                selectedFormatFilter === fmt
                  ? 'bg-[#E50914] text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Date Picker Bar */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-amber-400" />
          <span>Select Date:</span>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
          {datesList.map((d) => (
            <button
              key={d.fullDate}
              onClick={() => setSelectedDate(d)}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl min-w-[90px] border transition-all ${
                selectedDate.fullDate === d.fullDate
                  ? 'bg-gradient-to-b from-[#E50914] to-red-700 border-[#E50914] text-white shadow-xl shadow-[#E50914]/30 scale-105'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">
                {d.dayName}
              </span>
              <span className="text-lg font-black mt-0.5">{d.dateNum}</span>
              <span className="text-[10px] font-semibold opacity-80">{d.monthName}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Theatres & Showtimes Matrix */}
      <div className="space-y-5 pt-2">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
          <span>Theatres in {city.name} ({theatres.length})</span>
          <span className="text-[11px] text-amber-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Real-time Seat Locks Enabled
          </span>
        </div>

        {theatres.map((theatre) => {
          // Filter showtimes by format if needed
          const filteredShowtimes = selectedFormatFilter === 'All'
            ? theatre.showtimes
            : theatre.showtimes.filter((st) => st.format.includes(selectedFormatFilter));

          if (filteredShowtimes.length === 0) return null;

          return (
            <div
              key={theatre.id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition space-y-4"
            >
              {/* Theatre Header */}
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-white">{theatre.name}</h3>
                    <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                      M-Ticket
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                    <Navigation className="w-3 h-3 text-slate-500" />
                    <span>{theatre.address} ({theatre.distanceKm} km away)</span>
                  </p>
                </div>

                {/* Facility Tags */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {theatre.facilities.map((fac) => (
                    <span
                      key={fac}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-semibold"
                    >
                      {fac}
                    </span>
                  ))}
                </div>
              </div>

              {/* Showtimes Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {filteredShowtimes.map((st) => {
                  let statusBg = 'border-slate-700/80 text-slate-200 hover:border-[#E50914] hover:bg-[#E50914]/10';
                  let statusBadge = 'Available';
                  let statusBadgeColor = 'text-emerald-400';

                  if (st.availability === 'filling-fast') {
                    statusBg = 'border-amber-500/50 text-amber-200 bg-amber-950/20 hover:border-amber-500';
                    statusBadge = 'Filling Fast';
                    statusBadgeColor = 'text-amber-400';
                  } else if (st.availability === 'almost-full') {
                    statusBg = 'border-red-500/50 text-red-200 bg-red-950/20 hover:border-red-500';
                    statusBadge = 'Almost Full';
                    statusBadgeColor = 'text-red-400';
                  }

                  return (
                    <button
                      key={st.id}
                      onClick={() => onSelectShowtime(movie, theatre, st, selectedDate.displayDate)}
                      className={`p-3 rounded-2xl bg-slate-950 border flex flex-col items-center justify-center gap-1 text-center transition group hover:scale-105 active:scale-95 shadow-md ${statusBg}`}
                    >
                      <span className="font-black text-sm text-white group-hover:text-[#E50914] transition">
                        {st.time}
                      </span>

                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                        {st.format}
                      </span>

                      <span className={`text-[9px] font-semibold ${statusBadgeColor}`}>
                        {statusBadge}
                      </span>
                    </button>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
