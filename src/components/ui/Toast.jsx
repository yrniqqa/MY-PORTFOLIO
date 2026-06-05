import { useEffect } from "react";
import { HiCheckCircle, HiXCircle, HiX } from "react-icons/hi";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  const isSuccess = type === "success";
  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-xl border text-sm font-medium fade-in
      ${isSuccess
        ? "bg-white border-green-200 text-gray-700"
        : "bg-white border-red-200 text-gray-700"
      }`}>
      {isSuccess
        ? <HiCheckCircle className="text-green-500 shrink-0" size={20} />
        : <HiXCircle className="text-red-500 shrink-0" size={20} />
      }
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 text-gray-400 hover:text-gray-700">
        <HiX size={16} />
      </button>
    </div>
  );
}
