import { useState } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";
import Badge from "../ui/Badge";
import Card from "../ui/Card";
import { projects } from "../../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", ...new Set(projects.flatMap(p => p.tags))];
  const filtered = filter === "All" ? projects : projects.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      <SectionTitle label="Work" title="Selected projects." subtitle="A few things I have built — from side projects to production apps." />
      <div className="flex flex-wrap gap-2 mb-10">
        {tags.map(tag => (
          <button key={tag} onClick={() => setFilter(tag)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200
              ${filter === tag ? "bg-accent text-white" : "bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-400 hover:text-accent"}`}>
            {tag}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(project => (
          <Card key={project.id} hover className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display text-lg font-600 text-ink-900 dark:text-ink-50">{project.title}</h3>
                {project.featured && (
                  <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-full shrink-0 ml-2">Featured</span>
                )}
              </div>
              <p className="font-body text-sm text-ink-500 dark:text-ink-400 leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
              </div>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-ink-100 dark:border-ink-700/50">
              <a href={project.github} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 dark:text-ink-400 hover:text-accent transition-colors">
                <FiGithub size={14} /> Code
              </a>
              <a href={project.live} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 dark:text-ink-400 hover:text-accent transition-colors">
                <FiExternalLink size={14} /> Live demo
              </a>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
