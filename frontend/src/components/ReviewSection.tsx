import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Star, MessageSquare, User } from 'lucide-react';
import type { Review } from '../backend';

interface ReviewSectionProps {
  reviews: Review[];
  isLoading: boolean;
}

export function ReviewSection({ reviews, isLoading }: ReviewSectionProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-3 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center space-y-4">
          <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground" />
          <div>
            <p className="text-lg font-medium">Chưa có đánh giá nào</p>
            <p className="text-sm text-muted-foreground">
              Hãy là người đầu tiên chia sẻ suy nghĩ của bạn về bộ phim này!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h3 className="font-display text-xl font-semibold">
          Đánh Giá Từ Người Xem Thực
        </h3>
        <Badge variant="secondary" className="text-xs">
          {reviews.length} {reviews.length === 1 ? 'Đánh Giá' : 'Đánh Giá'}
        </Badge>
      </div>
      
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <Card key={index} className="animate-fade-in border-l-4 border-l-accent/50">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-medium">Người Xem</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {new Date(Number(review.timestamp) / 1000000).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Number(review.rating)
                            ? 'fill-accent text-accent'
                            : 'text-muted-foreground/30'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-accent">
                    {Number(review.rating)}/5 Sao
                  </span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="text-muted-foreground leading-relaxed">
                {review.text}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
