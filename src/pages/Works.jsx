import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

export default function Works() {
  const [works, setWorks]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/projects`)
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(d => setWorks(Array.isArray(d) ? d : []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter">
      <Helmet>
        <title>Works — Hagenimana Abraham</title>
        <meta name="description" content="Projects and work by Hagenimana Abraham." />
      </Helmet>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Work</h1>

      {loading && (
        <div className="space-y-8">
          {[1,2,3,4].map(i => (
            <div key={i} className="flex items-start gap-6 animate-pulse">
              <div className="w-28 h-20 rounded bg-gray-200 dark:bg-gray-700 shrink-0" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
                <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="py-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">Could not load projects. Please try again later.</p>
        </div>
      )}

      {!loading && !error && works.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">No projects yet.</p>
        </div>
      )}

      {!loading && !error && works.length > 0 && (
        <div className="space-y-8">
          {works.map((work, i) => (
            <div key={work._id} className="flex items-start gap-6 group cursor-pointer">
              <img
                src={work.image}
                alt={work.title}
                className="w-28 h-20 rounded object-cover shrink-0 group-hover:opacity-90 transition-opacity"
                onError={e => { e.target.src = `https://picsum.photos/seed/${i + 10}/112/80`; }}
              />
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                  {work.title}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{work.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
