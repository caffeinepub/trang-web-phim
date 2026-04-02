import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';
import type { MovieDetails } from '../types/movie';

interface MovieInfoProps {
  movie: MovieDetails;
}

export function MovieInfo({ movie }: MovieInfoProps) {
  return (
    <div className="grid md:grid-cols-[300px_1fr] gap-8">
      <div className="space-y-6">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-lg shadow-cinema"
          />
        ) : (
          <div className="aspect-[2/3] bg-muted rounded-lg flex items-center justify-center">
            <span className="text-muted-foreground">No Poster</span>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {movie.overview || 'No overview available.'}
            </p>
          </CardContent>
        </Card>

        {movie.credits?.cast && movie.credits.cast.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Cast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {movie.credits.cast.slice(0, 6).map((actor) => (
                  <div key={actor.id} className="space-y-2">
                    {actor.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                        alt={actor.name}
                        className="w-full aspect-[2/3] object-cover rounded-md"
                      />
                    ) : (
                      <div className="w-full aspect-[2/3] bg-muted rounded-md flex items-center justify-center">
                        <Users className="w-8 h-8 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-sm">{actor.name}</p>
                      <p className="text-xs text-muted-foreground">{actor.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
