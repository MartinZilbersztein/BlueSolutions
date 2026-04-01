"use client";

import React, { createContext, useContext, useState } from "react";
import { translations } from "@/content/site";

type Language = "en" | "es";

type LanguageContextValue = {
  lang: Language;
  setLang: React.Dispatch<React.SetStateAction<Language>>;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export { translations };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("es");

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div suppressHydrationWarning>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
