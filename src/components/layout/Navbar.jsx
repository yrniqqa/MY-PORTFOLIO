import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX, HiMoon, HiSun } from "react-icons/hi";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useTheme } from "../../context/ThemeContext";

const links = [
  { label: "Home",    to: "/" },
  { label: "Blog",    to: "/blog" },
  { label: "Works",   to: "/works" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const progress       = useScrollProgress();
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium pb-1 transition-colors ${
      isActive
        ? "text-gray-900 dark:text-white border-b-2 border-gray-900 dark:border-white"
        : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
    }`;

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="h-0.5 bg-gray-100 dark:bg-gray-700">
        <div className="h-full bg-primary transition-all duration-100" style={{ width: `${progress}%` }} />
      </div>
      <nav className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="md:hidden text-sm font-bold text-gray-900 dark:text-white">Abraham</span>

        <ul className="hidden md:flex items-center gap-8 mx-auto">
          {links.map(({ label, to }) => (
            <li key={label}>
              <NavLink to={to} end={to === "/"} className={linkClass}>{label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={toggle}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode">
            {dark ? <HiSun size={18} /> : <HiMoon size={18} />}
          </button>
          <button onClick={() => setOpen(o => !o)}
            className="md:hidden p-2 text-gray-600 dark:text-gray-300"
            aria-label="Toggle menu">
            {open ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 px-6 pb-4 fade-in">
          {links.map(({ label, to }) => (
            <NavLink key={label} to={to} end={to === "/"} onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-3 text-sm font-medium border-b border-gray-50 dark:border-gray-700 last:border-0 transition-colors ${
                  isActive
                    ? "text-gray-900 dark:text-white font-semibold"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`
              }>
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
