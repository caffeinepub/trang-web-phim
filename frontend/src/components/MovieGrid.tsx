import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Calendar } from 'lucide-react';
import type { Movie } from '../types/movie';
import type { Movie as BackendMovie } from '../backend';

interface MovieGridProps {
  movies: (Movie | BackendMovie)[];
}

function isBackendMovie(movie: Movie | BackendMovie): movie is BackendMovie {
  return 'source' in movie;
}

export function MovieGrid({ movies }: MovieGridProps) {
  const navigate = useNavigate();

  const handleMovieClick = (movie: Movie | BackendMovie) => {
    if (isBackendMovie(movie)) {
      navigate({ to: '/movie/$movieId', params: { movieId: `backend-${movie.title}` } });
    } else {
      navigate({ to: '/movie/$movieId', params: { movieId: movie.id.toString() } });
    }
  };

  const getImageUrl = (movie: Movie | BackendMovie) => {
    if (isBackendMovie(movie)) {
      return movie.posterUrl;
    }
    return movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : '/assets/generated/movie-snacks.dim_200x200.png';
  };

  const getTitle = (movie: Movie | BackendMovie) => {
    return movie.title;
  };

  const getYear = (movie: Movie | BackendMovie) => {
    if (isBackendMovie(movie)) {
      return Number(movie.year);
    }
    return movie.release_date ? new Date(movie.release_date).getFullYear() : null;
  };

  const getRating = (movie: Movie | BackendMovie) => {
    if (isBackendMovie(movie)) {
      return null;
    }
    return movie.vote_average;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {movies.map((movie, index) => (
        <Card
          key={isBackendMovie(movie) ? `backend-${movie.title}` : movie.id}
          className="group cursor-pointer overflow-hidden transition-all hover:scale-105 hover:shadow-xl"
          onClick={() => handleMovieClick(movie)}
        >
          <div className="relative aspect-[2/3] overflow-hidden">
            <img
              src={getImageUrl(movie)}
              alt={getTitle(movie)}
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
              loading={index < 10 ? 'eager' : 'lazy'}
              onError={(e) => {
                e.currentTarget.src = '/assets/generated/movie-snacks.dim_200x200.png';
              }}
            />
            {isBackendMovie(movie) && (
              <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
                Việt Nam
              </Badge>
            )}
          </div>
          <CardContent className="p-4 space-y-2">
            <h3 className="font-semibold line-clamp-2 min-h-[2.5rem]">
              {getTitle(movie)}
            </h3>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              {getYear(movie) && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {getYear(movie)}
                </span>
              )}
              {getRating(movie) !== null && (
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  {getRating(movie)?.toFixed(1)}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
