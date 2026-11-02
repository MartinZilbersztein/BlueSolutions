"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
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

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (description) {
      description.content = translations[lang].meta.description;
    }

    const openGraphTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    if (openGraphTitle) {
      openGraphTitle.content = translations[lang].meta.title;
    }

    const openGraphDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    if (openGraphDescription) {
      openGraphDescription.content = translations[lang].meta.description;
    }

    const openGraphLocale = document.querySelector<HTMLMetaElement>(
      'meta[property="og:locale"]',
    );
    if (openGraphLocale) {
      openGraphLocale.content = lang === "es" ? "es_AR" : "en_US";
    }

    const twitterTitle = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:title"]',
    );
    if (twitterTitle) {
      twitterTitle.content = translations[lang].meta.title;
    }

    const twitterDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]',
    );
    if (twitterDescription) {
      twitterDescription.content = translations[lang].meta.description;
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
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
