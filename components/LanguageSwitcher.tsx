"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const languages = [
  { code: "de", label: "DE" },
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
];

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    setIsOpen(false);
    router.push(segments.join("/"));
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Change language"
        aria-expanded={isOpen}
        className="theme-floating rounded-full border border-white/10 bg-[#111747] p-2 text-white shadow-xl transition hover:bg-[#171d58]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-4 w-4"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 flex min-w-20 flex-col gap-1 rounded-lg border border-white/10 bg-[#111747] p-1 shadow-xl">
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => switchLocale(lang.code)}
              className="rounded-md px-3 py-1.5 text-left text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
