"use client";

import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { hero } from "@/content/site";
import { useLanguage, translations } from "@/context/LanguageContext";

export function ImmersiveHero() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section
      className="relative min-h-[100dvh] overflow-hidden border-b border-border/40"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute -right-1/4 top-0 h-[min(90vh,52rem)] w-[min(90vw,52rem)] rounded-full bg-primary/[0.1] blur-3xl animate-drift motion-reduce:animate-none"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-primary/[0.06] blur-2xl motion-reduce:hidden"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-container flex-col gap-12 px-4 pb-20 pt-16 sm:gap-14 sm:px-6 sm:pb-24 sm:pt-20 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="flex flex-1 flex-col justify-between gap-14 lg:max-w-[58%] lg:gap-16 lg:pr-10">
          <div>
            <p className="motion-safe:animate-fade-in motion-safe:opacity-0 motion-reduce:opacity-100 font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-primary/90"
              style={{ animationFillMode: "forwards" }}
            >
              <span aria-hidden>—</span> Ch.{hero.chapter} / {hero.chapterTitle}
            </p>
            <h1
              id="hero-title"
              className="mt-7 font-display text-[clamp(2.85rem,8vw,5.35rem)] font-semibold leading-[0.9] tracking-[-0.02em] text-foreground text-glow sm:mt-8"
            >
              <span
                className="block motion-safe:animate-fade-up motion-safe:opacity-0 motion-reduce:opacity-100"
                style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
              >
                {t.hero_title}
              </span>
            </h1>
            <p
              className="mt-9 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground motion-safe:animate-fade-up motion-safe:opacity-0 motion-reduce:opacity-100 sm:mt-10 sm:text-lg sm:leading-relaxed"
              style={{ animationDelay: "450ms", animationFillMode: "forwards" }}
            >
              {t.hero_subtitle}
            </p>
          </div>

          <div
            className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7 motion-safe:animate-fade-up motion-safe:opacity-0 motion-reduce:opacity-100"
            style={{ animationDelay: "520ms", animationFillMode: "forwards" }}
          >
            <Link
              href="#belief"
              className="group inline-flex w-fit items-center gap-3 border-b-2 border-primary pb-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
            >
              {t.cta_text}
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden
                suppressHydrationWarning
              />
            </Link>
            <span className="hidden h-5 w-px bg-border sm:block" aria-hidden />
            <Link
              href={hero.secondaryHref}
              className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {hero.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-md lg:max-w-lg lg:translate-x-4 lg:translate-y-4">
            <div className="absolute -left-5 -top-5 hidden h-24 w-24 border border-primary/35 lg:block" aria-hidden />
            <div
              className="absolute -bottom-6 -right-3 hidden h-28 w-[108%] max-w-none rotate-[-3deg] border border-border/70 bg-gradient-to-br from-card via-muted/35 to-background shadow-2xl shadow-black/35 lg:block"
              aria-hidden
            />
            <figure
              className="relative z-10 overflow-hidden rounded-sm border border-border/50 bg-muted/25 motion-safe:animate-hero-in motion-safe:opacity-0 motion-reduce:opacity-100"
              style={{ animationDelay: "240ms", animationFillMode: "forwards" }}
            >
              <div className="motion-safe:animate-hero-float motion-reduce:animate-none">
                <div className="aspect-[4/5] bg-[linear-gradient(145deg,hsl(var(--muted))_0%,hsl(var(--card))_45%,hsl(var(--primary)/0.14)_100%)]" />
                <figcaption className="border-t border-border/50 bg-background/85 px-4 py-3 text-xs leading-relaxed text-muted-foreground backdrop-blur-sm">
                  Visual placeholder — replace with photography, film still, or brand
                  artifact that carries your world.
                </figcaption>
              </div>
            </figure>
            <p
              className="absolute -right-1 bottom-1/3 hidden origin-bottom-right translate-x-full rotate-90 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground/75 lg:block"
              aria-hidden
            >
              Scroll
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}