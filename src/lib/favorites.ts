import { authFetch } from '@/lib/auth';

export async function fetchFavorites(): Promise<string[]> {
  return (await authFetch<{ favorites: string[] }>('/favorites')).favorites;
}

export async function toggleFavorite(slug: string): Promise<boolean> {
  return (await authFetch<{ isFavorite: boolean }>(`/favorites/${encodeURIComponent(slug)}`, { method: 'PUT' })).isFavorite;
}
