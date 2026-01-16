import type { APIError } from '@/models/wordpress';

export function getRestUrl(namespace: string): string {
  if (typeof window !== 'undefined' && (window as any).themeConfig?.restUrl) {
    return `${(window as any).themeConfig.restUrl}${namespace}`;
  }
  // Fallback for development
  // TODO: remove
  return `http://localhost/wp-json/${namespace}`;
}

export class FetchWrapper {
  static async fetch<T>(namespace: string, endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${getRestUrl(namespace)}${endpoint}`;

    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      });

      if (!response.ok) {
        const error: APIError = await response.json();
        throw new Error(`API Error: ${error.message || response.statusText}`);
      }

      return (await response.json()) as T;
    } catch (error) {
      console.error(`API call failed for ${endpoint}:`, error);
      throw error;
    }
  }
}
