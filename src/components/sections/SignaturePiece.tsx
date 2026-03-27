"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CheckCircle } from "lucide-react";

const content = {
  en: {
    title: "Why work with us",
    subtitle: "It’s not just what we do, but how we think and execute.",
    blocks: [
      {
        title: "Understand before building",
        description:
          "We don’t start designing or developing right away. First, we understand what’s actually happening and what needs to be solved.",
      },
      {
        title: "No fixed packages",
        description:
          "We don’t sell predefined services. Every solution is adapted to the specific needs of each case.",
      },
      {
        title: "Built to work",
        description:
          "Beyond visuals or technical details, what matters is that everything works in practice and holds over time.",
      },
    ],
  },
  es: {
    title: "Por qué trabajar con nosotros",
    subtitle:
      "No es solo lo que hacemos, sino cómo lo pensamos y lo llevamos a la práctica.",
    blocks: [
      {
        title: "Entender antes de construir",
        description:
          "No empezamos diseñando o desarrollando directamente. Primero entendemos qué está pasando y qué vale la pena resolver.",
      },
      {
        title: "Sin soluciones cerradas",
        description:
          "No trabajamos con servicios predefinidos. Cada solución se adapta a lo que realmente necesitás.",
      },
      {
        title: "Pensado para funcionar",
        description:
          "Más allá de lo visual o técnico, lo importante es que funcione en la práctica y se sostenga en el tiempo.",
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