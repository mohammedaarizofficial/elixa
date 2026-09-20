import Link from "next/link";
import { mainNavLinks } from "@/data/navigation";

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 md:gap-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-10">
          <Link
            href="/"
            className="shrink-0 font-serif text-2xl tracking-tight text-foreground uppercase md:text-3xl"
          >
            Elixa
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-3 md:justify-center"
          >
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-widest text-muted uppercase transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-widest text-muted uppercase transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="text-[11px] font-medium tracking-widest text-muted uppercase">
          © 2026 Elixa. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
