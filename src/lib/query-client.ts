import { QueryClient } from '@tanstack/react-query';
import { getHomeContentSnapshot } from '@/lib/content';

export function createQueryClient(snapshot?: string) {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        refetchOnWindowFocus: false,
      },
    },
  });

  const homeContent = getHomeContentSnapshot(snapshot);
  if (homeContent) client.setQueryData(['home-content'], homeContent, { updatedAt: 1 });
  return client;
}
