export default function Button({ children, variant = "primary", size = "md", className = "", ...props }) {
  const base = "inline-flex items-center justify-center gap-2 font-body font-medium rounded-full transition-all duration-200 cursor-pointer";
  const variants = {
    primary: "bg-accent text-white hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/20",
    outline: "border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-200 hover:border-accent hover:text-accent",
    ghost:   "text-ink-500 dark:text-ink-400 hover:text-accent hover:bg-ink-100 dark:hover:bg-ink-800",
  };
  const sizes = { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}
