import { Link } from 'react-router';
import { usePrimaryMenu } from '@hooks/useWordPressMenus';
import type { WordPressMenuItem } from '@models/wordpressExt';

function MenuItem({ item }: { item: WordPressMenuItem }) {
  const isInternalLink =
    item.type === 'post_type' ||
    (item.type === 'taxonomy' && item.slug && !item.slug.startsWith('http'));

  // Determine the navigation path
  // TODO: use a switch-case and/or move to a function
  const navigationPath =
    item.type === 'post_type' && item.object === 'page'
      ? `/${item.slug}` // Pages: /page-slug
      : item.type === 'post_type'
        ? `/post/${item.slug}` // Posts: /post/post-slug
        : item.type === 'taxonomy'
          ? `/category/${item.slug}` // Categories: /category/slug
          : item.url; // Custom links: use URL as-is

  return (
    <li className="relative group">
      {isInternalLink ? (
        <Link
          to={navigationPath}
          className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors block"
          title={item.attr_title || item.title}
          target={item.target === '_blank' ? '_blank' : undefined}
          rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {item.title}
        </Link>
      ) : (
        <a
          href={navigationPath}
          className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors block"
          title={item.attr_title || item.title}
          target={item.target === '_blank' ? '_blank' : undefined}
          rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {item.title}
        </a>
      )}

      {item.children && item.children.length > 0 && (
        <ul className="absolute left-0 mt-0 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50">
          {item.children.map((child) => (
            <MenuItem key={child.id} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

function Header() {
  const { data: menu, isLoading, error } = usePrimaryMenu();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              WordPress Blog
            </Link>
          </div>

          <div className="hidden md:flex">
            {isLoading ? (
              <div className="text-sm text-gray-600">Loading menu...</div>
            ) : error ? (
              <div className="text-sm text-red-600">Error loading menu</div>
            ) : menu && menu.items && menu.items.length > 0 ? (
              <ul className="flex space-x-1">
                {menu.items.map((item) => (
                  <MenuItem key={item.id} item={item} />
                ))}
              </ul>
            ) : (
              <div className="text-sm text-gray-600">No menu items</div>
            )}
          </div>

          <div className="md:hidden">
            <button className="text-gray-700 hover:text-blue-600">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
