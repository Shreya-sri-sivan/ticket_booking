import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

// Interfaces matching the user's SQL schema
export interface DBUser {
  user_id: string;
  full_name: string;
  email: string;
  phone?: string;
  profile_image?: string;
  role: 'customer' | 'admin' | 'theatre_manager';
  created_at: string;
}

export interface DBCity {
  city_id: string;
  city_name: string;
  state: string;
  country: string;
}

export interface DBSeatCategory {
  category_id: string;
  category_name: string;
  price_multiplier: number;
}

export interface DBCoupon {
  coupon_id: string;
  coupon_code: string;
  discount_percent: number;
  expiry_date: string;
  minimum_amount: number;
  is_active: boolean;
}

export interface DBTheatre {
  theatre_id: string;
  theatre_name: string;
  city_id: string;
  address: string;
  latitude: number;
  longitude: number;
  contact_number: string;
  parking: boolean;
  food_court: boolean;
}

export interface DBScreen {
  screen_id: string;
  theatre_id: string;
  screen_name: string;
  screen_type: '2D' | '3D' | 'IMAX' | '4DX';
  total_seats: number;
}

export interface DBFoodItem {
  food_id: string;
  item_name: string;
  price: number;
  image_url: string;
  available: boolean;
}

export interface DBBooking {
  id?: string;
  booking_reference: string;
  user_id: string;
  show_id: string;
  movie_title: string;
  movie_poster: string;
  theatre_name: string;
  seats: string[];
  show_date: string;
  show_time: string;
  total_amount: number;
  convenience_fee: number;
  tax: number;
  booking_status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Refunded';
  booking_time: string;
  payment_method?: string;
  payment_status?: string;
  coupon_code?: string;
  discount_amount?: number;
}

export interface DBReview {
  id?: string;
  user_id: string;
  user_name: string;
  tmdb_movie_id: number;
  rating: number;
  review: string;
  created_at?: string;
}

export interface DBWishlist {
  id?: string;
  user_id: string;
  tmdb_movie_id: number;
  created_at?: string;
}

export interface DBNotification {
  id?: string;
  user_id: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at?: string;
}

/**
 * Initial Seed Data from SQL prompt
 */
const SEED_CITIES: DBCity[] = [
  { city_id: 'chennai', city_name: 'Chennai', state: 'Tamil Nadu', country: 'India' },
  { city_id: 'bengaluru', city_name: 'Bengaluru', state: 'Karnataka', country: 'India' },
  { city_id: 'hyderabad', city_name: 'Hyderabad', state: 'Telangana', country: 'India' },
];

const SEED_SEAT_CATEGORIES: DBSeatCategory[] = [
  { category_id: 'cat_silver', category_name: 'Silver', price_multiplier: 1.00 },
  { category_id: 'cat_gold', category_name: 'Gold', price_multiplier: 1.30 },
  { category_id: 'cat_platinum', category_name: 'Platinum', price_multiplier: 1.60 },
  { category_id: 'cat_recliner', category_name: 'Recliner', price_multiplier: 2.00 },
];

const SEED_COUPONS: DBCoupon[] = [
  { coupon_id: 'cpn_first50', coupon_code: 'FIRST50', discount_percent: 50, expiry_date: '2027-12-31', minimum_amount: 500, is_active: true },
  { coupon_id: 'cpn_student10', coupon_code: 'STUDENT10', discount_percent: 10, expiry_date: '2027-12-31', minimum_amount: 300, is_active: true },
  { coupon_id: 'cpn_festive20', coupon_code: 'FESTIVE20', discount_percent: 20, expiry_date: '2027-12-31', minimum_amount: 600, is_active: true },
];

const SEED_FOOD_ITEMS: DBFoodItem[] = [
  { food_id: 'food_popcorn_lg', item_name: 'Large Salted Popcorn', price: 290, image_url: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?q=80&w=400', available: true },
  { food_id: 'food_caramel_popcorn', item_name: 'Gourmet Caramel Popcorn', price: 340, image_url: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=400', available: true },
  { food_id: 'food_coke', item_name: 'Chilled Pepsi 750ml', price: 180, image_url: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400', available: true },
  { food_id: 'food_nachos', item_name: 'Mexican Nachos with Cheese Dip', price: 280, image_url: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=400', available: true },
];

/**
 * Seed Firestore with initial SQL records if missing
 */
export async function seedFirestoreDatabase() {
  try {
    const citiesSnap = await getDocs(collection(db, 'cities'));
    if (citiesSnap.empty) {
      console.log('Seeding cities into Firestore...');
      for (const city of SEED_CITIES) {
        await setDoc(doc(db, 'cities', city.city_id), city);
      }
    }

    const catsSnap = await getDocs(collection(db, 'seat_categories'));
    if (catsSnap.empty) {
      console.log('Seeding seat categories into Firestore...');
      for (const cat of SEED_SEAT_CATEGORIES) {
        await setDoc(doc(db, 'seat_categories', cat.category_id), cat);
      }
    }

    const couponsSnap = await getDocs(collection(db, 'coupons'));
    if (couponsSnap.empty) {
      console.log('Seeding coupons into Firestore...');
      for (const cpn of SEED_COUPONS) {
        await setDoc(doc(db, 'coupons', cpn.coupon_id), cpn);
      }
    }

    const foodSnap = await getDocs(collection(db, 'food_items'));
    if (foodSnap.empty) {
      console.log('Seeding food items into Firestore...');
      for (const food of SEED_FOOD_ITEMS) {
        await setDoc(doc(db, 'food_items', food.food_id), food);
      }
    }
  } catch (error) {
    console.warn('Error during Firestore database seeding:', error);
  }
}

/**
 * Fetch Cities
 */
export async function getDBCities(): Promise<DBCity[]> {
  try {
    const snap = await getDocs(collection(db, 'cities'));
    if (snap.empty) return SEED_CITIES;
    return snap.docs.map((d) => d.data() as DBCity);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'cities');
    return SEED_CITIES;
  }
}

/**
 * Fetch Coupons
 */
export async function getDBCoupons(): Promise<DBCoupon[]> {
  try {
    const snap = await getDocs(collection(db, 'coupons'));
    if (snap.empty) return SEED_COUPONS;
    return snap.docs.map((d) => d.data() as DBCoupon);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'coupons');
    return SEED_COUPONS;
  }
}

/**
 * Validate Coupon Code
 */
export async function validateCouponCode(code: string, totalAmount: number): Promise<DBCoupon | null> {
  const coupons = await getDBCoupons();
  const found = coupons.find(
    (c) => c.coupon_code.toUpperCase() === code.trim().toUpperCase() && c.is_active
  );
  if (!found) return null;
  if (totalAmount < found.minimum_amount) return null;
  return found;
}

/**
 * Save Booking Record
 */
export async function createDBBooking(booking: DBBooking): Promise<string> {
  const path = 'bookings';
  try {
    const docRef = await addDoc(collection(db, path), {
      ...booking,
      booking_time: new Date().toISOString(),
      createdAt: serverTimestamp()
    });

    // Also record payment
    await addDoc(collection(db, 'payments'), {
      booking_id: docRef.id,
      payment_method: booking.payment_method || 'UPI',
      payment_status: 'Success',
      transaction_id: `TXN_${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      amount: booking.total_amount,
      payment_date: new Date().toISOString()
    });

    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
    return '';
  }
}

/**
 * Get User Bookings
 */
export async function getDBUserBookings(userId: string): Promise<DBBooking[]> {
  const path = 'bookings';
  try {
    const q = query(collection(db, path), where('user_id', '==', userId));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as DBBooking)
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    return [];
  }
}

/**
 * Save Movie Review
 */
export async function addDBReview(review: DBReview): Promise<void> {
  const path = 'reviews';
  try {
    await addDoc(collection(db, path), {
      ...review,
      created_at: new Date().toISOString()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

/**
 * Get Reviews for Movie
 */
export async function getDBMovieReviews(tmdbMovieId: number): Promise<DBReview[]> {
  const path = 'reviews';
  try {
    const q = query(collection(db, path), where('tmdb_movie_id', '==', tmdbMovieId));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as DBReview)
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    return [];
  }
}

/**
 * Wishlist
 */
export async function toggleDBWishlist(userId: string, tmdbMovieId: number): Promise<boolean> {
  const path = 'wishlist';
  try {
    const q = query(collection(db, path), where('user_id', '==', userId), where('tmdb_movie_id', '==', tmdbMovieId));
    const snap = await getDocs(q);
    if (!snap.empty) {
      await deleteDoc(doc(db, path, snap.docs[0].id));
      return false; // removed
    } else {
      await addDoc(collection(db, path), {
        user_id: userId,
        tmdb_movie_id: tmdbMovieId,
        created_at: new Date().toISOString()
      });
      return true; // added
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
    return false;
  }
}

/**
 * Save User profile to Firestore 'users' collection
 */
export async function saveDBUser(user: DBUser): Promise<void> {
  const path = 'users';
  try {
    const userDocId = user.email ? user.email.replace(/[^a-zA-Z0-9]/g, '_') : user.user_id;
    await setDoc(doc(db, path, userDocId), {
      ...user,
      created_at: user.created_at || new Date().toISOString()
    }, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

/**
 * Get User profile from Firestore
 */
export async function getDBUser(emailOrId: string): Promise<DBUser | null> {
  const path = 'users';
  try {
    const userDocId = emailOrId.replace(/[^a-zA-Z0-9]/g, '_');
    const snap = await getDoc(doc(db, path, userDocId));
    if (snap.exists()) {
      return snap.data() as DBUser;
    }
    return null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
    return null;
  }
}
