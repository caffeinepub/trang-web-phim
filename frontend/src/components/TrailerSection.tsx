import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Play, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { MovieVideo } from '../types/movie';

interface TrailerSectionProps {
  videos: MovieVideo[];
  isLoading: boolean;
}

export function TrailerSection({ videos, isLoading }: TrailerSectionProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="w-5 h-5" />
            Trailer Chính Thức
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="w-full aspect-video rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  // Find official trailer or first clip/teaser (prefer official YouTube trailers)
  const trailer = videos.find(
    (video) =>
      video.site === 'YouTube' &&
      video.type === 'Trailer' &&
      video.official
  ) || videos.find(
    (video) =>
      video.site === 'YouTube' &&
      video.type === 'Trailer'
  ) || videos.find(
    (video) =>
      video.site === 'YouTube' &&
      (video.type === 'Teaser' || video.type === 'Clip')
  );

  if (!trailer) {
    return null;
  }

  return (
    <Card className="border-accent/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="w-5 h-5 text-accent" />
          {trailer.type === 'Trailer' ? 'Trailer Chính Thức' : 'Đoạn Phim'}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Xem trailer hoặc đoạn phim giới thiệu hợp pháp
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black shadow-cinema">
          <iframe
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title={trailer.name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-xs">
            Chỉ nội dung hợp pháp và có thể nhúng được hiển thị. Để xem toàn bộ phim, vui lòng truy cập các trang web phim Việt Nam bên dưới.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
