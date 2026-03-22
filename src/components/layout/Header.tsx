"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site, navLinks, logo } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { useLanguage, translations } from "@/context/LanguageContext";
import { LanguageToggle } from "@/components/layout/LanguageToggle";

export function Header() {
  const [open, setOpen] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-[hsl(222_47%_4%)]">
      <Container as="div" className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 transition-opacity hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <img
            src={logo.src}
            alt={logo.alt}
            width={140}
            height={40}
            className="h-8 w-auto max-h-9 object-contain object-left sm:h-9"
            decoding="async"
          />
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {site.name}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ButtonLink href="#contact" variant="primary" className="!py-2 !text-sm">
            {t.cta_text}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-foreground transition-colors hover:bg-white/5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <X className="h-6 w-6" suppressHydrationWarning />
          ) : (
            <Menu className="h-6 w-6" suppressHydrationWarning />
          )}
        </button>
      </Container>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-border/50 bg-[hsl(222_47%_4%)] md:hidden"
        >
          <Container as="div" className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink
              href="#contact"
              variant="primary"
              className="mt-2 w-full justify-center"
              onClick={() => setOpen(false)}
            >
              {t.cta_text}
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
