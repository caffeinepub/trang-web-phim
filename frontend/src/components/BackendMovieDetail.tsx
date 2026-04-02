import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Film, Star, ExternalLink } from 'lucide-react';
import type { Movie as BackendMovie } from '../backend';

interface BackendMovieDetailProps {
  movie: BackendMovie;
}

export function BackendMovieDetail({ movie }: BackendMovieDetailProps) {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background z-10" />
      
      <div className="relative h-[400px] overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover blur-xl scale-110 opacity-30"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <div className="container relative z-20 -mt-64">
        <div className="grid md:grid-cols-[300px_1fr] gap-8">
          <Card className="overflow-hidden shadow-2xl">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full aspect-[2/3] object-cover"
              onError={(e) => {
                e.currentTarget.src = '/assets/generated/movie-snacks.dim_200x200.png';
              }}
            />
          </Card>

          <div className="space-y-6 pt-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="default" className="bg-accent text-accent-foreground">
                  {movie.source}
                </Badge>
                <Badge variant="outline">{movie.quality}</Badge>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                {movie.title}
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {Number(movie.year)}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="font-semibold text-lg mb-2">Nội Dung</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {movie.synopsis}
                </p>
              </div>

              {movie.cast && (
                <div>
                  <h2 className="font-semibold text-lg mb-2">Diễn Viên</h2>
                  <p className="text-muted-foreground">{movie.cast}</p>
                </div>
              )}

              {movie.trailerUrl && (
                <div>
                  <h2 className="font-semibold text-lg mb-2">Trailer</h2>
                  <Card>
                    <CardContent className="pt-6">
                      {movie.trailerUrl.includes('youtube.com') || movie.trailerUrl.includes('youtu.be') ? (
                        <div className="aspect-video">
                          <iframe
                            src={movie.trailerUrl.replace('watch?v=', 'embed/')}
                            className="w-full h-full rounded"
                            allowFullScreen
                            title="Trailer"
                          />
                        </div>
                      ) : (
                        <a
                          href={movie.trailerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-accent hover:underline"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Xem trailer
                        </a>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}

              {movie.streamingLinks.length > 0 && (
                <div>
                  <h2 className="font-semibold text-lg mb-2">Xem Phim</h2>
                  <div className="flex flex-wrap gap-2">
                    {movie.streamingLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                      >
                        <Badge variant="default" className="cursor-pointer group-hover:bg-accent transition-colors">
                          <Film className="w-3 h-3 mr-1" />
                          {link.siteName} ({link.quality})
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </Badge>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
