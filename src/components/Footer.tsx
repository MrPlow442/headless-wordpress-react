import { Link } from 'react-router';
import { useFooterMenu } from '@hooks/useWordPressMenus';
import type { WordPressMenuItem } from '@models/wordpressExt';

function FooterMenuItem({ item }: { item: WordPressMenuItem }) {
  const isInternalLink =
    item.type === 'post_type' ||
    (item.type === 'taxonomy' && item.slug && !item.slug.startsWith('http'));

  const navigationPath =
    item.type === 'post_type' && item.object === 'page'
      ? `/${item.slug}`
      : item.type === 'post_type'
        ? `/post/${item.slug}`
        : item.type === 'taxonomy'
          ? `/category/${item.slug}`
          : item.url;

  return (
    <li>
      {isInternalLink ? (
        <Link
          to={navigationPath}
          className="text-gray-600 hover:text-blue-600 transition-colors block py-2"
          target={item.target === '_blank' ? '_blank' : undefined}
          rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {item.title}
        </Link>
      ) : (
        <a
          href={navigationPath}
          className="text-gray-600 hover:text-blue-600 transition-colors block py-2"
          target={item.target === '_blank' ? '_blank' : undefined}
          rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {item.title}
        </a>
      )}
    </li>
  );
}

function Footer() {
  const { data: menu, isLoading, error } = useFooterMenu();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              WordPress Headless
            </h3>
            <p className="text-sm text-gray-400">
              A modern headless WordPress theme built with React, TypeScript, and
              Tailwind CSS.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            {isLoading ? (
              <p className="text-sm text-gray-400">Loading menu...</p>
            ) : error ? (
              <p className="text-sm text-red-400">Error loading menu</p>
            ) : menu && menu.items && menu.items.length > 0 ? (
              <ul className="space-y-2">
                {menu.items.map((item) => (
                  <FooterMenuItem key={item.id} item={item} />
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-400">No menu items</p>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://wordpress.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                >
                  WordPress.org
                </a>
              </li>
              <li>
                <a
                  href="https://react.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                >
                  React Docs
                </a>
              </li>
              <li>
                <a
                  href="https://tailwindcss.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Tailwind CSS
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Your Blog. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                title="Privacy Policy"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                title="Terms of Service"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                title="Contact Us"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
