import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Ticket, Tag, CreditCard, Smartphone, Building2, Sparkles, AlertCircle } from 'lucide-react';
import { Booking, BookingFoodEntry, Movie, Showtime, Theatre, User } from '../types';
import { createDBBooking, validateCouponCode, saveDBUser } from '../services/firebaseDb';

interface CheckoutModalProps {
  movie: Movie;
  theatre: Theatre;
  showtime: Showtime;
  showDate: string;
  selectedSeats: string[];
  ticketTotal: number;
  foodItems?: BookingFoodEntry[];
  user: User;
  onClose: () => void;
  onBookingComplete: (newBooking: Booking) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  movie,
  theatre,
  showtime,
  showDate,
  selectedSeats,
  ticketTotal,
  foodItems = [],
  user,
  onClose,
  onBookingComplete
}) => {
  const [couponCode, setCouponCode] = useState('FIRST50');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponAppliedMsg, setCouponAppliedMsg] = useState('');
  const [couponError, setCouponError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiApp, setUpiApp] = useState('GPay');
  const [upiVpa, setUpiVpa] = useState('');
  
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);

  const foodTotal = foodItems.reduce((sum, f) => sum + f.foodItem.price * f.quantity, 0);
  const convenienceFee = 40;

  // Auto apply welcome coupon initially
  React.useEffect(() => {
    handleApplyCoupon();
  }, [ticketTotal, foodTotal]);

  const handleApplyCoupon = async () => {
    setCouponError('');
    setCouponAppliedMsg('');

    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponDiscount(0);
      return;
    }

    const subtotal = ticketTotal + foodTotal;
    const dbCoupon = await validateCouponCode(code, subtotal);

    if (dbCoupon) {
      const discount = Math.round((subtotal * dbCoupon.discount_percent) / 100);
      setCouponDiscount(discount);
      setCouponAppliedMsg(`${dbCoupon.discount_percent}% Discount Applied!`);
    } else if (code === 'CINEFIRST20') {
      const discount = Math.round(subtotal * 0.2);
      setCouponDiscount(discount);
      setCouponAppliedMsg('20% Welcome Discount applied!');
    } else {
      setCouponError('Invalid coupon code or minimum amount not met. Try FIRST50, STUDENT10, or FESTIVE20');
      setCouponDiscount(0);
    }
  };

  const grandTotal = Math.max(0, ticketTotal + foodTotal + convenienceFee - couponDiscount);

  const handlePayNow = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const bookingCode = `CV-${Math.floor(10000 + Math.random() * 90000)}`;
    const bookingId = `bk-${Date.now()}`;

    const newBooking: Booking = {
      id: bookingId,
      bookingCode,
      movieId: movie.id,
      movieTitle: movie.title,
      moviePoster: movie.poster,
      movieCertificate: movie.certificate,
      language: movie.languages[0] || 'Tamil',
      format: showtime.format,
      city: theatre.cityId,
      theatreName: theatre.name,
      theatreAddress: theatre.address,
      screenNumber: showtime.screenNumber,
      showDate,
      showTime: showtime.time,
      seats: selectedSeats,
      seatTier: 'Standard',
      ticketPriceTotal: ticketTotal,
      foodItems,
      foodTotal,
      convenienceFee,
      discountAmount: couponDiscount,
      couponApplied: couponDiscount > 0 ? couponCode : undefined,
      grandTotal,
      paymentMethod: paymentMethod === 'upi' ? `UPI (${upiApp})` : paymentMethod === 'card' ? 'Credit/Debit Card' : 'Netbanking',
      bookedAt: new Date().toISOString(),
      status: 'confirmed',
      qrCodeValue: `${bookingCode}-${movie.id}-${selectedSeats.join('-')}`
    };

    // Also persist/update user details in Firestore 'users' collection
    try {
      const emailOrPhone = user.emailOrPhone || 'guest_user';
      await saveDBUser({
        user_id: emailOrPhone,
        full_name: user.fullName || 'Guest Moviegoer',
        email: emailOrPhone.includes('@') ? emailOrPhone : `${emailOrPhone}@cineverse.in`,
        phone: !emailOrPhone.includes('@') ? emailOrPhone : '',
        role: 'customer',
        created_at: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Could not update user record:', err);
    }

    // Save into Firestore Database
    await createDBBooking({
      booking_reference: bookingCode,
      user_id: user.emailOrPhone || 'guest_user',
      show_id: showtime.id || `show_${movie.id}`,
      movie_title: movie.title,
      movie_poster: movie.poster,
      theatre_name: theatre.name,
      seats: selectedSeats,
      show_date: showDate,
      show_time: showtime.time,
      total_amount: grandTotal,
      convenience_fee: convenienceFee,
      tax: Math.round(grandTotal * 0.18),
      booking_status: 'Confirmed',
      booking_time: new Date().toISOString(),
      payment_method: paymentMethod.toUpperCase(),
      payment_status: 'Success',
      coupon_code: couponCode,
      discount_amount: couponDiscount
    });

    setIsProcessing(false);
    onBookingComplete(newBooking);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div 
        className="relative w-full max-w-3xl bg-[#1E1E2F] border border-slate-700/80 rounded-3xl shadow-2xl shadow-black overflow-hidden text-slate-100 my-4"
        id="checkout-card"
      >
        
        {/* Header */}
        <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E50914]/20 text-[#E50914] flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">Indian Cinema Payment Gateway</h2>
              <p className="text-xs text-slate-400">100% Secure & Instant M-Ticket Confirmation</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#E50914] text-slate-300 hover:text-white flex items-center justify-center transition border border-slate-700"
            aria-label="Close gateway"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handlePayNow} className="p-6 space-y-6">
          
          {/* Movie & Showtime Summary Banner */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-12 h-16 object-cover rounded-xl border border-slate-700"
              />
              <div>
                <h3 className="font-black text-sm text-white">{movie.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {theatre.name} • {showtime.format}
                </p>
                <p className="text-xs font-semibold text-amber-400 mt-0.5">
                  {showDate} @ {showtime.time} • Seats: <span className="text-white font-bold">{selectedSeats.join(', ')}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Ticket Price ({selectedSeats.length} Seats)</span>
              <span className="font-bold text-white">₹{ticketTotal}</span>
            </div>

            {foodTotal > 0 && (
              <div className="flex justify-between text-slate-300">
                <span>Cinema Pre-Order Snacks ({foodItems.reduce((a, b) => a + b.quantity, 0)} items)</span>
                <span className="font-bold text-amber-400">+ ₹{foodTotal}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-400">
              <span>Convenience Fee & Taxes</span>
              <span>₹{convenienceFee}</span>
            </div>

            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Coupon Discount ({couponCode})</span>
                <span>- ₹{couponDiscount}</span>
              </div>
            )}

            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm">
              <span className="font-bold text-slate-200">Total Payable Amount</span>
              <span className="text-2xl font-black text-white">₹{grandTotal}</span>
            </div>
          </div>

          {/* Coupon Code Section */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Apply Discount Coupon:
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter Code (e.g. CINEFIRST20)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono uppercase focus:border-[#E50914] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition"
              >
                Apply
              </button>
            </div>
            {couponAppliedMsg && (
              <p className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{couponAppliedMsg}</span>
              </p>
            )}
            {couponError && (
              <p className="text-xs text-red-400 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{couponError}</span>
              </p>
            )}
          </div>

          {/* Indian Payment Options Tabs */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Select Payment Method:
            </label>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                  paymentMethod === 'upi'
                    ? 'bg-[#E50914]/20 border-[#E50914] text-white shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-5 h-5 text-[#E50914]" />
                <span>UPI Payment</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                  paymentMethod === 'card'
                    ? 'bg-[#E50914]/20 border-[#E50914] text-white shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <CreditCard className="w-5 h-5 text-amber-400" />
                <span>Cards</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                  paymentMethod === 'netbanking'
                    ? 'bg-[#E50914]/20 border-[#E50914] text-white shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Building2 className="w-5 h-5 text-blue-400" />
                <span>Net Banking</span>
              </button>
            </div>

            {/* UPI Sub Options */}
            {paymentMethod === 'upi' && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 animate-in fade-in">
                <div className="text-xs font-semibold text-slate-300">Choose Instant UPI App:</div>
                <div className="flex flex-wrap gap-2">
                  {['GPay', 'PhonePe', 'Paytm', 'CRED UPI'].map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setUpiApp(app)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        upiApp === app
                          ? 'bg-[#E50914] text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <input
                    type="text"
                    value={upiVpa}
                    onChange={(e) => setUpiVpa(e.target.value)}
                    placeholder="or enter UPI ID e.g. name@okaxis / name@ybl"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>
            )}

            {/* Card Sub Options */}
            {paymentMethod === 'card' && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 animate-in fade-in">
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="Card Number (e.g. 4532 •••• •••• 8892)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM / YY"
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                  <input
                    type="password"
                    maxLength={3}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    placeholder="CVV"
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Submit Pay Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#E50914] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-black text-base shadow-xl shadow-[#E50914]/40 transition active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Authorizing UPI Payment...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>PAY ₹{grandTotal} & GENERATE M-TICKET</span>
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
