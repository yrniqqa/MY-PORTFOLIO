import SectionTitle from "../ui/SectionTitle";
import { HiDownload } from "react-icons/hi";

export default function About() {
  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionTitle label="About" title="A little about me." />
          <div className="space-y-4 font-body text-ink-500 dark:text-ink-400 leading-relaxed mb-8">
            <p>I am a full-stack developer based in Kigali, Rwanda, passionate about building products that are fast, beautiful, and easy to use. I specialise in React on the frontend and Node.js on the backend.</p>
            <p>I care deeply about clean code, good architecture, and the small details that make a product feel polished. When I am not coding, I am exploring new technologies or contributing to open source.</p>
            <p>I am currently available for freelance projects and full-time opportunities. If you have something interesting, let us talk.</p>
          </div>
          <a href="/resume.pdf" download className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-full hover:bg-accent-dark transition-colors">
            <HiDownload size={16} /> Download resume
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Projects completed", value: "20+" },
            { label: "Years of experience", value: "3+" },
            { label: "Happy clients",       value: "15+" },
            { label: "Technologies used",   value: "12+" },
          ].map(({ label, value }) => (
            <div key={label} className="p-6 bg-white dark:bg-ink-800/60 border border-ink-100 dark:border-ink-700/50 rounded-2xl">
              <span className="font-display text-4xl font-700 text-gradient block mb-2">{value}</span>
              <span className="font-body text-sm text-ink-500 dark:text-ink-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
