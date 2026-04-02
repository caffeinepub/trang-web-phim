import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container py-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>© 2025. Được xây dựng với</span>
            <Heart className="w-4 h-4 fill-destructive text-destructive" />
            <span>bởi</span>
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </div>
          <p className="text-xs text-muted-foreground max-w-md">
            Dữ liệu phim được cung cấp bởi The Movie Database (TMDB). Sản phẩm này sử dụng TMDB API nhưng không được TMDB xác nhận hoặc chứng nhận.
          </p>
        </div>
      </div>
    </footer>
  );
}
