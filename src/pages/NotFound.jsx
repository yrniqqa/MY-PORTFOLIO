import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <h1 className="text-7xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl font-semibold text-gray-900 mb-2">Page not found</p>
      <p className="text-gray-500 mb-8">The page you are looking for does not exist.</p>
      <Link to="/" className="px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded hover:bg-red-700 transition-colors">
        Back to home
      </Link>
    </div>
  );
}
