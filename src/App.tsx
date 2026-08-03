import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { MovieCard } from './components/MovieCard';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { ShowtimePicker } from './components/ShowtimePicker';
import { SeatMatrixModal } from './components/SeatMatrixModal';
import { CheckoutModal } from './components/CheckoutModal';
import { DigitalMTicketModal } from './components/DigitalMTicketModal';
import { AuthModal } from './components/AuthModal';
import { MyBookingsDrawer } from './components/MyBookingsDrawer';
import { TrailerModal } from './components/TrailerModal';
import { AgeConsentModal } from './components/AgeConsentModal';
import { AICinemaAssistant } from './components/AICinemaAssistant';
import { DatabaseInspectorModal } from './components/DatabaseInspectorModal';

import { HomePage } from './pages/HomePage';
import { MovieDetailsPage } from './pages/MovieDetailsPage';

import { CITIES, MOVIES, THEATRES_BY_CITY, getMoviesForCity } from './data/mockData';
import { Booking, City, Movie, Showtime, Theatre, User } from './types';
import { useTMDbMovies, MovieCategory } from './hooks/useTMDb';
import { seedFirestoreDatabase, getDBUserBookings } from './services/firebaseDb';
import { Film } from 'lucide-react';

export default function App() {
  // Cities
  const [selectedCity, setSelectedCity] = useState<City>(CITIES[0]); // Chennai by default
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');

  // Initialize Firestore database schema seed on app load
  useEffect(() => {
    seedFirestoreDatabase();
  }, []);

  // TMDb Live Data Hook
  const {
    movies: tmdbMovies,
    loading: tmdbLoading,
    error: tmdbError,
    category: tmdbCategory,
    setCategory: setTmdbCategory,
    searchQuery,
    setSearchQuery,
    refetch: refetchTMDb
  } = useTMDbMovies('now_playing');

  // Fallback to static mock movies if API returns no data yet
  const cityMovies = getMoviesForCity(selectedCity.id);
  const activeMoviesList = tmdbMovies.length > 0 ? tmdbMovies : cityMovies;

  // User Auth State
  const [user, setUser] = useState<User>({
    fullName: '',
    emailOrPhone: '',
    avatarInitials: 'CV',
    isLoggedIn: false,
    cineCoinsBalance: 0
  });

  // Requirement: Automatic Login Popup on Entry if not logged in!
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(true);

  // Active Modals & Page Views
  const [selectedMovieForDetails, setSelectedMovieForDetails] = useState<Movie | null>(null);
  const [viewingPageMovieId, setViewingPageMovieId] = useState<string | null>(null);
  const [trailerMovie, setTrailerMovie] = useState<Movie | null>(null);
  const [ageConsentMovie, setAgeConsentMovie] = useState<Movie | null>(null);

  // Booking Flow Steps
  const [activeBookingMovie, setActiveBookingMovie] = useState<Movie | null>(null);
  const [activeTheatre, setActiveTheatre] = useState<Theatre | null>(null);
  const [activeShowtime, setActiveShowtime] = useState<Showtime | null>(null);
  const [activeShowDate, setActiveShowDate] = useState<string>('');
  
  const [bookingStep, setBookingStep] = useState<'idle' | 'showtimes' | 'seats' | 'checkout' | 'ticket'>('idle');
  
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [selectedTicketTotal, setSelectedTicketTotal] = useState<number>(0);

  // User Bookings
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeViewBooking, setActiveViewBooking] = useState<Booking | null>(null);
  const [isBookingsDrawerOpen, setIsBookingsDrawerOpen] = useState(false);
  const [isDbInspectorOpen, setIsDbInspectorOpen] = useState(false);

  // Dynamic Location-Based Theatres
  const cityTheatres = THEATRES_BY_CITY[selectedCity.id] || THEATRES_BY_CITY['chennai'];

  // Handle Location / City Selection
  const handleCitySelect = (city: City) => {
    setSelectedCity(city);
    setSelectedLanguage('All');
  };

  // Handle Auth Login Success
  const handleAuthSuccess = (loggedUser: User) => {
    setUser(loggedUser);
    setIsAuthModalOpen(false);
  };

  // Proceed to showtime booking after age consent or if not required
  const proceedToBookingShowtimes = (movie: Movie) => {
    setActiveBookingMovie(movie);
    setSelectedMovieForDetails(null);
    setAgeConsentMovie(null);
    setBookingStep('showtimes');
  };

  // Start Booking Flow for a movie (Checking CBFC 'A' rating consent)
  const startBooking = (movie: Movie) => {
    if (movie.certificate === 'A') {
      setAgeConsentMovie(movie);
      return;
    }
    proceedToBookingShowtimes(movie);
  };

  // Select Showtime -> Open Seat Matrix
  const handleSelectShowtime = (
    movie: Movie,
    theatre: Theatre,
    showtime: Showtime,
    dateString: string
  ) => {
    setActiveBookingMovie(movie);
    setActiveTheatre(theatre);
    setActiveShowtime(showtime);
    setActiveShowDate(dateString);
    setBookingStep('seats');
  };

  // Seats Selected -> Direct Proceed to Checkout (No Snacks)
  const handleSeatsConfirmed = (seats: string[], ticketTotal: number) => {
    setSelectedSeatIds(seats);
    setSelectedTicketTotal(ticketTotal);
    setBookingStep('checkout');
  };

  // Booking Complete -> Show Digital M-Ticket
  const handleBookingComplete = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setActiveViewBooking(newBooking);
    setBookingStep('ticket');

    // Add CineCoins reward
    setUser((prev) => ({
      ...prev,
      cineCoinsBalance: prev.cineCoinsBalance + 50
    }));
  };

  // Handle Cancellation
  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const refund = Math.round(b.grandTotal * 0.9);
          return {
            ...b,
            status: 'cancelled',
            cancellationRefundAmount: refund
          };
        }
        return b;
      })
    );

    if (activeViewBooking && activeViewBooking.id === bookingId) {
      setActiveViewBooking((prev) =>
        prev
          ? {
              ...prev,
              status: 'cancelled',
              cancellationRefundAmount: Math.round(prev.grandTotal * 0.9)
            }
          : null
      );
    }

    // Refund coins or wallet balance notice
    setUser((prev) => ({
      ...prev,
      cineCoinsBalance: prev.cineCoinsBalance + 100
    }));
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-[#E50914] selection:text-white flex flex-col">
      
      {/* Top Navbar */}
      <Navbar
        cities={CITIES}
        selectedCity={selectedCity}
        onSelectCity={handleCitySelect}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenBookings={() => setIsBookingsDrawerOpen(true)}
        onOpenDbInspector={() => setIsDbInspectorOpen(true)}
        activeBookingsCount={bookings.filter((b) => b.status === 'confirmed').length}
        movies={activeMoviesList}
        onSelectMovie={(m) => setSelectedMovieForDetails(m)}
      />

      {/* Dynamic View: Standalone Movie Page OR Home Feed */}
      {viewingPageMovieId ? (
        <MovieDetailsPage
          movieId={viewingPageMovieId}
          onBack={() => setViewingPageMovieId(null)}
          onBookNow={(m) => startBooking(m)}
          onWatchTrailer={(m) => setTrailerMovie(m)}
          onSelectMovie={(m) => setViewingPageMovieId(m.id)}
        />
      ) : (
        <HomePage
          movies={activeMoviesList}
          loading={tmdbLoading}
          error={tmdbError}
          category={tmdbCategory}
          onSelectCategory={(cat) => setTmdbCategory(cat)}
          selectedCity={selectedCity}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={setSelectedLanguage}
          cityTheatres={cityTheatres}
          onSelectMovie={(m) => setSelectedMovieForDetails(m)}
          onBookNow={(m) => startBooking(m)}
          onWatchTrailer={(m) => setTrailerMovie(m)}
          onRetry={refetchTMDb}
          searchQuery={searchQuery}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 space-y-2 mt-auto">
        <div className="flex items-center justify-center gap-2">
          <Film className="w-4 h-4 text-[#E50914]" />
          <span className="font-black text-slate-300 text-sm">CineVerse Cinema Network</span>
        </div>
        <p>© 2026 CineVerse India. TMDb API Integrated Ticket Booking Portal.</p>
        <p className="text-[10px] text-slate-600">
          Powered by React 18, Vite, TypeScript, Express, & TMDb API.
        </p>
      </footer>

      {/* --- ALL MODALS & DRAWERS --- */}

      {/* Automatic Login Popup on Entry */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* Movie Details Modal */}
      {selectedMovieForDetails && (
        <MovieDetailsModal
          movie={selectedMovieForDetails}
          onClose={() => setSelectedMovieForDetails(null)}
          onBookNow={(m) => startBooking(m)}
          onWatchTrailer={(m) => setTrailerMovie(m)}
          onSelectMovie={(m) => {
            setSelectedMovieForDetails(m);
          }}
        />
      )}

      {/* Showtime Selection Step */}
      {bookingStep === 'showtimes' && activeBookingMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
          <div className="relative w-full max-w-4xl my-6">
            <button
              onClick={() => setBookingStep('idle')}
              className="absolute -top-3 -right-3 z-30 w-9 h-9 rounded-full bg-slate-800 hover:bg-[#E50914] text-white flex items-center justify-center border border-slate-700 shadow-xl"
            >
              ✕
            </button>
            <ShowtimePicker
              movie={activeBookingMovie}
              city={selectedCity}
              theatres={cityTheatres}
              onSelectShowtime={handleSelectShowtime}
              onClose={() => setBookingStep('idle')}
            />
          </div>
        </div>
      )}

      {/* Interactive Seat Matrix Step */}
      {bookingStep === 'seats' && activeBookingMovie && activeTheatre && activeShowtime && (
        <SeatMatrixModal
          movie={activeBookingMovie}
          theatre={activeTheatre}
          showtime={activeShowtime}
          showDate={activeShowDate}
          onClose={() => setBookingStep('idle')}
          onProceedToCheckout={handleSeatsConfirmed}
        />
      )}

      {/* Indian Payment Gateway Checkout Step */}
      {bookingStep === 'checkout' && activeBookingMovie && activeTheatre && activeShowtime && (
        <CheckoutModal
          movie={activeBookingMovie}
          theatre={activeTheatre}
          showtime={activeShowtime}
          showDate={activeShowDate}
          selectedSeats={selectedSeatIds}
          ticketTotal={selectedTicketTotal}
          user={user}
          onClose={() => setBookingStep('idle')}
          onBookingComplete={handleBookingComplete}
        />
      )}

      {/* Digital M-Ticket View */}
      {(bookingStep === 'ticket' || activeViewBooking) && (
        <DigitalMTicketModal
          booking={activeViewBooking || bookings[0]}
          onClose={() => {
            setBookingStep('idle');
            setActiveViewBooking(null);
          }}
          onCancelBooking={handleCancelBooking}
        />
      )}

      {/* Bookings History Drawer */}
      <MyBookingsDrawer
        isOpen={isBookingsDrawerOpen}
        onClose={() => setIsBookingsDrawerOpen(false)}
        bookings={bookings}
        onSelectBooking={(b) => {
          setActiveViewBooking(b);
          setIsBookingsDrawerOpen(false);
        }}
      />

      {/* Movie Trailer Player Modal */}
      <TrailerModal
        movie={trailerMovie}
        onClose={() => setTrailerMovie(null)}
      />

      {/* Age Verification Consent Modal for 'A' Certified Movies */}
      {ageConsentMovie && (
        <AgeConsentModal
          movie={ageConsentMovie}
          onConfirm={() => proceedToBookingShowtimes(ageConsentMovie)}
          onCancel={() => setAgeConsentMovie(null)}
        />
      )}

      {/* AI Cinema Companion Assistant */}
      <AICinemaAssistant city={selectedCity} />

      {/* Live Firestore Database Inspector Modal */}
      <DatabaseInspectorModal
        isOpen={isDbInspectorOpen}
        onClose={() => setIsDbInspectorOpen(false)}
      />

    </div>
  );
}

