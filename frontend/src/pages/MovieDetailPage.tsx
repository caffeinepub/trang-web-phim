import { useParams, useNavigate } from '@tanstack/react-router';
import { useMovieDetails, useMovieReviews, useAddReview, useMovieVideos, useStreamingSites, useBackendMovieDetails } from '../hooks/useQueries';
import { MovieHeader } from '../components/MovieHeader';
import { MovieInfo } from '../components/MovieInfo';
import { ReviewSection } from '../components/ReviewSection';
import { ReviewForm } from '../components/ReviewForm';
import { TrailerSection } from '../components/TrailerSection';
import { VietnameseStreamingSitesSection } from '../components/VietnameseStreamingSitesSection';
import { BackendMovieDetail } from '../components/BackendMovieDetail';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function MovieDetailPage() {
  const { movieId } = useParams({ from: '/movie/$movieId' });
  const navigate = useNavigate();
  
  const isBackendMovie = movieId.startsWith('backend-');
  const backendMovieTitle = isBackendMovie ? movieId.replace('backend-', '') : '';
  
  const { data: movie, isLoading: isLoadingMovie } = useMovieDetails(movieId);
  const { data: backendMovie, isLoading: isLoadingBackendMovie } = useBackendMovieDetails(backendMovieTitle);
  const { data: reviews, isLoading: isLoadingReviews } = useMovieReviews(movieId);
  const { data: videos, isLoading: isLoadingVideos } = useMovieVideos(movieId);
  const { data: streamingSites, isLoading: isLoadingSites } = useStreamingSites();
  const addReviewMutation = useAddReview();

  const handleSubmitReview = async (rating: number, text: string) => {
    try {
      await addReviewMutation.mutateAsync({
        movieId,
        rating,
        text
      });
      toast.success('Đánh giá đã được gửi thành công!');
    } catch (error) {
      toast.error('Không thể gửi đánh giá. Vui lòng thử lại.');
    }
  };

  if (isBackendMovie) {
    if (isLoadingBackendMovie) {
      return (
        <div className="container py-8 space-y-8">
          <Skeleton className="h-10 w-32" />
          <div className="grid md:grid-cols-[300px_1fr] gap-8">
            <Skeleton className="aspect-[2/3] w-full rounded-lg" />
            <div className="space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        </div>
      );
    }

    if (!backendMovie) {
      return (
        <div className="container py-16 text-center space-y-4">
          <p className="text-lg text-muted-foreground">Không tìm thấy phim</p>
          <Button onClick={() => navigate({ to: '/' })}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại tìm kiếm
          </Button>
        </div>
      );
    }

    return (
      <div className="min-h-screen">
        <BackendMovieDetail movie={backendMovie} />
        
        <div className="container py-8 space-y-12">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/' })}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại tìm kiếm
          </Button>

          <div className="space-y-8">
            <div>
              <h2 className="font-display text-3xl font-bold mb-6">Đánh Giá Của Người Xem</h2>
              <ReviewForm
                onSubmit={handleSubmitReview}
                isSubmitting={addReviewMutation.isPending}
              />
            </div>

            <ReviewSection
              reviews={reviews || []}
              isLoading={isLoadingReviews}
            />
          </div>
        </div>
      </div>
    );
  }

  if (isLoadingMovie) {
    return (
      <div className="container py-8 space-y-8">
        <Skeleton className="h-10 w-32" />
        <div className="grid md:grid-cols-[300px_1fr] gap-8">
          <Skeleton className="aspect-[2/3] w-full rounded-lg" />
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container py-16 text-center space-y-4">
        <p className="text-lg text-muted-foreground">Không tìm thấy phim</p>
        <Button onClick={() => navigate({ to: '/' })}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại tìm kiếm
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <MovieHeader movie={movie} />
      
      <div className="container py-8 space-y-12">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/' })}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại tìm kiếm
        </Button>

        <MovieInfo movie={movie} />

        <TrailerSection videos={videos || []} isLoading={isLoadingVideos} />

        <VietnameseStreamingSitesSection 
          streamingSites={streamingSites || []}
          isLoading={isLoadingSites}
          movieTitle={movie.title}
        />

        <div className="space-y-8">
          <div>
            <h2 className="font-display text-3xl font-bold mb-6">Đánh Giá Của Người Xem</h2>
            <ReviewForm
              onSubmit={handleSubmitReview}
              isSubmitting={addReviewMutation.isPending}
            />
          </div>

          <ReviewSection
            reviews={reviews || []}
            isLoading={isLoadingReviews}
          />
        </div>
      </div>
    </div>
  );
}
