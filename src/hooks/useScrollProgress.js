import { useState, useEffect } from "react";

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const fn = () => {
      const el  = document.documentElement;
      const pos = el.scrollTop;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max ? (pos / max) * 100 : 0);
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return progress;
}
