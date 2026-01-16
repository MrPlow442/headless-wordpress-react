import { Link } from 'react-router';
import type { WordPressPost } from '@models/wordpress';

interface BlogListProps {
  posts: WordPressPost[];
}

function BlogList({ posts }: BlogListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => {
        // TODO: remove lorem picsum
        const featuredImage =
          post._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
          'https://picsum.photos/400/300';

        return (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="h-48 overflow-hidden bg-gray-200">
              <img
                src={featuredImage}
                alt={post.title.rendered}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                {post.title.rendered}
              </h2>

              <p className="text-sm text-gray-500 mb-4">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>

              <div className="text-gray-600 mb-4 line-clamp-3">
                <p
                  dangerouslySetInnerHTML={{
                    __html: post.excerpt.rendered,
                  }}
                />
              </div>

              <Link
                to={`/post/${post.slug}`}
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Read More
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default BlogList;
