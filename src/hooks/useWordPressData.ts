import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { wpApi } from '@services/wordpress';
import type { WordPressPost, WordPressPage, PaginatedResponse } from '@models/wordpress';


export function useWordPressPosts(
  page: number = 1,
  perPage: number = 10,
  search?: string
): UseQueryResult<PaginatedResponse<WordPressPost>> {
  return useQuery({
    queryKey: ['posts', page, perPage, search],
    queryFn: () => wpApi.getPosts(page, perPage, search),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    retry: 2,
    retryDelay: 1000,
  });
}

export function useWordPressPostById(
  id: number | null
): UseQueryResult<WordPressPost> {
  return useQuery({
    queryKey: ['post', id],
    queryFn: () => wpApi.getPostById(id!),
    enabled: id !== null,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

export function useWordPressPostBySlug(
  slug: string | null
): UseQueryResult<WordPressPost[]> {
  return useQuery({
    queryKey: ['post-slug', slug],
    queryFn: () => wpApi.getPostBySlug(slug!),
    enabled: slug !== null && slug.length > 0,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

export function useWordPressPages(
  page: number = 1,
  perPage: number = 100
): UseQueryResult<PaginatedResponse<WordPressPage>> {
  return useQuery({
    queryKey: ['pages', page, perPage],
    queryFn: () => wpApi.getPages(page, perPage),
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
  });
}

export function useWordPressPageBySlug(
  slug: string | null
): UseQueryResult<WordPressPage[]> {
  return useQuery({
    queryKey: ['page-slug', slug],
    queryFn: () => wpApi.getPageBySlug(slug!),
    enabled: slug !== null && slug.length > 0,
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
  });
}
