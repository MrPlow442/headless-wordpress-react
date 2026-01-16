import type {
  WordPressPost,
  WordPressPage,
  WordPressCategory,
  WordPressSiteInfo,
  PaginatedResponse,
} from '@models/wordpress';
import { getRestUrl, FetchWrapper } from '@/utils/restUtils';

class WordPressAPI {

  private readonly NAMESPACE = 'wp/v2/'

  async getPosts(
    page: number = 1,
    perPage: number = 10,
    search?: string
  ): Promise<PaginatedResponse<WordPressPost>> {
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
      _embed: 'true',
    });

    if (search) {
      params.append('search', search);
    }

    const endpoint = `posts?${params.toString()}`;

    try {
      const response = await fetch(`${getRestUrl(this.NAMESPACE)}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to fetch posts');

      const posts = (await response.json()) as WordPressPost[];
      const total = Number(response.headers.get('x-wp-total')) || 0;
      const totalPages = Number(response.headers.get('x-wp-totalpages')) || 0;

      return {
        data: posts,
        total,
        totalPages,
        perPage,
        currentPage: page,
      };
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  }

  async getPostById(id: number): Promise<WordPressPost> {
    return FetchWrapper.fetch<WordPressPost>(this.NAMESPACE, `posts/${id}?_embed=true`);
  }

  async getPostBySlug(slug: string): Promise<WordPressPost[]> {
    return FetchWrapper.fetch<WordPressPost[]>(this.NAMESPACE,
      `posts?slug=${encodeURIComponent(slug)}&_embed=true`
    );
  }

  async getPages(
    page: number = 1,
    perPage: number = 100
  ): Promise<PaginatedResponse<WordPressPage>> {
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
      _embed: 'true',
    });

    try {
      const response = await fetch(
        `${getRestUrl(this.NAMESPACE)}pages?${params.toString()}`,
        {
          headers: { 'Content-Type': 'application/json' },
        }
      );

      if (!response.ok) throw new Error('Failed to fetch pages');

      const pages = (await response.json()) as WordPressPage[];
      const total = Number(response.headers.get('x-wp-total')) || 0;
      const totalPages = Number(response.headers.get('x-wp-totalpages')) || 0;

      return {
        data: pages,
        total,
        totalPages,
        perPage,
        currentPage: page,
      };
    } catch (error) {
      console.error('Error fetching pages:', error);
      throw error;
    }
  }

  async getPageBySlug(slug: string): Promise<WordPressPage[]> {
    return FetchWrapper.fetch<WordPressPage[]>(this.NAMESPACE,
      `pages?slug=${encodeURIComponent(slug)}&_embed=true`
    );
  }

  async getCategories(): Promise<WordPressCategory[]> {
    return FetchWrapper.fetch<WordPressCategory[]>(this.NAMESPACE, 'categories?per_page=100');
  }

  async getSiteInfo(): Promise<Partial<WordPressSiteInfo>> {
    try {
      return await FetchWrapper.fetch<Partial<WordPressSiteInfo>>(this.NAMESPACE, 'settings');
    } catch (error) {
      console.warn('Settings endpoint not available (may require auth):', error);
      return {};
    }
  }
}

export const wpApi = new WordPressAPI();
