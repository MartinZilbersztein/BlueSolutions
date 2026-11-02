"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CheckCircle } from "lucide-react";

const content = {
  en: {
    title: "How we work",
    subtitle:
      "Every project follows three steps: understand what you need, define the scope, and put the solution into practice.",
    blocks: [
      {
        title: "We understand what you need",
        description:
          "We hear your idea, look at the problem, and learn what you want to achieve.",
      },
      {
        title: "We define the solution",
        description:
          "We consider the options and agree on the scope and features that make sense for your project.",
      },
      {
        title: "We put it into practice",
        description:
          "We build the solution and coordinate its launch.",
      },
    ],
  },
  es: {
    title: "Cómo trabajamos",
    subtitle:
      "Cuando nos acercás un proyecto, recorremos tres etapas: entendemos qué necesitás, definimos el alcance y lo llevamos a la práctica.",
    blocks: [
      {
        title: "Entendemos qué necesitás",
        description:
          "Escuchamos tu idea, analizamos el problema y conversamos sobre lo que querés conseguir.",
      },
      {
        title: "Definimos la solución",
        description:
          "Evaluamos alternativas y acordamos el alcance y las funciones que tienen sentido para tu proyecto.",
      },
      {
        title: "La llevamos a la práctica",
        description:
          "Construimos la solución y coordinamos su puesta en funcionamiento.",
      },
    ],
  },
};

export function SignaturePiece() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section
      id="piece"
      className="scroll-mt-24 bg-muted/15 py-20 sm:py-24"
      aria-labelledby="piece-heading"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl lg:mb-14">
          <h2
            id="piece-heading"
            className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
          >
            {t.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
          {t.blocks.map((block) => (
            <article
              key={block.title}
              className="rounded-xl border border-border/40 bg-card/50 p-6 shadow-sm"
            >
              <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                <CheckCircle className="h-4 w-4" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{block.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{block.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}