import { useEffect } from "react";
import { HiX } from "react-icons/hi";

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white dark:bg-ink-800 rounded-2xl shadow-2xl border border-ink-100 dark:border-ink-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-xl font-600 text-ink-900 dark:text-ink-50">{title}</h3>
          <button onClick={onClose} className="p-2 text-ink-400 hover:text-ink-700 dark:hover:text-ink-100 rounded-full hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors">
            <HiX size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
