import React, { useState } from 'react';
import { X, QrCode, Share2, Download, RefreshCcw, CheckCircle2, ShieldCheck, MapPin, Calendar, Clock, Ticket, AlertTriangle } from 'lucide-react';
import { Booking } from '../types';

interface DigitalMTicketModalProps {
  booking: Booking;
  onClose: () => void;
  onCancelBooking: (bookingId: string) => void;
}

export const DigitalMTicketModal: React.FC<DigitalMTicketModalProps> = ({
  booking,
  onClose,
  onCancelBooking
}) => {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const isCancelled = booking.status === 'cancelled';
  const refundAmount = Math.round(booking.grandTotal * 0.9);

  const handleWhatsAppShare = () => {
    const text = `🎟️ *CineVerse M-Ticket Confirmed!*\n\nMovie: *${booking.movieTitle}*\nTheatre: ${booking.theatreName}\nDate/Time: ${booking.showDate} @ ${booking.showTime}\nSeats: *${booking.seats.join(', ')}*\nBooking ID: ${booking.bookingCode}\nStatus: ${booking.status.toUpperCase()}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleDownloadTicket = () => {
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div 
        className="relative w-full max-w-md bg-[#1E1E2F] border border-slate-700/80 rounded-3xl shadow-2xl shadow-black overflow-hidden text-slate-100 my-4"
        id="m-ticket-card"
      >
        {/* Header */}
        <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-black text-emerald-400 uppercase tracking-wider">
              {isCancelled ? 'Ticket Cancelled' : 'Digital M-Ticket Ready'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#E50914] text-slate-300 hover:text-white flex items-center justify-center transition border border-slate-700"
            aria-label="Close ticket"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Ticket Container */}
        <div className="p-6 space-y-6">
          
          {/* Main Ticket Card Styling with Perforated Tear Edge */}
          <div className="relative bg-gradient-to-b from-slate-900 to-[#121826] border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl">
            
            {/* Top Movie Banner */}
            <div className="p-5 border-b border-dashed border-slate-700 relative">
              <div className="flex gap-4">
                <img
                  src={booking.moviePoster}
                  alt={booking.movieTitle}
                  className="w-20 h-28 object-cover rounded-2xl border border-slate-700 shadow-lg shrink-0"
                />

                <div className="flex-1 space-y-1">
                  <span className="px-2 py-0.5 rounded bg-[#E50914] text-white text-[10px] font-black uppercase">
                    {booking.format}
                  </span>

                  <h3 className="font-black text-lg text-white leading-tight">
                    {booking.movieTitle}
                  </h3>

                  <p className="text-xs font-bold text-amber-400">
                    {booking.language} • {booking.movieCertificate}
                  </p>

                  <p className="text-xs text-slate-300 font-semibold pt-1">
                    {booking.theatreName}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {booking.screenNumber}
                  </p>
                </div>
              </div>

              {/* Side Notch Cuts */}
              <div className="absolute -left-3 bottom-0 translate-y-1/2 w-6 h-6 rounded-full bg-[#1E1E2F]" />
              <div className="absolute -right-3 bottom-0 translate-y-1/2 w-6 h-6 rounded-full bg-[#1E1E2F]" />
            </div>

            {/* Middle Showtime & Seats Details */}
            <div className="p-5 border-b border-dashed border-slate-700 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 font-medium block">Show Date & Time</span>
                <span className="font-bold text-white block mt-0.5">{booking.showDate}</span>
                <span className="text-amber-400 font-black">{booking.showTime}</span>
              </div>

              <div>
                <span className="text-slate-400 font-medium block">Seats Booked</span>
                <span className="font-black text-base text-[#E50914] block mt-0.5">
                  {booking.seats.join(', ')}
                </span>
                <span className="text-[10px] text-slate-400">({booking.seats.length} Seats)</span>
              </div>

              <div>
                <span className="text-slate-400 font-medium block">Booking Reference ID</span>
                <span className="font-mono font-bold text-slate-200">{booking.bookingCode}</span>
              </div>

              <div>
                <span className="text-slate-400 font-medium block">Total Paid</span>
                <span className="font-bold text-emerald-400">₹{booking.grandTotal}</span>
              </div>
            </div>

            {/* Bottom QR Code & Barcode */}
            <div className="p-5 bg-slate-950/80 flex flex-col items-center justify-center text-center space-y-3">
              
              {/* SVG QR Code */}
              <div className="p-3 bg-white rounded-2xl shadow-xl border border-slate-200">
                <svg className="w-32 h-32" viewBox="0 0 100 100" fill="none">
                  {/* Outer QR corners */}
                  <rect x="5" y="5" width="25" height="25" rx="4" fill="black" />
                  <rect x="10" y="10" width="15" height="15" fill="white" />
                  <rect x="13" y="13" width="9" height="9" fill="black" />

                  <rect x="70" y="5" width="25" height="25" rx="4" fill="black" />
                  <rect x="75" y="10" width="15" height="15" fill="white" />
                  <rect x="78" y="13" width="9" height="9" fill="black" />

                  <rect x="5" y="70" width="25" height="25" rx="4" fill="black" />
                  <rect x="10" y="75" width="15" height="15" fill="white" />
                  <rect x="13" y="78" width="9" height="9" fill="black" />

                  {/* QR Pattern dots */}
                  <rect x="35" y="10" width="6" height="6" fill="black" />
                  <rect x="45" y="10" width="6" height="6" fill="black" />
                  <rect x="55" y="10" width="6" height="6" fill="black" />

                  <rect x="35" y="25" width="6" height="6" fill="black" />
                  <rect x="45" y="35" width="6" height="6" fill="black" />
                  <rect x="55" y="25" width="6" height="6" fill="black" />

                  <rect x="10" y="35" width="6" height="6" fill="black" />
                  <rect x="20" y="45" width="6" height="6" fill="black" />

                  <rect x="70" y="35" width="6" height="6" fill="black" />
                  <rect x="80" y="45" width="6" height="6" fill="black" />

                  <rect x="35" y="70" width="6" height="6" fill="black" />
                  <rect x="45" y="80" width="6" height="6" fill="black" />
                  <rect x="55" y="70" width="6" height="6" fill="black" />

                  <rect x="70" y="70" width="25" height="25" fill="black" />
                  <rect x="75" y="75" width="15" height="15" fill="white" />
                </svg>
              </div>

              {/* Barcode Lines */}
              <div className="w-full flex justify-center gap-1 opacity-80 pt-1">
                {[4, 2, 6, 1, 3, 5, 2, 4, 1, 6, 3, 2, 5, 4, 2, 1, 6, 3, 4, 2].map((w, idx) => (
                  <div key={idx} className="h-6 bg-slate-300" style={{ width: `${w}px` }} />
                ))}
              </div>

              <span className="text-[10px] text-slate-400 tracking-wider">
                Scan at theatre gate for seamless entry
              </span>
            </div>

          </div>

          {/* Action Controls */}
          {!isCancelled ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleDownloadTicket}
                  className="py-3 px-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Download Ticket</span>
                </button>

                <button
                  onClick={handleWhatsAppShare}
                  className="py-3 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-1.5"
                >
                  <Share2 className="w-4 h-4" />
                  <span>WhatsApp Share</span>
                </button>
              </div>

              {/* Cancellation Option with 90% Refund */}
              {!showCancelConfirm ? (
                <button
                  onClick={() => setShowCancelConfirm(true)}
                  className="w-full py-2.5 rounded-xl bg-red-950/40 hover:bg-red-950/80 text-red-300 font-semibold text-xs border border-red-500/30 transition flex items-center justify-center gap-1.5"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>Cancel Ticket (90% Instant Refund Policy)</span>
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/60 space-y-3 animate-in fade-in">
                  <div className="flex items-start gap-2 text-red-200 text-xs">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <p>
                      Are you sure you want to cancel? You will receive an instant <strong>90% refund (₹{refundAmount})</strong> credited back to your CineVerse Wallet.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowCancelConfirm(false)}
                      className="flex-1 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                    >
                      Keep Ticket
                    </button>
                    <button
                      onClick={() => {
                        onCancelBooking(booking.id);
                        setShowCancelConfirm(false);
                      }}
                      className="flex-1 py-2 rounded-xl bg-red-600 text-white font-black text-xs shadow-md"
                    >
                      Confirm Cancel (Refund ₹{refundAmount})
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/60 text-center space-y-1">
              <span className="text-xs font-bold text-red-300 block">TICKET CANCELLED</span>
              <p className="text-[11px] text-slate-300">
                Refund of ₹{booking.cancellationRefundAmount || refundAmount} (90%) credited to your CineVerse Wallet.
              </p>
            </div>
          )}

          {copiedToast && (
            <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-300 text-xs text-center font-bold animate-in fade-in">
              ✓ Digital Ticket saved to device!
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
