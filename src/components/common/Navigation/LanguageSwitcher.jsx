"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const languages = [
    { code: "en", name: "En" },
    { code: "es", name: "Es" },
    { code: "pt", name: "PT" },
  ];

  const handleChange = (newLocale) => {
    router.replace(pathname, { locale: newLocale });
    setOpen(false);
  };

  const currentLanguage = languages.find((lang) => lang.code === locale);

  return (
    <div className="relative flex items-center">
      <div
        className="relative cursor-pointer flex items-center gap-1 transition-colors duration-300"
        onClick={() => setOpen(!open)}
      >
        <span className="inline-block border-b-[0.3px] border-current text-current font-cofo-sans-mono text-sm">
          {currentLanguage?.name}
        </span>
        <svg
          className="pointer-events-none h-4 w-4 text-current"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M15 8L10.0633 14L5 8L15 8Z" fill="currentColor" />
        </svg>
      </div>

      {open && (
        <div className="absolute top-full mt-2 right-0 bg-white text-black rounded shadow-lg z-50">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className={`px-4 py-2 cursor-pointer transition-colors duration-200 hover:bg-gray-100 ${
                lang.code === locale
                  ? "border-b-2 border-black font-semibold"
                  : ""
              }`}
              onClick={() => handleChange(lang.code)}
            >
              {lang.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
