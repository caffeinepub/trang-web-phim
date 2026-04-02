import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Film, Calendar, Star } from 'lucide-react';
import { useBackendMovies } from '../hooks/useQueries';

export function MovieListAdmin() {
  const { data: movies, isLoading } = useBackendMovies();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <Skeleton className="w-24 h-36 rounded" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <Film className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg text-muted-foreground">
            Chưa có phim nào được thêm
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Sử dụng tab "Thêm Phim" hoặc "Nhập Hàng Loạt" để thêm phim mới
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Tổng số phim: {movies.length}</span>
            <Badge variant="secondary">{movies.length} phim</Badge>
          </CardTitle>
        </CardHeader>
      </Card>

      {movies.map((movie) => (
        <Card key={movie.title}>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-24 h-36 object-cover rounded shadow-md"
                onError={(e) => {
                  e.currentTarget.src = '/assets/generated/movie-snacks.dim_200x200.png';
                }}
              />
              <div className="flex-1 space-y-3">
                <div>
                  <h3 className="font-display text-xl font-bold">{movie.title}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {Number(movie.year)}
                    </span>
                    <Badge variant="outline">{movie.quality}</Badge>
                    <Badge variant="secondary">{movie.source}</Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {movie.synopsis}
                </p>
                {movie.cast && (
                  <p className="text-sm">
                    <strong>Diễn viên:</strong> {movie.cast}
                  </p>
                )}
                {movie.streamingLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {movie.streamingLinks.map((link, idx) => (
                      <Badge key={idx} variant="default" className="text-xs">
                        {link.siteName} ({link.quality})
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
