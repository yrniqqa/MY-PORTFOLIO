import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiGithub, FiTwitter } from "react-icons/fi";
import { HiDownload } from "react-icons/hi";

const skills = [
  { category: "FRONTEND", items: ["React.js", "HTML", "CSS", "Tailwind CSS", "JavaScript"] },
  { category: "BACKEND",  items: ["Node.js", "Express.js", "REST APIs", "Java"] },
  { category: "DATABASE", items: ["MongoDB", "MySQL", "SQL"] },
  { category: "TOOLS",    items: ["Git", "GitHub", "VS Code", "Figma"] },
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/projects`)
      .then(r => r.json())
      .then(d => setProjects(Array.isArray(d) ? d.slice(0, 2) : []))
      .catch(() => {});

    fetch(`${import.meta.env.VITE_API_URL}/blogs?published=true`)
      .then(r => r.json())
      .then(d => setBlogs((d.data || d).slice(0, 2)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-12 page-enter">
      <Helmet>
        <title>Hagenimana Abraham — Full Stack Developer</title>
        <meta name="description" content="Full Stack Developer based in Kigali, Rwanda." />
      </Helmet>

      {/* Hero */}
      <section className="flex items-start justify-between gap-8">
        <div className="flex-1">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Available for work</p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white leading-snug mb-4">
            Hi, I am Hagenimana Abraham —{" "}
            <span className="text-primary">Full Stack Developer</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6 max-w-xl">
            I am a passionate IT student at Ngoma College, specializing in full-stack web development.
            I build clean, functional and impactful digital experiences using modern technologies.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <a href="/resume.pdf" download
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded hover:bg-red-700 transition-colors">
              <HiDownload size={16} /> Download Resume
            </a>
            <a href="https://github.com/yrniqqa" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 dark:bg-gray-700 text-white text-sm font-semibold rounded hover:bg-gray-700 transition-colors">
              <FiGithub size={16} /> GitHub
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-400 text-white text-sm font-semibold rounded hover:bg-sky-500 transition-colors">
              <FiTwitter size={16} /> Twitter
            </a>
          </div>
        </div>
        <div className="shrink-0 w-28 h-28 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-md">
          <img src="/profile.jpeg" alt="Hagenimana Abraham"
            className="w-full h-full object-cover"
            onError={e => { e.target.src = "https://i.pravatar.cc/112?img=3"; }} />
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map(({ category, items }) => (
            <div key={category}>
              <p className="text-primary text-xs font-bold tracking-widest uppercase mb-3">{category}</p>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      <section className="bg-blue-50 dark:bg-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-200">Recent posts</h2>
          <Link to="/blog" className="text-xs text-sky-500 hover:underline">View all</Link>
        </div>
        {loading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[1,2].map(i => (
              <div key={i} className="bg-white dark:bg-gray-700 rounded-lg p-4 animate-pulse space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4" />
                <div className="h-3 bg-gray-100 dark:bg-gray-600 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <p className="text-sm text-gray-400 dark:text-gray-500">No posts yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {blogs.map(post => (
              <div key={post._id}
                onClick={() => navigate(`/blog/${post._id}`)}
                className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md hover:border-primary border border-transparent transition-all cursor-pointer">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">{post.title}</h3>
                <p className="text-xs text-gray-400 dark:text-gray-400 mb-2">
                  {new Date(post.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                  {" | "}
                  <span className="text-gray-500 dark:text-gray-300">{Array.isArray(post.tags) ? post.tags.join(", ") : post.tags}</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">{post.content}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Featured Works */}
      <section>
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-5">Featured works</h2>
        {loading ? (
          <div className="space-y-5">
            {[1,2].map(i => (
              <div key={i} className="flex gap-4 items-start animate-pulse">
                <div className="w-16 h-16 rounded bg-gray-200 dark:bg-gray-700 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
                  <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <p className="text-sm text-gray-400 dark:text-gray-500">No projects yet.</p>
        ) : (
          <div className="space-y-5">
            {projects.map((work, i) => (
              <div key={work._id}
                className={`flex gap-4 items-start pb-5 group cursor-pointer ${i < projects.length - 1 ? "border-b border-gray-100 dark:border-gray-700" : ""}`}>
                <img src={work.image} alt={work.title}
                  className="w-16 h-16 rounded-lg object-cover shrink-0 group-hover:opacity-90 transition-opacity"
                  onError={e => { e.target.src = `https://picsum.photos/seed/${i}/64/64`; }} />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-primary transition-colors">{work.title}</h3>
                    {work.year && <span className="text-xs bg-gray-900 dark:bg-gray-600 text-white px-2 py-0.5 rounded-full">{work.year}</span>}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{work.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
