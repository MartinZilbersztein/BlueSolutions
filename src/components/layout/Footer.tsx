import Link from "next/link";
import { site, navLinks, footer } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-container px-4 py-16 sm:px-6 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-8 lg:py-20">
        <div className="max-w-lg">
          <p className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {site.name}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">{footer.line}</p>
        </div>

        <div className="mt-12 flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between lg:mt-0 lg:min-w-[min(100%,28rem)]">
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2 sm:gap-3">
              {navLinks.map((link) => (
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
          <div className="flex flex-col gap-3">
            {footer.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="w-fit text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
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
