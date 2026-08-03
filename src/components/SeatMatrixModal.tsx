import React, { useState, useEffect } from 'react';
import { X, Clock, ShieldAlert, Sparkles, Check, Armchair, ArrowRight } from 'lucide-react';
import { Movie, Showtime, Theatre } from '../types';

interface SeatMatrixModalProps {
  movie: Movie;
  theatre: Theatre;
  showtime: Showtime;
  showDate: string;
  onClose: () => void;
  onProceedToCheckout: (selectedSeatIds: string[], ticketTotal: number) => void;
}

interface InternalSeat {
  id: string; // e.g. "F-12"
  row: string;
  number: number;
  tier: 'recliner' | 'platinum' | 'gold' | 'silver';
  price: number;
  status: 'available' | 'selected' | 'booked';
}

export const SeatMatrixModal: React.FC<SeatMatrixModalProps> = ({
  movie,
  theatre,
  showtime,
  showDate,
  onClose,
  onProceedToCheckout
}) => {
  // 5-minute countdown seat-lock timer (300 seconds)
  const [timeLeft, setTimeLeft] = useState(300);
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [seats, setSeats] = useState<InternalSeat[]>([]);

  // Initialize seat grid (10 rows: A to K, 16 seats per row)
  useEffect(() => {
    // Reset selected seats when showtime or date changes
    setSelectedSeatIds([]);
    setTimeLeft(300);

    const rows = [
      { letter: 'A', tier: 'recliner' as const, price: Math.round(480 * showtime.priceMultiplier) },
      { letter: 'B', tier: 'platinum' as const, price: Math.round(340 * showtime.priceMultiplier) },
      { letter: 'C', tier: 'platinum' as const, price: Math.round(340 * showtime.priceMultiplier) },
      { letter: 'D', tier: 'platinum' as const, price: Math.round(340 * showtime.priceMultiplier) },
      { letter: 'E', tier: 'gold' as const, price: Math.round(240 * showtime.priceMultiplier) },
      { letter: 'F', tier: 'gold' as const, price: Math.round(240 * showtime.priceMultiplier) },
      { letter: 'G', tier: 'gold' as const, price: Math.round(240 * showtime.priceMultiplier) },
      { letter: 'H', tier: 'silver' as const, price: Math.round(160 * showtime.priceMultiplier) },
      { letter: 'J', tier: 'silver' as const, price: Math.round(160 * showtime.priceMultiplier) },
      { letter: 'K', tier: 'silver' as const, price: Math.round(160 * showtime.priceMultiplier) },
    ];

    const generated: InternalSeat[] = [];

    // Deterministic pre-booked seats generator based on showtime ID + date
    const seed = (showtime.id + showDate).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const randomBooked = new Set<string>();

    // Determine target occupied count based on availability
    let bookedCount = 10;
    if (showtime.availability === 'filling-fast') bookedCount = 28;
    if (showtime.availability === 'almost-full') bookedCount = 45;

    for (let i = 0; i < bookedCount; i++) {
      const rowIndex = (seed * (i + 1) * 7) % rows.length;
      const seatNum = ((seed * (i + 3) * 11) % 16) + 1;
      randomBooked.add(`${rows[rowIndex].letter}-${seatNum}`);
    }

    rows.forEach((r) => {
      for (let n = 1; n <= 16; n++) {
        const id = `${r.letter}-${n}`;
        generated.push({
          id,
          row: r.letter,
          number: n,
          tier: r.tier,
          price: r.price,
          status: randomBooked.has(id) ? 'booked' : 'available'
        });
      }
    });

    setSeats(generated);
  }, [showtime, showDate]);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleSeat = (seatId: string) => {
    const seat = seats.find((s) => s.id === seatId);
    if (!seat || seat.status === 'booked') return;

    if (selectedSeatIds.includes(seatId)) {
      setSelectedSeatIds((prev) => prev.filter((id) => id !== seatId));
    } else {
      if (selectedSeatIds.length >= 10) {
        alert('Maximum 10 seats allowed per booking transaction.');
        return;
      }
      setSelectedSeatIds((prev) => [...prev, seatId]);
    }
  };

  const selectedSeats = seats.filter((s) => selectedSeatIds.includes(s.id));
  const ticketTotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div 
        className="relative w-full max-w-5xl bg-[#1E1E2F] border border-slate-700/80 rounded-3xl shadow-2xl shadow-black overflow-hidden text-slate-100 flex flex-col my-4 max-h-[95vh]"
        id="seat-matrix-card"
      >
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#E50914] text-white text-[10px] font-black uppercase">
                {showtime.format}
              </span>
              <h2 className="text-lg sm:text-xl font-black text-white">{movie.title}</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {theatre.name} ({showtime.screenNumber}) • <strong className="text-amber-400">{showDate}, {showtime.time}</strong>
            </p>
          </div>

          {/* Seat Lock Countdown Timer */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Seat Lock: {formatTimer(timeLeft)}</span>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#E50914] text-slate-300 hover:text-white flex items-center justify-center transition border border-slate-700"
              aria-label="Close matrix"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Seat Map Legend Bar */}
        <div className="px-6 py-3 bg-slate-950/60 border-b border-slate-800 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300 font-semibold">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-slate-800 border border-slate-600" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-[#E50914] text-white flex items-center justify-center text-[10px] font-bold">
              ✓
            </div>
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-slate-700 opacity-40 cursor-not-allowed" />
            <span>Booked</span>
          </div>

          <div className="flex items-center gap-2 border-l border-slate-700 pl-4">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>Recliner ₹480</span>
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
            <span>Platinum ₹340</span>
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
            <span>Gold ₹240</span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
            <span>Silver ₹160</span>
          </div>
        </div>

        {/* Interactive Seats Screen Grid Area */}
        <div className="p-4 sm:p-8 overflow-x-auto flex-1 flex flex-col items-center justify-center space-y-6">
          
          {/* Curved Cinema Screen Visualizer */}
          <div className="w-full max-w-2xl text-center space-y-1.5">
            <div className="h-3 w-full bg-gradient-to-r from-slate-700 via-amber-400 to-slate-700 rounded-t-full shadow-lg shadow-amber-400/20" />
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">
              SCREEN THIS WAY
            </p>
          </div>

          {/* Seat Grid Layout */}
          <div className="space-y-2 py-4 select-none">
            {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'].map((rowLetter) => {
              const rowSeats = seats.filter((s) => s.row === rowLetter);
              const tier = rowSeats[0]?.tier;
              const price = rowSeats[0]?.price;

              let tierLabelColor = 'text-slate-400';
              if (tier === 'recliner') tierLabelColor = 'text-amber-400';
              if (tier === 'platinum') tierLabelColor = 'text-purple-400';
              if (tier === 'gold') tierLabelColor = 'text-blue-400';

              return (
                <div key={rowLetter} className="flex items-center justify-center gap-2">
                  
                  {/* Row Letter & Tier Badge */}
                  <span className={`w-10 text-xs font-bold text-right ${tierLabelColor}`}>
                    {rowLetter}
                  </span>

                  {/* Seat Buttons (1 to 16 with aisle gap after 4 & 12) */}
                  <div className="flex items-center gap-1.5">
                    {rowSeats.map((seat, index) => {
                      const isSelected = selectedSeatIds.includes(seat.id);
                      const isBooked = seat.status === 'booked';

                      let seatColorClass = 'bg-slate-800 border-slate-700/80 text-slate-300 hover:border-[#E50914]';
                      if (isBooked) {
                        seatColorClass = 'bg-slate-800/40 border-slate-800 text-slate-600 cursor-not-allowed';
                      } else if (isSelected) {
                        seatColorClass = 'bg-[#E50914] border-[#E50914] text-white font-bold shadow-md shadow-[#E50914]/40 scale-110 z-10';
                      }

                      return (
                        <React.Fragment key={seat.id}>
                          {/* Aisle spacing gap */}
                          {(index === 4 || index === 12) && <div className="w-4 sm:w-6" />}

                          <button
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat.id)}
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[10px] font-bold border transition flex items-center justify-center ${seatColorClass}`}
                            title={`${seat.id} (${seat.tier.toUpperCase()} - ₹${seat.price})`}
                          >
                            {isSelected ? '✓' : seat.number}
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Row Price badge */}
                  <span className="w-12 text-[10px] font-semibold text-slate-500 pl-2">
                    ₹{price}
                  </span>
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Summary Action Footer */}
        <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400 font-medium">Selected Seats ({selectedSeats.length}):</div>
            <div className="text-sm font-black text-white flex items-center gap-2">
              {selectedSeatIds.length > 0 ? (
                <span className="text-[#FACC15]">{selectedSeatIds.join(', ')}</span>
              ) : (
                <span className="text-slate-500 italic">No seats selected yet</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Total Ticket Cost</span>
              <span className="text-2xl font-black text-white">₹{ticketTotal}</span>
            </div>

            <button
              disabled={selectedSeatIds.length === 0}
              onClick={() => onProceedToCheckout(selectedSeatIds, ticketTotal)}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#E50914] to-red-600 hover:from-red-600 hover:to-red-700 disabled:opacity-40 text-white font-black text-sm shadow-xl shadow-[#E50914]/40 transition active:scale-95 flex items-center gap-2"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
