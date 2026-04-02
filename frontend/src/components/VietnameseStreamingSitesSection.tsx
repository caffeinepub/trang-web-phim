import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Tv } from 'lucide-react';
import type { StreamingSite } from '../backend';

interface VietnameseStreamingSitesSectionProps {
  streamingSites: StreamingSite[];
  isLoading: boolean;
  movieTitle: string;
}

export function VietnameseStreamingSitesSection({ 
  streamingSites, 
  isLoading, 
  movieTitle 
}: VietnameseStreamingSitesSectionProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tv className="w-5 h-5" />
            Xem Phim Trên Các Trang Việt Nam
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Skeleton className="w-32 h-12 rounded-lg" />
            <Skeleton className="w-32 h-12 rounded-lg" />
            <Skeleton className="w-32 h-12 rounded-lg" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!streamingSites || streamingSites.length === 0) {
    return (
      <Card className="border-muted">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tv className="w-5 h-5" />
            Xem Phim Trên Các Trang Việt Nam
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Hiện tại không có trang phim Việt Nam nào cung cấp nội dung cho bộ phim này.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-accent/20 bg-gradient-to-br from-card to-accent/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Tv className="w-6 h-6 text-accent" />
              Xem Phim Trên Các Trang Việt Nam
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Tiếp tục xem phần tiếp theo hoặc toàn bộ phim trên các trang phim Việt Nam chính thức
            </p>
          </div>
          <Badge variant="default" className="bg-primary text-primary-foreground">
            Hợp Pháp
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {streamingSites.map((site) => (
            <a
              key={site.name}
              href={site.baseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              title={`Xem trên ${site.name}`}
            >
              <div className="relative h-16 rounded-lg overflow-hidden shadow-md transition-all group-hover:scale-105 group-hover:shadow-xl bg-white dark:bg-gray-800 flex items-center justify-center p-3 border-2 border-transparent group-hover:border-accent">
                <img
                  src={site.logoUrl}
                  alt={site.name}
                  className="max-w-full max-h-full object-contain"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <p className="text-xs text-center mt-2 text-muted-foreground group-hover:text-accent transition-colors font-medium">
                {site.name}
              </p>
            </a>
          ))}
        </div>
        
        <div className="pt-4 border-t space-y-2">
          <p className="text-xs text-muted-foreground flex items-center gap-2">
            <ExternalLink className="w-3 h-3" />
            Nhấp vào logo để truy cập trang web và tìm kiếm "{movieTitle}"
          </p>
          <p className="text-xs text-muted-foreground">
            Các liên kết dẫn đến các trang web phim Việt Nam hợp pháp. Nội dung có thể khác nhau tùy theo từng trang.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
