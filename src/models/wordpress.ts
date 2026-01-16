export interface WordPressPost {
  id: number;
  date: string;
  date_gmt: string;
  guid: {
    rendered: string;
  };
  modified: string;
  modified_gmt: string;
  slug: string;
  status: 'publish' | 'draft' | 'pending' | 'private';
  type: string;
  link: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
    protected: boolean;
  };
  excerpt: {
    rendered: string;
    protected: boolean;
  };
  author: number;
  featured_media: number;
  comment_status: 'open' | 'closed';
  ping_status: 'open' | 'closed';
  sticky: boolean;
  template: string;
  format: string;
  meta: Record<string, unknown>;
  categories: number[];
  tags: number[];
  _links: Record<string, unknown>;
  _embedded?: {
    'wp:featuredmedia'?: WordPressMedia[];
    'wp:term'?: WordPressTerm[][];
    author?: WordPressUser[];
  };
}

export interface WordPressPage extends Omit<WordPressPost, 'sticky' | 'format'> {
  parent: number;
  menu_order: number;
}

export interface WordPressCategory {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  parent: number;
  meta: Record<string, unknown>;
  _links: Record<string, unknown>;
}

export interface WordPressTag extends WordPressCategory {
}

export type WordPressTerm = WordPressCategory | WordPressTag;

export interface WordPressMedia {
  id: number;
  date: string;
  guid: {
    rendered: string;
  };
  modified: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: {
    rendered: string;
  };
  author: number;
  comment_status: string;
  ping_status: string;
  meta: Record<string, unknown>;
  media_details?: {
    width: number;
    height: number;
    file: string;
    filesize: number;
    image_meta: Record<string, unknown>;
    sizes?: Record<string, {
      file: string;
      width: number;
      height: number;
      mime_type: string;
      source_url: string;
    }>;
  };
  source_url: string;
  mime_type: string;
  _links: Record<string, unknown>;
}

export interface WordPressUser {
  id: number;
  username: string;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  url: string;
  description: string;
  link: string;
  locale: string;
  avatar_urls: Record<number, string>;
  meta: Record<string, unknown>;
  _links: Record<string, unknown>;
}

export interface WordPressSiteInfo {
  title: string;
  tagline: string;
  url: string;
  home: string;
  gmt_offset: string;
  timezone_string: string;
  date_format: string;
  time_format: string;
  start_of_week: number;
  language: string;
  use_smilies: boolean;
  default_category: number;
  default_post_format: string;
  posts_per_page: number;
  default_ping_status: string;
  default_comment_status: string;
  show_on_front: string;
  page_on_front: number;
  page_for_posts: number;
  site_icon: number;
  site_logo: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  perPage: number;
  currentPage: number;
}

export interface APIError {
  code: string;
  message: string;
  data?: {
    status: number;
    [key: string]: unknown;
  };
}
