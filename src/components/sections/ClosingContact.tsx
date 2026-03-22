import { contact } from "@/content/site";
import { ContactForm } from "@/components/sections/ContactForm";

export function ClosingContact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border/40 bg-muted/10 py-24 sm:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0">
          <header className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-primary/90">
              {`Ch.${contact.chapter} / ${contact.chapterTitle}`}
            </p>
            <h2
              id="contact-heading"
              className="mt-5 font-display text-4xl font-semibold tracking-tight text-foreground sm:mt-6 sm:text-5xl"
            >
              {contact.title}
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
              {contact.subtitle}
            </p>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {contact.formNote}
            </p>
            <p className="mt-8 hidden text-sm font-semibold text-foreground lg:block">
              Ready? Use the form — primary action is{" "}
              <span className="text-primary">{contact.submitLabel}</span>.
            </p>
          </header>

          <div className="mt-12 lg:col-span-6 lg:col-start-7 lg:mt-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
