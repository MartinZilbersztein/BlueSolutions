import { signaturePiece } from "@/content/site";

export function SignaturePiece() {
  return (
    <section
      id="piece"
      className="scroll-mt-24 bg-muted/15 py-24 sm:py-32"
      aria-labelledby="piece-heading"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-primary/90">
              Ch.{signaturePiece.chapter} / One piece
            </p>
            <p className="mt-4 text-sm font-medium text-muted-foreground">
              {signaturePiece.kicker}
            </p>
            <h2
              id="piece-heading"
              className="mt-2 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
            >
              {signaturePiece.title}
            </h2>
            <p className="mt-3 text-sm uppercase tracking-widest text-primary/90">
              {signaturePiece.role}
            </p>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
          <div className="relative lg:col-span-8 lg:col-start-1">
            <div className="overflow-hidden rounded-sm border border-border/50 bg-card/40">
              <div className="aspect-[16/10] bg-[linear-gradient(118deg,hsl(var(--background))_0%,hsl(var(--muted))_40%,hsl(var(--primary)/0.12)_88%)]" />
            </div>
            <p className="mt-3 max-w-md font-mono text-[10px] leading-relaxed text-muted-foreground">
              {signaturePiece.footnote}
            </p>
          </div>

          <div className="mt-10 max-w-xl space-y-6 lg:col-span-4 lg:col-start-9 lg:mt-24 lg:max-w-none">
            <p className="text-lg font-medium leading-relaxed text-foreground">
              {signaturePiece.lede}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              {signaturePiece.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}