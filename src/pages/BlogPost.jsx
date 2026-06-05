import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { HiArrowLeft, HiClock } from "react-icons/hi";

function readingTime(text) {
  return Math.max(1, Math.ceil((text || "").split(" ").length / 200)) + " min read";
}

export default function BlogPost() {
  const { id } = useParams();
  const [post, setPost]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/blogs/${id}`)
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(d => setPost(d.data || d))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="page-enter space-y-4 animate-pulse">
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
      <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-1/4" />
      <div className="space-y-2 mt-6">
        {[1,2,3,4,5].map(i => <div key={i} className="h-4 bg-gray-100 dark:bg-gray-800 rounded" />)}
      </div>
    </div>
  );

  if (error || !post) return (
    <div className="page-enter text-center py-16">
      <p className="text-gray-500 dark:text-gray-400 mb-4">Post not found.</p>
      <Link to="/blog" className="text-primary text-sm hover:underline">? Back to blog</Link>
    </div>
  );

  return (
    <div className="page-enter">
      <Helmet>
        <title>{post.title} — Hagenimana Abraham</title>
        <meta name="description" content={post.content?.slice(0, 150)} />
      </Helmet>

      <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors mb-6">
        <HiArrowLeft size={14} /> Back to blog
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{post.title}</h1>

      <div className="flex items-center gap-3 mb-8 text-xs text-gray-400 dark:text-gray-500">
        <span>{new Date(post.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}</span>
        <span>·</span>
        <span className="text-primary">{Array.isArray(post.tags) ? post.tags.join(", ") : post.tags}</span>
        <span>·</span>
        <span className="inline-flex items-center gap-1"><HiClock size={12} /> {readingTime(post.content)}</span>
      </div>

      <div className="prose prose-sm max-w-none text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
        {post.content}
      </div>
    </div>
  );
}
