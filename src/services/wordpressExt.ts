
import type {
  WordPressAllMenusResponse,
  WordPressMenuResponse
} from '@models/wordpressExt'
import { FetchWrapper } from '@/utils/restUtils';

class WordPressExtAPI {

  private readonly NAMESPACE = 'wp-ext/v1/'

  async getAllMenus(): Promise<WordPressAllMenusResponse> {
    return FetchWrapper.fetch<WordPressAllMenusResponse>(this.NAMESPACE, 'menus');
  }

  async getMenuByLocation(location: string): Promise<WordPressMenuResponse> {
    if (!location) {
      throw new Error('Menu location is required');
    }
    return FetchWrapper.fetch<WordPressMenuResponse>(this.NAMESPACE,
      `menus/${encodeURIComponent(location)}`
    );
  }

  async getPrimaryMenu(): Promise<WordPressMenuResponse> {
    return this.getMenuByLocation('primary');
  }

  async getFooterMenu(): Promise<WordPressMenuResponse> {
    return this.getMenuByLocation('footer');
  }
}

export const wpExtApi = new WordPressExtAPI();
