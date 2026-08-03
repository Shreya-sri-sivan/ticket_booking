import { CastMember, Movie } from '../types';

// Environment variables from Vite .env
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '7592e5604486c69e4dc424dfdbecf4f5';
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_URL || 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/original';

// Optional Bearer Token if specified in environment
const BEARER_TOKEN = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN || '';

/**
 * TMDb API Raw Interfaces
 */
export interface TMDbMovie {
  id: number;
  title: string;
  original_title?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
  genres?: { id: number; name: string }[];
  original_language: string;
  popularity?: number;
  runtime?: number;
  adult?: boolean;
}

export interface TMDbCast {
  id: number;
  name: string;
  character: string;
  known_for_department?: string;
  profile_path: string | null;
}

export interface TMDbCrew {
  id: number;
  name: string;
  job: string;
  department: string;
}

export interface TMDbVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface TMDbReview {
  id: string;
  author: string;
  content: string;
  created_at: string;
  author_details?: {
    username?: string;
    avatar_path?: string;
    rating?: number;
  };
}

export interface TMDbImage {
  file_path: string;
  width: number;
  height: number;
  aspect_ratio: number;
}

export interface TMDbPaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

// In-Memory API Cache to optimize performance and prevent duplicate requests
const apiCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache

// TMDb Genre Dictionary
const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

// ISO Language Code Map
const LANGUAGE_MAP: Record<string, string> = {
  en: 'English',
  hi: 'Hindi',
  ta: 'Tamil',
  te: 'Telugu',
  ml: 'Malayalam',
  kn: 'Kannada',
  mr: 'Marathi',
  bn: 'Bengali',
  pa: 'Punjabi',
  es: 'Spanish',
  fr: 'French',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese',
};

/**
 * Reusable helper to generate full TMDb image URLs
 */
export function getTMDbImageUrl(
  path: string | null,
  size: 'w500' | 'original' | 'w300' | 'w185' = 'w500'
): string {
  if (!path) {
    return 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop';
  }
  if (path.startsWith('http')) return path;
  const baseUrl = size === 'original' ? BACKDROP_BASE_URL : IMAGE_BASE_URL;
  return `${baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Reusable core fetcher with caching, error handling, and header/query param auth
 */
async function fetchFromTMDb<T>(
  endpoint: string,
  params: Record<string, string | number> = {}
): Promise<T> {
  const queryParams = new URLSearchParams();

  // Attach API key if present
  if (API_KEY) {
    queryParams.set('api_key', API_KEY);
  }

  // Append extra params
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null) {
      queryParams.set(key, String(val));
    }
  });

  const url = `${BASE_URL}${endpoint}?${queryParams.toString()}`;

  // Check cache
  const cached = apiCache.get(url);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data as T;
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (BEARER_TOKEN) {
    headers['Authorization'] = `Bearer ${BEARER_TOKEN}`;
  }

  try {
    const response = await fetch(url, { headers });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`TMDb API Error (${response.status}): ${errorText || response.statusText}`);
    }

    const data: T = await response.json();
    apiCache.set(url, { data, timestamp: Date.now() });
    return data;
  } catch (error) {
    console.error(`TMDb Fetch Error [${endpoint}]:`, error);
    throw error;
  }
}

/**
 * Transform TMDb Movie object to App Movie model
 */
export function formatTMDbMovieToAppMovie(
  tmdb: TMDbMovie,
  extra?: {
    cast?: CastMember[];
    director?: string;
    videos?: TMDbVideo[];
    similar?: Movie[];
    reviews?: TMDbReview[];
    runtime?: number;
  }
): Movie {
  const genres = tmdb.genres
    ? tmdb.genres.map((g) => g.name)
    : (tmdb.genre_ids || []).map((id) => GENRE_MAP[id] || 'Cinema');

  const langCode = (tmdb.original_language || 'en').toLowerCase();
  const primaryLang = LANGUAGE_MAP[langCode] || langCode.toUpperCase();
  const languages = Array.from(new Set([primaryLang, 'Hindi', 'Tamil', 'Telugu', 'English'])).slice(0, 3);

  const runtimeMinutes = extra?.runtime || tmdb.runtime || 135;
  const hours = Math.floor(runtimeMinutes / 60);
  const mins = runtimeMinutes % 60;
  const duration = `${hours}h ${mins}m`;

  const rating = Math.round((tmdb.vote_average || 7.5) * 10) / 10;
  const votesCount = tmdb.vote_count > 1000
    ? `${(tmdb.vote_count / 1000).toFixed(1)}K`
    : String(tmdb.vote_count || 120);

  const trailerKey = extra?.videos?.find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  )?.key || extra?.videos?.find((v) => v.site === 'YouTube')?.key;

  const trailerUrl = trailerKey
    ? `https://www.youtube.com/embed/${trailerKey}`
    : 'https://www.youtube.com/embed/dQw4w9WgXcQ';

  const defaultCast: CastMember[] = [
    {
      id: 'c-lead-1',
      name: 'Lead Actor',
      role: 'Protagonist',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      bio: 'Acclaimed international cinema artist.'
    },
    {
      id: 'c-lead-2',
      name: 'Co-Star',
      role: 'Co-Lead',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      bio: 'Award-winning performer.'
    }
  ];

  return {
    id: String(tmdb.id),
    title: tmdb.title,
    subtitle: tmdb.original_title && tmdb.original_title !== tmdb.title ? tmdb.original_title : undefined,
    poster: getTMDbImageUrl(tmdb.poster_path, 'w500'),
    backdrop: getTMDbImageUrl(tmdb.backdrop_path, 'original'),
    genres: genres.length > 0 ? genres : ['Action', 'Drama'],
    languages,
    rating,
    votesCount,
    duration,
    releaseDate: tmdb.release_date || '2026-01-01',
    plot: tmdb.overview || 'Synopsis not available.',
    certificate: tmdb.adult ? 'A' : (rating >= 8.5 ? 'U' : 'U/A'),
    director: extra?.director || 'Featured Director',
    cast: extra?.cast && extra.cast.length > 0 ? extra.cast : defaultCast,
    trailerUrl,
    formats: ['2D', '3D', 'IMAX 3D', '4K Dolby Atmos'],
    availableCityIds: ['chennai', 'mumbai', 'bengaluru', 'hyderabad', 'kochi', 'delhi'],
    overview: tmdb.overview,
    similarMovies: extra?.similar,
    reviews: extra?.reviews,
    tmdbId: tmdb.id
  };
}

// ---------------------------------------------------------------------------
// REQUIRED API FUNCTIONS
// ---------------------------------------------------------------------------

/**
 * 1. Get Now Playing Movies
 */
export async function getNowPlayingMovies(page: number = 1): Promise<Movie[]> {
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>('/movie/now_playing', { page });
  return (data.results || []).map((m) => formatTMDbMovieToAppMovie(m));
}

/**
 * 2. Get Popular Movies
 */
export async function getPopularMovies(page: number = 1): Promise<Movie[]> {
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>('/movie/popular', { page });
  return (data.results || []).map((m) => formatTMDbMovieToAppMovie(m));
}

/**
 * 3. Get Upcoming Movies
 */
export async function getUpcomingMovies(page: number = 1): Promise<Movie[]> {
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>('/movie/upcoming', { page });
  return (data.results || []).map((m) => formatTMDbMovieToAppMovie(m));
}

/**
 * 4. Get Top Rated Movies
 */
export async function getTopRatedMovies(page: number = 1): Promise<Movie[]> {
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>('/movie/top_rated', { page });
  return (data.results || []).map((m) => formatTMDbMovieToAppMovie(m));
}

/**
 * 5. Get Trending Movies
 */
export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'week'): Promise<Movie[]> {
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>(`/trending/movie/${timeWindow}`);
  return (data.results || []).map((m) => formatTMDbMovieToAppMovie(m));
}

/**
 * 6. Search Movies
 */
export async function searchMovies(query: string, page: number = 1): Promise<Movie[]> {
  if (!query || !query.trim()) return [];
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>('/search/movie', { query, page });
  return (data.results || []).map((m) => formatTMDbMovieToAppMovie(m));
}

/**
 * 7. Get Movie Details by ID (along with credits, videos, similar, reviews)
 */
export async function getMovieDetails(movieId: string | number): Promise<Movie> {
  const [details, credits, videos, similar, reviews] = await Promise.all([
    fetchFromTMDb<TMDbMovie>(`/movie/${movieId}`),
    fetchFromTMDb<{ cast: TMDbCast[]; crew: TMDbCrew[] }>(`/movie/${movieId}/credits`).catch(() => ({ cast: [], crew: [] })),
    fetchFromTMDb<{ results: TMDbVideo[] }>(`/movie/${movieId}/videos`).catch(() => ({ results: [] })),
    fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>(`/movie/${movieId}/similar`).catch(() => ({ results: [] })),
    fetchFromTMDb<TMDbPaginatedResponse<TMDbReview>>(`/movie/${movieId}/reviews`).catch(() => ({ results: [] }))
  ]);

  const castMembers: CastMember[] = (credits.cast || []).slice(0, 8).map((c) => ({
    id: String(c.id),
    name: c.name,
    role: c.known_for_department || 'Actor',
    characterName: c.character,
    image: getTMDbImageUrl(c.profile_path, 'w185'),
    bio: c.character ? `Plays ${c.character} in the film.` : 'Main cast member.'
  }));

  const directorObj = (credits.crew || []).find((cr) => cr.job === 'Director');
  const director = directorObj ? directorObj.name : 'Renowned Director';

  const similarMovies = (similar.results || []).slice(0, 6).map((m) => formatTMDbMovieToAppMovie(m));
  const movieReviews = reviews.results || [];

  return formatTMDbMovieToAppMovie(details, {
    cast: castMembers,
    director,
    videos: videos.results || [],
    similar: similarMovies,
    reviews: movieReviews,
    runtime: details.runtime
  });
}

/**
 * 8. Get Movie Cast
 */
export async function getMovieCast(movieId: string | number): Promise<CastMember[]> {
  const data = await fetchFromTMDb<{ cast: TMDbCast[] }>(`/movie/${movieId}/credits`);
  return (data.cast || []).slice(0, 10).map((c) => ({
    id: String(c.id),
    name: c.name,
    role: c.known_for_department || 'Actor',
    characterName: c.character,
    image: getTMDbImageUrl(c.profile_path, 'w185'),
    bio: c.character ? `Plays ${c.character}` : 'Cast member.'
  }));
}

/**
 * 9. Get Movie Videos (Trailers)
 */
export async function getMovieVideos(movieId: string | number): Promise<TMDbVideo[]> {
  const data = await fetchFromTMDb<{ results: TMDbVideo[] }>(`/movie/${movieId}/videos`);
  return data.results || [];
}

/**
 * 10. Get Similar Movies
 */
export async function getSimilarMovies(movieId: string | number): Promise<Movie[]> {
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbMovie>>(`/movie/${movieId}/similar`);
  return (data.results || []).map((m) => formatTMDbMovieToAppMovie(m));
}

/**
 * 11. Get Movie Reviews
 */
export async function getMovieReviews(movieId: string | number): Promise<TMDbReview[]> {
  const data = await fetchFromTMDb<TMDbPaginatedResponse<TMDbReview>>(`/movie/${movieId}/reviews`);
  return data.results || [];
}

/**
 * 12. Get Movie Images
 */
export async function getMovieImages(
  movieId: string | number
): Promise<{ backdrops: TMDbImage[]; posters: TMDbImage[] }> {
  const data = await fetchFromTMDb<{ backdrops: TMDbImage[]; posters: TMDbImage[] }>(
    `/movie/${movieId}/images`
  );
  return {
    backdrops: data.backdrops || [],
    posters: data.posters || []
  };
}
