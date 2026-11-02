"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage, translations } from "@/context/LanguageContext";

export function PathFinder() {
  const [active, setActive] = useState<string | null>(null);
  const { lang } = useLanguage();
  const t = translations[lang];
  const pathSection = t.pathSection;
  const paths = t.pathSection.paths;
  const selected = paths.find((p) => p.id === active);

  return (
    <section
      id="path"
      className="scroll-mt-24 bg-muted/20 py-20 sm:py-24"
      aria-labelledby="path-heading"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-xl">
            <h2
              id="path-heading"
              className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:mt-6 sm:text-4xl"
            >
              {pathSection.heading}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              {pathSection.sub}
            </p>
          </div>
          <p className="max-w-xs text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground lg:pb-1 lg:text-right">
            {pathSection.hint}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div
            className="relative z-10 flex min-w-0 flex-col gap-3 lg:col-span-5"
            role="group"
            aria-label={pathSection.groupLabel}
          >
            {paths.map((p) => {
              const isOn = active === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => setActive(p.id)}
                  className={`w-full cursor-pointer touch-manipulation rounded-xl border-l-4 px-4 py-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-5 sm:py-5 ${
                    isOn
                      ? "border-primary bg-card shadow-lg shadow-black/25 ring-1 ring-primary/30"
                      : "border-transparent hover:bg-card/50"
                  }`}
                >
                  <span className="block font-display text-lg font-semibold tracking-tight text-foreground">
                    {p.label}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {p.short}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[13rem] min-w-0 lg:col-span-7">
            <div
              className="pointer-events-none absolute inset-0 hidden rounded-2xl border border-dashed border-border/45 bg-background/35 lg:block"
              aria-hidden
            />
            <div className="relative flex min-h-[13rem] flex-col justify-center rounded-2xl border border-border/60 bg-card/45 p-8 sm:p-10 lg:border-0 lg:bg-transparent lg:p-11">
              {selected ? (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                    {pathSection.selectedIntro}
                  </p>
                  <p className="mt-5 text-lg leading-relaxed text-foreground/95">
                    {selected.response}
                  </p>
                  <Link
                    href="#contact"
                    className="mt-9 inline-flex w-fit text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {pathSection.selectedAction}
                  </Link>
                </>
              ) : (
                <p className="max-w-md text-muted-foreground lg:text-lg lg:leading-relaxed">
                  {pathSection.defaultPrompt}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}