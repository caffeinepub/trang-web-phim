import { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { MovieGrid } from '../components/MovieGrid';
import { useMovieSearch } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: movies, isLoading } = useMovieSearch(searchQuery);

  return (
    <div className="container py-8 space-y-8">
      <section className="text-center space-y-4 py-12">
        <div className="flex justify-center mb-6">
          <img 
            src="/assets/generated/film-reel-icon-transparent.dim_64x64.png" 
            alt="" 
            className="w-20 h-20 animate-fade-in"
          />
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
          Khám Phá Bộ Phim Yêu Thích Tiếp Theo
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in">
          Tìm kiếm hàng nghìn bộ phim từ các trang Việt Nam và quốc tế, đọc đánh giá và chia sẻ suy nghĩ của bạn
        </p>
      </section>

      <SearchBar onSearch={setSearchQuery} />

      {searchQuery && (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Kết quả tìm kiếm bao gồm phim từ cơ sở dữ liệu Việt Nam và TMDB. Chỉ hiển thị phim có chất lượng 720p trở lên.
          </AlertDescription>
        </Alert>
      )}

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : movies && movies.length > 0 ? (
        <MovieGrid movies={movies} />
      ) : searchQuery ? (
        <div className="text-center py-16 space-y-4">
          <img 
            src="/assets/generated/movie-snacks.dim_200x200.png" 
            alt="" 
            className="w-32 h-32 mx-auto opacity-50"
          />
          <p className="text-lg text-muted-foreground">
            Không tìm thấy phim cho "{searchQuery}"
          </p>
          <p className="text-sm text-muted-foreground">
            Thử tìm kiếm với tên phim khác
          </p>
        </div>
      ) : (
        <div className="text-center py-16 space-y-4">
          <img 
            src="/assets/generated/movie-snacks.dim_200x200.png" 
            alt="" 
            className="w-32 h-32 mx-auto"
          />
          <p className="text-lg text-muted-foreground">
            Bắt đầu bằng cách tìm kiếm phim ở trên
          </p>
        </div>
      )}
    </div>
  );
}
