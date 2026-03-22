"use client";

import { ChevronDown } from "lucide-react";
import { faqs } from "@/content/site";
import { useLanguage, translations } from "@/context/LanguageContext";

export function FaqSection() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-border/30 bg-background py-24 sm:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {t.faq_title}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            {lang === "es" ? "Respuestas breves a las preguntas más habituales." : "Short answers to what clients usually ask first."}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-1">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group border-b border-border/50"
            >
              <summary className="relative cursor-pointer list-none py-4 pr-10 text-center text-base font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden
                  suppressHydrationWarning
                />
              </summary>
              <p className="pb-4 text-center text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}