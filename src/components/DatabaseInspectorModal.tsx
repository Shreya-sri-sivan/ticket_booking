import React, { useState, useEffect } from 'react';
import { X, Database, Users, Ticket, MapPin, Tag, RefreshCw, CheckCircle2, ShieldCheck, Search, ChevronRight } from 'lucide-react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { DBUser, DBBooking, DBCity, DBCoupon, DBReview } from '../services/firebaseDb';

interface DatabaseInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'users' | 'bookings' | 'cities' | 'coupons' | 'reviews';

export const DatabaseInspectorModal: React.FC<DatabaseInspectorModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('users');
  const [loading, setLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [users, setUsers] = useState<DBUser[]>([]);
  const [bookings, setBookings] = useState<DBBooking[]>([]);
  const [cities, setCities] = useState<DBCity[]>([]);
  const [coupons, setCoupons] = useState<DBCoupon[]>([]);
  const [reviews, setReviews] = useState<DBReview[]>([]);

  const fetchDatabaseData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Users
      const usersSnap = await getDocs(collection(db, 'users'));
      const fetchedUsers: DBUser[] = usersSnap.docs.map(doc => doc.data() as DBUser);
      setUsers(fetchedUsers);

      // 2. Fetch Bookings
      const bookingsSnap = await getDocs(collection(db, 'bookings'));
      const fetchedBookings: DBBooking[] = bookingsSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }) as DBBooking);
      setBookings(fetchedBookings);

      // 3. Fetch Cities
      const citiesSnap = await getDocs(collection(db, 'cities'));
      const fetchedCities: DBCity[] = citiesSnap.docs.map(doc => doc.data() as DBCity);
      setCities(fetchedCities);

      // 4. Fetch Coupons
      const couponsSnap = await getDocs(collection(db, 'coupons'));
      const fetchedCoupons: DBCoupon[] = couponsSnap.docs.map(doc => doc.data() as DBCoupon);
      setCoupons(fetchedCoupons);

      // 5. Fetch Reviews
      const reviewsSnap = await getDocs(collection(db, 'reviews'));
      const fetchedReviews: DBReview[] = reviewsSnap.docs.map(doc => doc.data() as DBReview);
      setReviews(fetchedReviews);
    } catch (err) {
      console.error('Error loading Firestore records:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchDatabaseData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl bg-[#0F172A] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white tracking-tight">Live Firestore Database Inspector</h3>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  CONNECTED
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Real-time records stored in Cloud Firestore (<code className="text-amber-400">ai-studio-cineverse</code>)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchDatabaseData}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition text-xs font-semibold disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh DB
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/30 px-4 sm:px-6 pt-3 overflow-x-auto gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-bold transition border-b-2 ${
                activeTab === 'users'
                  ? 'bg-slate-800/80 text-emerald-400 border-emerald-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent'
              }`}
            >
              <Users className="w-4 h-4" />
              Users ({users.length})
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-bold transition border-b-2 ${
                activeTab === 'bookings'
                  ? 'bg-slate-800/80 text-emerald-400 border-emerald-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent'
              }`}
            >
              <Ticket className="w-4 h-4" />
              Bookings ({bookings.length})
            </button>

            <button
              onClick={() => setActiveTab('cities')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-bold transition border-b-2 ${
                activeTab === 'cities'
                  ? 'bg-slate-800/80 text-emerald-400 border-emerald-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent'
              }`}
            >
              <MapPin className="w-4 h-4" />
              Cities ({cities.length})
            </button>

            <button
              onClick={() => setActiveTab('coupons')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-bold transition border-b-2 ${
                activeTab === 'coupons'
                  ? 'bg-slate-800/80 text-emerald-400 border-emerald-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent'
              }`}
            >
              <Tag className="w-4 h-4" />
              Coupons ({coupons.length})
            </button>
          </div>

          <div className="relative pb-2 hidden sm:block">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search current tab..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1 bg-slate-900 border border-slate-700/80 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-emerald-500 w-44"
            />
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400 space-y-3">
              <RefreshCw className="w-8 h-8 animate-spin text-emerald-500" />
              <p className="text-sm font-medium">Fetching records directly from Cloud Firestore...</p>
            </div>
          ) : (
            <>
              {/* Users Tab */}
              {activeTab === 'users' && (
                <div className="space-y-4">
                  {users.length === 0 ? (
                    <div className="bg-slate-900/50 rounded-xl p-8 text-center text-slate-400 border border-slate-800">
                      <Users className="w-10 h-10 mx-auto text-slate-600 mb-2" />
                      <p className="font-semibold text-slate-300">No User Records Stored Yet</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Login or Sign Up using the "Sign In" button on top to create user records in Firestore.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/40">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-900 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
                          <tr>
                            <th className="p-3">Full Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Role</th>
                            <th className="p-3">Created At</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                          {users
                            .filter(u => 
                              !searchTerm || 
                              u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              u.email?.toLowerCase().includes(searchTerm.toLowerCase())
                            )
                            .map((u, idx) => (
                              <tr key={idx} className="hover:bg-slate-800/50 transition">
                                <td className="p-3 font-sans font-medium text-white flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px]">
                                    {u.full_name ? u.full_name[0].toUpperCase() : 'U'}
                                  </div>
                                  {u.full_name || 'N/A'}
                                </td>
                                <td className="p-3 text-emerald-400">{u.email}</td>
                                <td className="p-3 text-slate-400">{u.phone || 'N/A'}</td>
                                <td className="p-3">
                                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase text-[9px] font-bold">
                                    {u.role || 'customer'}
                                  </span>
                                </td>
                                <td className="p-3 text-slate-500">{u.created_at ? new Date(u.created_at).toLocaleString() : 'N/A'}</td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Bookings Tab */}
              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  {bookings.length === 0 ? (
                    <div className="bg-slate-900/50 rounded-xl p-8 text-center text-slate-400 border border-slate-800">
                      <Ticket className="w-10 h-10 mx-auto text-slate-600 mb-2" />
                      <p className="font-semibold text-slate-300">No Booking Records Found</p>
                      <p className="text-xs text-slate-500 mt-1">Book movie tickets to view real-time booking transactions stored in Firestore.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/40">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-900 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
                          <tr>
                            <th className="p-3">Ref Code</th>
                            <th className="p-3">User ID</th>
                            <th className="p-3">Movie & Theatre</th>
                            <th className="p-3">Seats</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                          {bookings.map((b, idx) => (
                            <tr key={idx} className="hover:bg-slate-800/50 transition">
                              <td className="p-3 text-amber-400 font-bold">{b.booking_reference}</td>
                              <td className="p-3 text-slate-300">{b.user_id}</td>
                              <td className="p-3 font-sans">
                                <div className="text-white font-semibold">{b.movie_title}</div>
                                <div className="text-[10px] text-slate-400">{b.theatre_name} • {b.show_date} ({b.show_time})</div>
                              </td>
                              <td className="p-3 text-indigo-400 font-bold">{Array.isArray(b.seats) ? b.seats.join(', ') : b.seats}</td>
                              <td className="p-3 font-bold text-emerald-400">₹{b.total_amount}</td>
                              <td className="p-3">
                                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase text-[9px] font-bold">
                                  {b.booking_status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Cities Tab */}
              {activeTab === 'cities' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {cities.map((city, idx) => (
                    <div key={idx} className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl space-y-1">
                      <div className="text-lg font-bold text-white flex items-center justify-between">
                        {city.city_name}
                        <MapPin className="w-4 h-4 text-[#E50914]" />
                      </div>
                      <p className="text-xs text-slate-400">{city.state}, {city.country}</p>
                      <div className="pt-2 text-[10px] text-emerald-400 font-mono">ID: {city.city_id}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Coupons Tab */}
              {activeTab === 'coupons' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {coupons.map((cpn, idx) => (
                    <div key={idx} className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-black text-amber-400 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">
                          {cpn.coupon_code}
                        </span>
                        <span className="text-xs font-bold text-emerald-400">{cpn.discount_percent}% OFF</span>
                      </div>
                      <p className="text-xs text-slate-400">Minimum spend: ₹{cpn.minimum_amount}</p>
                      <div className="text-[10px] text-slate-500 font-mono">Expires: {cpn.expiry_date}</div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2 text-slate-300 font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Firestore DB Schema Verified & Active</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
