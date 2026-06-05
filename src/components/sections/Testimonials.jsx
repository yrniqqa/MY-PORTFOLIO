import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import { testimonials } from "../../data/testimonials";
import { FiStar } from "react-icons/fi";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-ink-50/50 dark:bg-ink-800/20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle label="Testimonials" title="What clients say." subtitle="Feedback from people I have had the pleasure of working with." />
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map(({ id, name, role, message }) => (
            <Card key={id} className="flex flex-col gap-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="font-body text-ink-600 dark:text-ink-300 leading-relaxed">"{message}"</p>
              <div className="pt-4 border-t border-ink-100 dark:border-ink-700/50">
                <p className="font-display font-600 text-ink-900 dark:text-ink-50 text-sm">{name}</p>
                <p className="font-mono text-xs text-ink-400 dark:text-ink-500 mt-0.5">{role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
