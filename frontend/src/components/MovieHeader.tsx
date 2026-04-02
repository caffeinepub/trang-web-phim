import { Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { MovieDetails } from '../types/movie';

interface MovieHeaderProps {
  movie: MovieDetails;
}

export function MovieHeader({ movie }: MovieHeaderProps) {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      {movie.backdrop_path && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
        </>
      )}
      
      <div className="relative container h-full flex items-end pb-12">
        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap gap-2">
            {movie.genres?.map((genre) => (
              <Badge key={genre.id} variant="secondary">
                {genre.name}
              </Badge>
            ))}
          </div>
          
          <h1 className="font-display text-4xl md:text-6xl font-bold text-balance">
            {movie.title}
          </h1>
          
          <div className="flex items-center gap-4 text-sm">
            <span className="text-muted-foreground">
              {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
            </span>
            {movie.runtime && (
              <>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{movie.runtime} min</span>
              </>
            )}
            {movie.vote_average > 0 && (
              <>
                <span className="text-muted-foreground">•</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="font-medium">{movie.vote_average.toFixed(1)}</span>
                  <span className="text-muted-foreground">/ 10</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
