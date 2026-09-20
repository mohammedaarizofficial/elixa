import { Search } from "lucide-react";
import Link from "next/link";
import { mainNavLinks } from "@/data/navigation";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:h-20">
        <Link
          href="/"
          className="font-serif text-3xl tracking-tight text-foreground uppercase"
        >
          Elixa
        </Link>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex"
        >
          {mainNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-widest text-muted uppercase transition-colors hover:text-french-blue"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search"
            className="inline-flex size-9 items-center justify-center text-foreground transition-opacity hover:opacity-70"
          >
            <Search className="size-4" aria-hidden />
          </button>
          <ThemeToggle />
          <Link
            href="/sign-in"
            className="hidden px-2 text-xs font-medium tracking-widest text-foreground uppercase transition-opacity hover:opacity-70 sm:inline-flex"
          >
            Sign In
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
