"use client";

import { useLanguage, translations } from "@/context/LanguageContext";
import { belief } from "@/content/site";

export function StoryBelief() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section
      id="belief"
      className="scroll-mt-24 border-b border-border/30 bg-background py-24 sm:py-32"
      aria-labelledby="belief-heading"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <h2
              id="belief-heading"
              className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
            >
              {t.belief_title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {belief.subtext}
            </p>

            <ul className="mt-12 max-w-2xl space-y-0 border-t border-border/50">
              {belief.problems.map((item, i) => (
                <li
                  key={i}
                  className="border-b border-border/50 py-5 text-base leading-relaxed text-foreground sm:py-5 sm:text-[1.05rem]"
                >
                  <span className="mr-3 inline-block w-7 font-mono text-sm text-primary tabular-nums">
                    {i + 1}.
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside
            className="relative flex flex-col justify-between rounded-xl border border-border/50 bg-muted/20 p-8 lg:p-10"
            aria-hidden
          >
            <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-primary/[0.07] via-transparent to-transparent" />
            <blockquote className="relative border-l-2 border-primary/80 pl-6">
              <p className="font-display text-xl font-medium leading-snug tracking-tight text-foreground sm:text-2xl sm:leading-snug">
                {belief.headline}
              </p>
            </blockquote>
            <div className="relative mt-10 h-px w-14 rounded-full bg-primary/50" aria-hidden />
          </aside>
        </div>
      </div>
    </section>
  );
}
