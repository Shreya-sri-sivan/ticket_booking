import React from 'react';
import { X, Ticket, Calendar, MapPin, Clock, ArrowRight, RefreshCcw, CheckCircle2 } from 'lucide-react';
import { Booking } from '../types';

interface MyBookingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onSelectBooking: (booking: Booking) => void;
}

export const MyBookingsDrawer: React.FC<MyBookingsDrawerProps> = ({
  isOpen,
  onClose,
  bookings,
  onSelectBooking
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div 
        className="w-full max-w-md bg-[#1E1E2F] h-full border-l border-slate-700/80 shadow-2xl flex flex-col text-slate-100"
        id="bookings-drawer"
      >
        
        {/* Header */}
        <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Ticket className="w-5 h-5 text-[#E50914]" />
            <h2 className="text-lg font-black text-white">Your Digital M-Tickets ({bookings.length})</h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#E50914] text-slate-300 hover:text-white flex items-center justify-center transition border border-slate-700"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {bookings.length > 0 ? (
            bookings.map((b) => {
              const isCancelled = b.status === 'cancelled';

              return (
                <div
                  key={b.id}
                  onClick={() => onSelectBooking(b)}
                  className={`p-4 rounded-2xl border transition cursor-pointer group ${
                    isCancelled
                      ? 'bg-slate-900/40 border-red-500/30 opacity-75'
                      : 'bg-slate-900/80 border-slate-800 hover:border-[#E50914] hover:shadow-lg'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={b.moviePoster}
                      alt={b.movieTitle}
                      className="w-16 h-22 object-cover rounded-xl border border-slate-700 shrink-0"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          isCancelled ? 'bg-red-950 text-red-300' : 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                        }`}>
                          {isCancelled ? 'Cancelled' : 'Confirmed'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{b.bookingCode}</span>
                      </div>

                      <h3 className="font-black text-sm text-white group-hover:text-[#E50914] transition truncate">
                        {b.movieTitle}
                      </h3>

                      <p className="text-xs text-slate-400 truncate">
                        {b.theatreName}
                      </p>

                      <p className="text-xs font-semibold text-amber-400">
                        {b.showDate} @ {b.showTime}
                      </p>

                      <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                        <span className="text-slate-300 font-bold">Seats: {b.seats.join(', ')}</span>
                        <span className="text-white font-black">₹{b.grandTotal}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-slate-400 space-y-3">
              <Ticket className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold">No active bookings found</p>
              <p className="text-xs text-slate-500">
                Book tickets for Jana Nayagan or Spider-Man to see your digital M-Ticket here.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
