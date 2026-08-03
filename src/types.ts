export interface CastMember {
  id: string;
  name: string;
  role: string; // e.g. "Hero", "Lead", "Antagonist", "Director"
  characterName?: string;
  image: string;
  bio?: string;
}

export interface Movie {
  id: string;
  title: string;
  subtitle?: string;
  poster: string;
  backdrop: string;
  genres: string[];
  languages: string[];
  rating: number; // e.g., 9.4
  votesCount: string; // e.g. "145.2K"
  duration: string; // e.g., "2h 48m"
  releaseDate: string;
  plot: string;
  certificate: 'U' | 'U/A' | 'A';
  director: string;
  cast: CastMember[];
  trailerUrl: string;
  isTrending?: boolean;
  isUpcoming?: boolean;
  formats: string[]; // e.g. ["2D", "3D", "IMAX 3D", "4K Dolby Atmos"]
  availableCityIds?: string[];
  overview?: string;
  similarMovies?: Movie[];
  reviews?: any[];
  tmdbId?: number;
}

export interface Showtime {
  id: string;
  time: string; // e.g., "10:30 AM", "02:15 PM"
  format: string; // e.g., "IMAX 3D", "4K Dolby Atmos"
  priceMultiplier: number;
  screenNumber: string;
  availability: 'available' | 'filling-fast' | 'almost-full';
}

export interface Theatre {
  id: string;
  name: string;
  address: string;
  locationArea: string;
  distanceKm: number;
  cityId: string;
  facilities: string[]; // e.g. ["Recliner Seats", "M-Ticket", "F&B Counter", "Wheelchair Accessible"]
  showtimes: Showtime[];
}

export interface City {
  id: string;
  name: string;
  state: string;
  defaultLanguage: string;
  popularTheatresCount: number;
}

export type SeatTier = 'recliner' | 'platinum' | 'gold' | 'silver';

export interface Seat {
  id: string; // e.g. "A-12"
  row: string; // e.g. "A"
  number: number; // e.g. 12
  tier: SeatTier;
  price: number;
  status: 'available' | 'booked' | 'locked' | 'selected';
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  category: 'combos' | 'popcorn' | 'beverages' | 'snacks';
  price: number;
  image: string;
  isVeg: boolean;
  calories?: string;
}

export interface User {
  fullName: string;
  emailOrPhone: string;
  avatarInitials: string;
  isLoggedIn: boolean;
  cineCoinsBalance: number;
}

export interface BookingFoodEntry {
  foodItem: FoodItem;
  quantity: number;
}

export interface Booking {
  id: string;
  bookingCode: string; // e.g. "CV-98241"
  movieId: string;
  movieTitle: string;
  moviePoster: string;
  movieCertificate: string;
  language: string;
  format: string;
  city: string;
  theatreName: string;
  theatreAddress: string;
  screenNumber: string;
  showDate: string;
  showTime: string;
  seats: string[]; // e.g. ["E-10", "E-11"]
  seatTier: string;
  ticketPriceTotal: number;
  foodItems: BookingFoodEntry[];
  foodTotal: number;
  convenienceFee: number;
  discountAmount: number;
  couponApplied?: string;
  grandTotal: number;
  paymentMethod: string;
  bookedAt: string;
  status: 'confirmed' | 'cancelled';
  cancellationRefundAmount?: number;
  qrCodeValue: string;
}
