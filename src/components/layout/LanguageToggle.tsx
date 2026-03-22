"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const next = lang === "en" ? "es" : "en";

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      className="rounded-lg border border-border/50 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-white/5"
      aria-label="Toggle language"
    >
      {lang.toUpperCase()} ➜ {next.toUpperCase()}
    </button>
  );
}
