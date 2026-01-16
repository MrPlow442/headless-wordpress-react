import { useParams, Link } from 'react-router';
import { useWordPressPostBySlug } from '@hooks/useWordPressData';

function SinglePost() {
  const { slug } = useParams<{ slug: string }>();
  const { data: posts, isLoading, error } = useWordPressPostBySlug(slug || null);

  const post = posts?.[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">
              Post Not Found
            </h2>
            <p className="text-red-700 mb-4">
              {error instanceof Error ? error.message : 'The requested post could not be found.'}
            </p>
            <Link
              to="/"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Back to Posts
            </Link>
          </div>
        </div>
      </div>
    );
  }


  const featuredImage =
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const author = post._embedded?.['author']?.[0];
  const categories = post._embedded?.['wp:term']?.[0] || [];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link
          to="/"
          className="inline-block mb-8 px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
        >
          ← Back to Posts
        </Link>

        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {featuredImage && (
            <div className="h-96 overflow-hidden bg-gray-200">
              <img
                src={featuredImage}
                alt={post.title.rendered}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {post.title.rendered}
            </h1>

            <div className="border-t border-b border-gray-200 py-4 mb-8 text-sm text-gray-600">
              <div className="flex flex-wrap gap-6">
                {author && (
                  <div>
                    <span className="font-semibold">By:</span> {author.name}
                  </div>
                )}

                <div>
                  <span className="font-semibold">Published:</span>{' '}
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>

                {post.modified !== post.date && (
                  <div>
                    <span className="font-semibold">Updated:</span>{' '}
                    {new Date(post.modified).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                )}
              </div>
            </div>

            {categories.length > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category: any) => (
                    <span
                      key={category.id}
                      className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {category.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="prose prose-lg max-w-none mb-8">
              <div
                dangerouslySetInnerHTML={{
                  __html: post.content.rendered,
                }}
                className="text-gray-700 leading-relaxed"
              />
            </div>

            <div className="text-sm text-gray-500 pt-4 border-t border-gray-200">
              <p>Status: <span className="capitalize font-semibold">{post.status}</span></p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default SinglePost;
