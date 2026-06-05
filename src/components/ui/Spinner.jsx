export default function Spinner({ size = "md" }) {
  const sizes = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };
  return (
    <div className={`${sizes[size]} border-2 border-gray-200 dark:border-gray-600 border-t-primary rounded-full animate-spin`} />
  );
}
