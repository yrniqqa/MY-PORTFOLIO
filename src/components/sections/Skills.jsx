import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import { skills } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-ink-50/50 dark:bg-ink-800/20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle label="Skills" title="What I work with." subtitle="Technologies and tools I use to bring ideas to life." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map(({ category, items }) => (
            <Card key={category} className="flex flex-col gap-4">
              <span className="font-mono text-xs text-accent uppercase tracking-widest">{category}</span>
              <ul className="flex flex-col gap-3">
                {items.map(item => (
                  <li key={item} className="flex items-center gap-3 font-body text-sm text-ink-700 dark:text-ink-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
