import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { wpExtApi } from '@services/wordpressExt';
import type { WordPressMenuResponse, WordPressAllMenusResponse } from '@models/wordpressExt';


export function useWordPressMenus(): UseQueryResult<WordPressAllMenusResponse> {
  return useQuery({
    queryKey: ['menus'],
    queryFn: () => wpExtApi.getAllMenus(),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 2,
    retry: 2,
    retryDelay: 1000,
  });
}


export function useWordPressMenu(
  location: string | null
): UseQueryResult<WordPressMenuResponse> {
  return useQuery({
    queryKey: ['menu', location],
    queryFn: () => wpExtApi.getMenuByLocation(location!),
    enabled: location !== null && location.length > 0,
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 2,
    retry: 2,
    retryDelay: 1000,
  });
}


export function usePrimaryMenu(): UseQueryResult<WordPressMenuResponse> {
  return useQuery({
    queryKey: ['menu', 'primary'],
    queryFn: () => wpExtApi.getPrimaryMenu(),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 2,
    retry: 2,
    retryDelay: 1000,
  });
}


export function useFooterMenu(): UseQueryResult<WordPressMenuResponse> {
  return useQuery({
    queryKey: ['menu', 'footer'],
    queryFn: () => wpExtApi.getFooterMenu(),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 2,
    retry: 2,
    retryDelay: 1000,
  });
}
