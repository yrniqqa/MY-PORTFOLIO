export default function Card({ children, className = "", hover = false }) {
  return (
    <div className={`bg-white dark:bg-ink-800/60 border border-ink-100 dark:border-ink-700/50 rounded-2xl p-6 ${hover ? "hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300" : ""} ${className}`}>
      {children}
    </div>
  );
}
