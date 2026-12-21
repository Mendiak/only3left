"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";

export function Footer() {
  const pathname = usePathname();
  const locale: Locale = pathname.startsWith("/es") ? "es" : "en";
  const t = ui[locale];

  const linkClass =
    "transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink";

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-md">
            <p className="text-sm font-black tracking-[0.18em] text-accent">
              ONLY 3 LEFT
              <span className="ml-1 align-super text-[9px] font-bold tracking-normal" aria-hidden="true">
                ™
              </span>
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              {t.built}{" "}
              {locale === "es" ? "Hecho por" : "Built by"}{" "}
              <a
                href="https://mendiak.github.io/portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className={`text-paper underline decoration-white/25 underline-offset-4 hover:decoration-accent ${linkClass}`}
              >
                Mikel Aramendia
              </a>
            </p>
          </div>
          <nav
            aria-label={locale === "es" ? "Enlaces del pie" : "Footer links"}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
          >
            <Link
              prefetch={false}
              href={locale === "es" ? "/es/dark-patterns" : "/dark-patterns"}
              className={linkClass}
            >
              {locale === "es" ? "Guía de patrones oscuros" : "Dark patterns guide"}
            </Link>
            <a href="/dataset.json" className={linkClass}>
              Dataset
            </a>
            <a
              href="https://github.com/Mendiak/only3left"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
