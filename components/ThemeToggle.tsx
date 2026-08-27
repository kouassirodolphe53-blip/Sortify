"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("sortify-theme");
    const nextIsDark = savedTheme ? savedTheme === "dark" : true;
    document.documentElement.classList.toggle("theme-dark", nextIsDark);
    document.documentElement.classList.toggle("theme-light", !nextIsDark);
    const syncState = window.setTimeout(() => setIsDark(nextIsDark), 0);
    return () => window.clearTimeout(syncState);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle("theme-dark", nextIsDark);
    document.documentElement.classList.toggle("theme-light", !nextIsDark);
    window.localStorage.setItem("sortify-theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Mode clair" : "Mode sombre"}
      className="theme-floating fixed right-14 top-4 z-50 rounded-full border border-white/10 bg-[#111747] p-2 text-white shadow-xl transition hover:bg-[#171d58]"
    >
      {isDark ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
          <path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z" />
        </svg>
      )}
    </button>
  );
}
