import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { AdminPage } from './pages/AdminPage';
import { useEffect } from 'react';
import { useAddStreamingSite } from './hooks/useQueries';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const movieRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/movie/$movieId',
  component: MovieDetailPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPage,
});

const routeTree = rootRoute.addChildren([indexRoute, movieRoute, adminRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function StreamingSitesInitializer() {
  const addStreamingSite = useAddStreamingSite();

  useEffect(() => {
    const initializeSites = async () => {
      const sites = [
        { name: 'PhimMoi', logoUrl: '/assets/generated/phimmoi-logo-transparent.dim_120x40.png', baseUrl: 'https://phimmoi.net', quality: '1080p' },
        { name: 'TVPhim', logoUrl: '/assets/generated/tvphim-logo-transparent.dim_120x40.png', baseUrl: 'https://tvphim.net', quality: '1080p' },
        { name: 'MotChill', logoUrl: '/assets/generated/motchill-logo-transparent.dim_120x40.png', baseUrl: 'https://motchill.net', quality: '720p' },
        { name: 'RoPhim', logoUrl: '/assets/generated/rophim-logo-transparent.dim_120x40.png', baseUrl: 'https://rophim.net', quality: '1080p' },
        { name: 'HHTM', logoUrl: '/assets/generated/hhtm-logo-transparent.dim_120x40.png', baseUrl: 'https://hhtm.net', quality: '720p' },
        { name: 'HoatHinh3D', logoUrl: '/assets/generated/hoathinh3d-logo-transparent.dim_120x40.png', baseUrl: 'https://hoathinh3d.com', quality: '1080p' },
      ];

      for (const site of sites) {
        try {
          await addStreamingSite.mutateAsync(site);
        } catch (error) {
          // Site might already exist, ignore error
        }
      }
    };

    initializeSites();
  }, []);

  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <StreamingSitesInitializer />
        <RouterProvider router={router} />
        <Toaster />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
