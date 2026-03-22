"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "es";

type LanguageContextValue = {
  lang: Language;
  setLang: React.Dispatch<React.SetStateAction<Language>>;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const translations = {
  en: {
    hero_title: "Your business, for real.",
    hero_subtitle: "We create solutions that actually work.",
    belief_title: "Most websites don’t fail on looks. They fail on clarity.",
    faq_title: "FAQ",
    cta_text: "Contact us",
  },
  es: {
    hero_title: "Tu negocio, en serio.",
    hero_subtitle: "Creamos soluciones que realmente funcionan.",
    belief_title: "Los sitios web no fracasan por la apariencia, fracasan por falta de claridad.",
    faq_title: "Preguntas frecuentes",
    cta_text: "Contactanos",
  },
} as const;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const browserLang = window.navigator.language ?? "";
      setLang(browserLang.toLowerCase().startsWith("es") ? "es" : "en");
    }
  }, []);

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
