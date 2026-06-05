export default function Badge({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 ${className}`}>
      {children}
    </span>
  );
}
