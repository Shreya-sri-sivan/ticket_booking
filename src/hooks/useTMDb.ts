import { useState, useEffect, useCallback } from 'react';
import { Movie } from '../types';
import {
  getNowPlayingMovies,
  getPopularMovies,
  getUpcomingMovies,
  getTopRatedMovies,
  getTrendingMovies,
  searchMovies,
  getMovieDetails,
  TMDbReview
} from '../services/tmdb';

export type MovieCategory = 'now_playing' | 'popular' | 'upcoming' | 'top_rated' | 'trending';

export function useTMDbMovies(initialCategory: MovieCategory = 'now_playing') {
  const [category, setCategory] = useState<MovieCategory>(initialCategory);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let data: Movie[] = [];
      if (searchQuery.trim()) {
        data = await searchMovies(searchQuery.trim());
      } else {
        switch (category) {
          case 'now_playing':
            data = await getNowPlayingMovies();
            break;
          case 'popular':
            data = await getPopularMovies();
            break;
          case 'upcoming':
            data = await getUpcomingMovies();
            break;
          case 'top_rated':
            data = await getTopRatedMovies();
            break;
          case 'trending':
            data = await getTrendingMovies();
            break;
          default:
            data = await getNowPlayingMovies();
        }
      }
      setMovies(data);
    } catch (err: any) {
      console.error('Failed to fetch movies from TMDb API:', err);
      setError(err?.message || 'Failed to connect to TMDb API. Please check your internet connection or API key.');
    } finally {
      setLoading(false);
    }
  }, [category, searchQuery]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return {
    movies,
    loading,
    error,
    category,
    setCategory,
    searchQuery,
    setSearchQuery,
    refetch: fetchMovies
  };
}

export function useMovieDetails(movieId: string | null) {
  const [movieDetails, setMovieDetails] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!movieId) {
      setMovieDetails(null);
      return;
    }

    let isMounted = true;
    setLoading(true);
    setError(null);

    getMovieDetails(movieId)
      .then((data) => {
        if (isMounted) {
          setMovieDetails(data);
        }
      })
      .catch((err: any) => {
        if (isMounted) {
          console.error(`Failed to fetch details for movie ${movieId}:`, err);
          setError(err?.message || 'Failed to load movie details from TMDb.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [movieId]);

  return { movieDetails, loading, error };
}
