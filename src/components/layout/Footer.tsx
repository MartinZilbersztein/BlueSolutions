"use client";

import Link from "next/link";
import { Instagram, Youtube, MessageCircle, Linkedin, Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { useLanguage, translations } from "@/context/LanguageContext";

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLanguage();
  const t = translations[lang];
  const footer = t.footer;

  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {site.name}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{footer.motto}</p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={footer.social[0].href}
                aria-label={footer.social[0].label}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={footer.social[1].href}
                aria-label={footer.social[1].label}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href={footer.social[2].href}
                aria-label={footer.social[2].label}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <span className="text-muted-foreground transition-colors hover:text-primary text-sm font-bold">TT</span>
              </a>
              <a
                href={footer.social[3].href}
                aria-label={footer.social[3].label}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={footer.social[4].href}
                aria-label={footer.social[4].label}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {footer.contact.title}
                </h3>
                <div className="mt-4 space-y-3">
                  <a
                    href={`mailto:${footer.contact.email}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail className="h-4 w-4" />
                    {footer.contact.email}
                  </a>
                  <a
                    href={`tel:${footer.contact.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Phone className="h-4 w-4" />
                    {footer.contact.phone}
                  </a>
                  <a
                    href={`https://www.instagram.com/${footer.contact.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Instagram className="h-4 w-4" />
                    {footer.contact.instagram}
                  </a>
                </div>
              </div>
              <nav aria-label={footer.footerNavLabel}>
                <ul className="flex flex-col gap-2">
                  {t.navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="mx-auto flex max-w-container flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>{footer.legal.replace("{year}", String(year))}</p>
          <p className="sm:text-right">{site.name}</p>
        </div>
      </div>
    </footer>
  );
}
