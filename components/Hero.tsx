import Link from "next/link";
import { HeroSpecimen } from "@/components/HeroSpecimen";
import type { Locale } from "@/lib/i18n";
import { localePath, ui } from "@/lib/i18n";

type HeroProps = {
  locale?: Locale;
};

export function Hero({ locale = "en" }: HeroProps) {
  const copy = ui[locale];

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="editorial-rule absolute inset-x-0 top-0 h-px opacity-60" aria-hidden="true" />
      <div className="mx-auto grid min-h-[72vh] max-w-6xl content-center items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div>
          <p className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
            <span className="h-px w-6 shrink-0 bg-accent" aria-hidden="true" />
            {copy.heroTagline}
          </p>
          {/*
            The brand wordmark is decorative from a search perspective: nobody
            searches for it yet. The h1 carries the query the page can win
            ("dark patterns"), while the visual hierarchy stays identical.
          */}
          <p className="text-[clamp(3rem,10vw,7rem)] font-black leading-[0.86] tracking-[-0.045em] text-paper">
            ONLY 3 LEFT
            <span className="ml-1 align-super text-[0.26em] font-bold tracking-normal text-paper/80" aria-hidden="true">
              ™
            </span>
          </p>
          <h1 className="mt-6 max-w-2xl text-balance text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.2] text-accent">
            {copy.heroSubtitle}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {copy.heroText}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link prefetch={false} href={localePath(locale, "/patterns")} className="btn-primary">
              {copy.explorePatterns}
              <span aria-hidden="true">→</span>
            </Link>
            <Link prefetch={false} href={localePath(locale, "/random")} className="btn-secondary">
              {copy.randomManipulation}
            </Link>
          </div>
          <a
            href="#definition"
            className="group mt-9 inline-flex min-h-11 items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
          >
            <span className="h-px w-7 origin-left bg-current transition-transform duration-200 group-hover:scale-x-[1.5]" aria-hidden="true" />
            {copy.heroScroll}
          </a>
        </div>

        <HeroSpecimen locale={locale} />
      </div>
    </section>
  );
}
