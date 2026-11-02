"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/content/site";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const t = translations[lang];
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const selectLang = (newLang: "en" | "es") => {
    setLang(newLang);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggleDropdown}
        className="rounded-lg border border-border/50 bg-card px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary"
        aria-label={t.languageLabel}
      >
        {lang.toUpperCase()} ▾
      </button>
      {isOpen && (
        <div className="absolute top-full mt-1 w-full rounded-xl border border-border/50 bg-black shadow-lg">
          <button
            onClick={() => selectLang("es")}
            className="block w-full rounded-b-lg px-3 py-2 text-left text-xs font-semibold text-white hover:bg-gray-800 focus:bg-gray-800"
          >
            ES
          </button>
          <button
            onClick={() => selectLang("en")}
            className="block w-full rounded-t-lg px-3 py-2 text-left text-xs font-semibold text-white hover:bg-gray-800 focus:bg-gray-800"
          >
            EN
          </button>
        </div>
      )}
    </div>
  );
}
