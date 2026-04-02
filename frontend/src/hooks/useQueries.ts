import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Movie, MovieDetails, MovieVideo } from '../types/movie';
import type { Review, StreamingSite, Movie as BackendMovie, StreamingLink } from '../backend';

const TMDB_API_KEY = '8d0e3f8c8c8f8e8f8e8f8e8f8e8f8e8f';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export function useMovieSearch(query: string) {
  const { actor, isFetching } = useActor();

  return useQuery<(Movie | BackendMovie)[]>({
    queryKey: ['movies', 'search', query],
    queryFn: async () => {
      if (!query.trim()) return [];
      
      const results: (Movie | BackendMovie)[] = [];

      // Search backend movies first
      if (actor) {
        try {
          const backendMovies = await actor.layTatCaPhim();
          const filtered = backendMovies.filter(movie => 
            movie.title.toLowerCase().includes(query.toLowerCase())
          );
          results.push(...filtered);
        } catch (error) {
          console.error('Error fetching backend movies:', error);
        }
      }

      // Then search TMDB
      try {
        const response = await fetch(
          `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=vi-VN&page=1`
        );
        
        if (response.ok) {
          const data = await response.json();
          results.push(...(data.results || []));
        }
      } catch (error) {
        console.error('Error fetching TMDB movies:', error);
      }
      
      return results;
    },
    enabled: query.trim().length > 0 && !isFetching,
    staleTime: 5 * 60 * 1000
  });
}

export function useMovieDetails(movieId: string) {
  return useQuery<MovieDetails>({
    queryKey: ['movies', 'details', movieId],
    queryFn: async () => {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=vi-VN&append_to_response=credits`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch movie details');
      }
      
      return response.json();
    },
    enabled: !!movieId && !movieId.startsWith('backend-'),
    staleTime: 10 * 60 * 1000
  });
}

export function useBackendMovieDetails(movieTitle: string) {
  const { actor, isFetching } = useActor();

  return useQuery<BackendMovie | null>({
    queryKey: ['backend-movies', 'details', movieTitle],
    queryFn: async () => {
      if (!actor) return null;
      return actor.layPhimTheoTen(movieTitle);
    },
    enabled: !!actor && !isFetching && !!movieTitle
  });
}

export function useMovieVideos(movieId: string) {
  return useQuery<MovieVideo[]>({
    queryKey: ['movies', 'videos', movieId],
    queryFn: async () => {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/${movieId}/videos?api_key=${TMDB_API_KEY}&language=vi-VN`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch movie videos');
      }
      
      const data = await response.json();
      return data.results || [];
    },
    enabled: !!movieId && !movieId.startsWith('backend-'),
    staleTime: 10 * 60 * 1000
  });
}

export function useMovieReviews(movieId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['reviews', movieId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.layDanhGia(movieId);
    },
    enabled: !!actor && !isFetching && !!movieId
  });
}

export function useAddReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      movieId,
      rating,
      text
    }: {
      movieId: string;
      rating: number;
      text: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.themDanhGia(movieId, BigInt(rating), text);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews', variables.movieId] });
    }
  });
}

export function useStreamingSites() {
  const { actor, isFetching } = useActor();

  return useQuery<StreamingSite[]>({
    queryKey: ['streaming-sites'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.layTrangPhim();
    },
    enabled: !!actor && !isFetching
  });
}

export function useAddStreamingSite() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      logoUrl,
      baseUrl,
      quality
    }: {
      name: string;
      logoUrl: string;
      baseUrl: string;
      quality: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.themTrangPhim(name, logoUrl, baseUrl, quality);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['streaming-sites'] });
    }
  });
}

export function useBackendMovies() {
  const { actor, isFetching } = useActor();

  return useQuery<BackendMovie[]>({
    queryKey: ['backend-movies'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.layTatCaPhim();
    },
    enabled: !!actor && !isFetching
  });
}

export function useAddMovie() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (movie: {
      title: string;
      year: number;
      synopsis: string;
      cast: string;
      posterUrl: string;
      trailerUrl: string;
      quality: string;
      streamingLinks: StreamingLink[];
      source: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.themPhim(
        movie.title,
        BigInt(movie.year),
        movie.synopsis,
        movie.cast,
        movie.posterUrl,
        movie.trailerUrl,
        movie.quality,
        movie.streamingLinks,
        movie.source
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['backend-movies'] });
      queryClient.invalidateQueries({ queryKey: ['movies', 'search'] });
    }
  });
}

export function useBulkImportMovies() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (movies: BackendMovie[]) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.nhapDuLieuHangLoat(movies);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['backend-movies'] });
      queryClient.invalidateQueries({ queryKey: ['movies', 'search'] });
    }
  });
}
