export default function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="mb-14">
      <span className="inline-flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest mb-4">
        <span className="w-6 h-px bg-accent" />
        {label}
      </span>
      <h2 className="font-display text-4xl md:text-5xl font-700 text-ink-900 dark:text-ink-50 leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-lg text-ink-500 dark:text-ink-400 max-w-xl">{subtitle}</p>
      )}
    </div>
  );
}
