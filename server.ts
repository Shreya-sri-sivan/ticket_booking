import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();
import { CITIES, MOVIES, THEATRES_BY_CITY } from './src/data/mockData.js';

const currentFilePath = typeof __filename !== 'undefined' 
  ? __filename 
  : (import.meta && 'url' in import.meta && import.meta.url ? fileURLToPath(import.meta.url) : path.resolve(process.cwd(), 'server.ts'));
const currentDirPath = typeof __dirname !== 'undefined' ? __dirname : path.dirname(currentFilePath);

async function startServer() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  console.log("MySQL Connected Successfully!");
  const app = express();
  const PORT = 3000;
  

  app.use(express.json());

  // In-memory bookings store
  const userBookings: any[] = [
    {
      id: 'bk-demo-101',
      bookingCode: 'CV-84920',
      movieId: 'm1',
      movieTitle: 'Jana Nayagan',
      moviePoster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000&auto=format&fit=crop',
      movieCertificate: 'U/A',
      language: 'Tamil',
      format: 'IMAX 3D',
      city: 'Chennai',
      theatreName: 'SPI Sathyam Cinemas',
      theatreAddress: '8, Thirumulai Pillai Road, Royapettah, Chennai',
      screenNumber: 'Screen 1 (Sathyam)',
      showDate: 'Today, 30 Jul',
      showTime: '07:45 PM',
      seats: ['F-12', 'F-13'],
      seatTier: 'Platinum',
      ticketPriceTotal: 680,
      foodItems: [],
      foodTotal: 0,
      convenienceFee: 40,
      discountAmount: 136,
      couponApplied: 'CINEFIRST20',
      grandTotal: 874,
      paymentMethod: 'UPI (GPay)',
      bookedAt: new Date(Date.now() - 3600000).toISOString(),
      status: 'confirmed',
      qrCodeValue: 'CV-84920-JANA-NAYAGAN-F12-F13'
    }
  ];

  // API Routes
  app.get('/api/movies', (req, res) => {
    const { city, language, search, genre } = req.query;
    let results = [...MOVIES];

    if (language && language !== 'All') {
      results = results.filter((m) =>
        m.languages.some((l) => l.toLowerCase() === String(language).toLowerCase())
      );
    }

    if (genre && genre !== 'All') {
      results = results.filter((m) =>
        m.genres.some((g) => g.toLowerCase() === String(genre).toLowerCase())
      );
    }

    if (search) {
      const q = String(search).toLowerCase();
      results = results.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.subtitle?.toLowerCase().includes(q) ||
          m.cast.some((c) => c.name.toLowerCase().includes(q) || c.characterName?.toLowerCase().includes(q))
      );
    }

    res.json({ success: true, count: results.length, data: results });
  });

  app.get('/api/theatres', (req, res) => {
    const cityId = (req.query.cityId as string) || 'chennai';
    const theatres = THEATRES_BY_CITY[cityId.toLowerCase()] || THEATRES_BY_CITY['chennai'];
    res.json({ success: true, cityId, count: theatres.length, data: theatres });
  });

  app.get('/api/cities', (_req, res) => {
    res.json({ success: true, data: CITIES });
  });

  app.get('/api/bookings', (_req, res) => {
    res.json({ success: true, data: userBookings });
  });

  app.post('/api/bookings', (req, res) => {
    const newBooking = req.body;
    if (!newBooking.movieId || !newBooking.seats || newBooking.seats.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid booking payload' });
    }

    const bookingId = `bk-${Date.now()}`;
    const bookingCode = `CV-${Math.floor(10000 + Math.random() * 90000)}`;
    
    const savedBooking = {
      ...newBooking,
      id: bookingId,
      bookingCode,
      bookedAt: new Date().toISOString(),
      status: 'confirmed',
      qrCodeValue: `${bookingCode}-${newBooking.movieId}-${newBooking.seats.join('-')}`
    };

    userBookings.unshift(savedBooking);
    res.json({ success: true, message: 'Ticket booked successfully!', data: savedBooking });
  });

  app.post('/api/bookings/:id/cancel', (req, res) => {
    const { id } = req.params;
    const bookingIndex = userBookings.findIndex((b) => b.id === id || b.bookingCode === id);

    if (bookingIndex === -1) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const booking = userBookings[bookingIndex];
    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
    }

    const refundAmount = Math.round(booking.grandTotal * 0.9); // 90% refund policy
    booking.status = 'cancelled';
    booking.cancellationRefundAmount = refundAmount;

    res.json({
      success: true,
      message: `Booking cancelled successfully. ₹${refundAmount} (90%) refunded to your CineVerse Wallet.`,
      data: booking
    });
  });

  app.post('/api/coupons/validate', (req, res) => {
    const { code, amount } = req.body;
    const couponCode = String(code || '').trim().toUpperCase();

    if (couponCode === 'CINEFIRST20') {
      const discount = Math.round(amount * 0.2);
      return res.json({
        valid: true,
        code: 'CINEFIRST20',
        discount,
        description: '20% CineVerse Welcome Discount applied!'
      });
    }

    if (couponCode === 'THALAPATHY50' || couponCode === 'VIJAY50') {
      return res.json({
        valid: true,
        code: couponCode,
        discount: 50,
        description: '₹50 Fan Special Discount applied!'
      });
    }

    if (couponCode === 'SPIDER100') {
      return res.json({
        valid: true,
        code: 'SPIDER100',
        discount: 100,
        description: '₹100 Superhero Special Discount applied!'
      });
    }

    res.status(400).json({ valid: false, message: 'Invalid or expired coupon code. Try CINEFIRST20' });
  });

  // AI Movie Guide & Recommendation Chat API using @google/genai
  app.post('/api/ai-recommend', async (req, res) => {
    try {
      const { userPrompt, city, preferredLanguage } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          success: true,
          aiResponse: `🎬 CineVerse AI Recommendation for ${city || 'Chennai'}:\n\nTop pick: **Jana Nayagan** starring Thalapathy Vijay — massive political action blockbuster directed by H. Vinoth! Also check out **Spider-Man: Brand New Day** in IMAX 3D and **Arulvaan** for rural Chiyaan Vikram action.`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are "CineVerse AI", an expert Indian cinema bot in a movie ticket booking app.
The user is in ${city || 'Chennai'} and prefers ${preferredLanguage || 'Tamil'} movies.
Movie Roster:
1. Jana Nayagan (Tamil political action starring Thalapathy Vijay, Pooja Hegde, Bobby Deol, Dir: H. Vinoth)
2. Spider-Man: Brand New Day (Action Sci-Fi starring Tom Holland, Zendaya, Jacob Batalon)
3. Anbe Diana (Tamil romance starring Kavin, Amritha Aiyer, Yogi Babu)
4. Arulvaan (Tamil rural action drama starring Chiyaan Vikram, Keerthy Suresh, SJ Suryah)
5. Odyssey (Sci-Fi space epic starring Timothée Chalamet, Florence Pugh, Idris Elba)

User asks: "${userPrompt}"

Provide a enthusiastic, helpful, concise response (under 120 words) with emoji recommendations and direct mention of showtime highlights at SPI Sathyam Cinemas or local theatres.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      res.json({
        success: true,
        aiResponse: response.text || 'Enjoy the show at CineVerse!'
      });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.json({
        success: true,
        aiResponse: `🎬 **Jana Nayagan** and **Arulvaan** are trending in ${req.body.city || 'Chennai'}! Book your seats early for SPI Sathyam Cinemas.`
      });
    }
  });

  // Vite development middleware vs Static Production serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CineVerse Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
