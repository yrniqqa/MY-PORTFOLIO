import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { HiArrowRight, HiDownload } from "react-icons/hi";

const socials = [
  { icon: FiGithub,   href: "https://github.com",  label: "GitHub" },
  { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FiTwitter,  href: "https://twitter.com",  label: "Twitter" },
];

const stats = [
  { num: "20+",  label: "Projects shipped" },
  { num: "3+",   label: "Years experience" },
  { num: "100%", label: "Client satisfaction" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink-200 dark:border-ink-700 text-xs font-mono text-ink-500 dark:text-ink-400">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Available for work
            </span>
          </div>
          <h1 className="font-display text-6xl md:text-8xl font-800 leading-[0.95] tracking-tight text-ink-900 dark:text-ink-50 mb-6">
            Building<br />
            <span className="text-gradient">digital</span><br />
            experiences.
          </h1>
          <p className="font-body text-lg md:text-xl text-ink-500 dark:text-ink-400 leading-relaxed mb-10 max-w-xl">
            I am a full-stack developer crafting fast, accessible, and beautifully
            designed web applications. Specialising in React and Node.js.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-full hover:bg-accent-dark transition-all duration-200 hover:shadow-lg hover:shadow-accent/20">
              View my work <HiArrowRight size={16} />
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 px-6 py-3 border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-200 font-medium rounded-full hover:border-accent hover:text-accent transition-all duration-200">
              <HiDownload size={16} /> Download CV
            </a>
          </div>
          <div className="flex items-center gap-5">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="text-ink-400 dark:text-ink-500 hover:text-accent dark:hover:text-accent transition-colors duration-200">
                <Icon size={20} />
              </a>
            ))}
            <span className="w-px h-5 bg-ink-200 dark:bg-ink-700" />
            <span className="font-mono text-xs text-ink-400 dark:text-ink-600">Based in Kigali, Rwanda</span>
          </div>
        </div>
        <div className="hidden lg:flex flex-col gap-4 absolute right-0 top-1/2 -translate-y-1/2">
          {stats.map(({ num, label }) => (
            <div key={label} className="flex flex-col items-end p-5 bg-white dark:bg-ink-800/60 border border-ink-100 dark:border-ink-700/50 rounded-2xl shadow-sm">
              <span className="font-display text-3xl font-700 text-gradient leading-none">{num}</span>
              <span className="font-body text-xs text-ink-500 dark:text-ink-400 mt-1">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-ink-400 dark:text-ink-600 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-ink-400 to-transparent" />
      </div>
    </section>
  );
}
