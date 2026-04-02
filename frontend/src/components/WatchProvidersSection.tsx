import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Tv } from 'lucide-react';
import type { WatchProviders } from '../types/movie';

interface WatchProvidersSectionProps {
  providers: WatchProviders | null;
  isLoading: boolean;
  movieTitle: string;
}

export function WatchProvidersSection({ providers, isLoading, movieTitle }: WatchProvidersSectionProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tv className="w-5 h-5" />
            Where to Watch
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Skeleton className="w-16 h-16 rounded-lg" />
            <Skeleton className="w-16 h-16 rounded-lg" />
            <Skeleton className="w-16 h-16 rounded-lg" />
          </div>
        </CardContent>
      </Card>
    );
  }

  const hasProviders = providers && (
    providers.flatrate?.length ||
    providers.rent?.length ||
    providers.buy?.length
  );

  if (!hasProviders) {
    return null;
  }

  return (
    <Card className="border-accent/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Tv className="w-5 h-5 text-accent" />
          Where to Watch
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Stream or purchase this movie on the following platforms
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {providers.flatrate && providers.flatrate.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="default" className="bg-accent text-accent-foreground">
                Stream
              </Badge>
              <span className="text-sm text-muted-foreground">Available with subscription</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {providers.flatrate.map((provider) => (
                <a
                  key={provider.provider_id}
                  href={providers.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  title={`Watch on ${provider.provider_name}`}
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shadow-md transition-transform group-hover:scale-110 group-hover:shadow-lg">
                    <img
                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <ExternalLink className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-xs text-center mt-1 text-muted-foreground group-hover:text-foreground transition-colors">
                    {provider.provider_name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

        {providers.rent && providers.rent.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Rent</Badge>
              <span className="text-sm text-muted-foreground">Rent for a limited time</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {providers.rent.map((provider) => (
                <a
                  key={provider.provider_id}
                  href={providers.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  title={`Rent on ${provider.provider_name}`}
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shadow-md transition-transform group-hover:scale-110 group-hover:shadow-lg">
                    <img
                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <ExternalLink className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-xs text-center mt-1 text-muted-foreground group-hover:text-foreground transition-colors">
                    {provider.provider_name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

        {providers.buy && providers.buy.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline">Buy</Badge>
              <span className="text-sm text-muted-foreground">Purchase to own</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {providers.buy.map((provider) => (
                <a
                  key={provider.provider_id}
                  href={providers.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  title={`Buy on ${provider.provider_name}`}
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shadow-md transition-transform group-hover:scale-110 group-hover:shadow-lg">
                    <img
                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <ExternalLink className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-xs text-center mt-1 text-muted-foreground group-hover:text-foreground transition-colors">
                    {provider.provider_name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground pt-2 border-t">
          Streaming availability may vary by region. Click on a provider to check current options.
        </p>
      </CardContent>
    </Card>
  );
}
