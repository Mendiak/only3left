"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { localePath, ui } from "@/lib/i18n";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const locale: Locale = pathname.startsWith("/es") ? "es" : "en";
  const copy = ui[locale];
  const alternatePath = locale === "es" ? pathname.replace(/^\/es/, "") || "/" : `/es${pathname === "/" ? "" : pathname}`;

  const navItems = [
    { href: localePath(locale, "/dark-patterns"), label: copy.guide },
    { href: localePath(locale, "/patterns"), label: copy.patterns },
    { href: localePath(locale, "/categories"), label: copy.categories },
    { href: localePath(locale, "/about"), label: copy.about },
  ];

  // Close the mobile panel after every navigation so it never stays open over
  // the next page. Adjusting state during render avoids an extra effect pass.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  // Escape closes the mobile menu and returns focus to the toggle button.
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/90 backdrop-blur-md supports-[backdrop-filter]:bg-ink/80">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}
      >
        <Link
          prefetch={false}
          href={localePath(locale, "/")}
          className="inline-flex shrink-0 items-baseline gap-1 text-sm font-black tracking-[0.18em] text-accent transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
        >
          ONLY 3 LEFT
        </Link>

        <div className="hidden items-center gap-5 text-sm md:flex lg:gap-6">
          {navItems.map((item) => (
            <Link
              prefetch={false}
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`link-underline pb-0.5 transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink ${
                isActive(item.href) ? "text-paper" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            prefetch={false}
            href={localePath(locale, "/random")}
            className="inline-flex h-9 items-center border border-accent px-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent transition-colors duration-200 hover:bg-accent hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            {copy.random}
          </Link>
          <Link
            prefetch={false}
            href={alternatePath}
            aria-label={locale === "es" ? "Switch to English" : "Cambiar a español"}
            className="border-l border-white/10 pl-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
          >
            {locale === "es" ? "EN" : "ES"}
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? (locale === "es" ? "Cerrar menú" : "Close menu") : locale === "es" ? "Abrir menú" : "Open menu"}
          className="grid size-11 place-items-center border border-white/15 text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink md:hidden"
        >
          {menuOpen ? (
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" d="M5 5l10 10M15 5L5 15" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" d="M3 6h14M3 10h14M3 14h14" />
            </svg>
          )}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full animate-fade-in border-b border-white/10 bg-ink px-5 pb-6 pt-1 shadow-lift motion-reduce:animate-none md:hidden"
        >
          <div className="flex flex-col">
            {navItems.map((item) => (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex items-center justify-between border-b border-white/5 py-3.5 text-sm transition-colors ${
                  isActive(item.href) ? "text-accent" : "text-muted hover:text-paper"
                }`}
              >
                {item.label}
                {isActive(item.href) && <span aria-hidden="true" className="h-1 w-1 bg-accent" />}
              </Link>
            ))}
            <Link prefetch={false} href={localePath(locale, "/random")} className="btn-primary mt-5 w-full">
              {copy.random}
            </Link>
            <Link
              prefetch={false}
              href={alternatePath}
              className="mt-2 py-3 text-center text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-paper"
            >
              {locale === "es" ? "English version" : "Versión en español"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
