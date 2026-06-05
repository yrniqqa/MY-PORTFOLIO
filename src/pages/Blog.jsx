import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { HiClock } from "react-icons/hi";

function readingTime(text) {
  return Math.max(1, Math.ceil((text || "").split(" ").length / 200)) + " min read";
}

export default function Blog() {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/blogs?published=true`)
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(d => setPosts(d.data || d))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter">
      <Helmet>
        <title>Blog � Hagenimana Abraham</title>
        <meta name="description" content="Thoughts on web development, coding, and technology." />
      </Helmet>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Blog</h1>

      {loading && (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {[1,2,3,4].map(i => (
            <div key={i} className="py-6 animate-pulse space-y-2">
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-1/4" />
              <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-3/4" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="py-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">Could not load posts. Please try again later.</p>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">No posts yet. Check back soon!</p>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {posts.map(post => (
            <div key={post._id}
              onClick={() => navigate(`/blog/${post._id}`)}
              className="py-6 group cursor-pointer">
              <h2 className="font-semibold text-gray-900 dark:text-white text-lg mb-1 group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {new Date(post.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                  &nbsp;|&nbsp;
                  <span className="text-primary">{Array.isArray(post.tags) ? post.tags.join(", ") : post.tags}</span>
                </span>
                <span className="text-xs text-gray-300 dark:text-gray-600">�</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 inline-flex items-center gap-1">
                  <HiClock size={11} /> {readingTime(post.content)}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">{post.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
