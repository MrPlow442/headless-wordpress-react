export interface WordPressMenuItem {
  id: number;
  title: string;
  label: string;
  url: string;
  slug: string;
  type: 'post_type' | 'taxonomy' | 'custom';
  object_id: number;
  object: string;
  parent_id: number;
  description: string;
  target: string;
  attr_title: string;
  xfn: string;
  classes: string[];
  children?: WordPressMenuItem[];
}

export interface WordPressMenu {
  location: string;
  id: number;
  name: string;
  slug: string;
  items: WordPressMenuItem[];
}

export interface WordPressAllMenusResponse {
  [location: string]: WordPressMenu;
}

export interface WordPressMenuResponse {
  location: string;
  id: number;
  name: string;
  items: WordPressMenuItem[];
}
