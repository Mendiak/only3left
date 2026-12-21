import Link from "next/link";
import { SeverityMeter } from "@/components/SeverityMeter";
import type { Locale } from "@/lib/i18n";
import { localePath, localizePattern } from "@/lib/i18n";
import type { Pattern } from "@/lib/types";

type PatternCardProps = {
  pattern: Pattern;
  locale?: Locale;
};

export function PatternCard({ pattern, locale = "en" }: PatternCardProps) {
  const displayPattern = localizePattern(pattern, locale);

  return (
    <Link
      prefetch={false}
      href={localePath(locale, `/patterns/${pattern.slug}`)}
      className="group flex h-full min-h-60 flex-col border border-white/10 bg-surface p-5 transition duration-300 ease-out hover:border-accent/60 hover:bg-raised hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-[11px] font-medium uppercase leading-4 tracking-[0.2em] text-muted transition-colors group-hover:text-accent">
          {displayPattern.category}
        </p>
        <span
          aria-hidden="true"
          className="shrink-0 text-sm leading-4 text-white/25 transition duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
        >
          →
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.01em] text-paper transition-colors group-hover:text-accent">
        {displayPattern.title}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-6 text-muted">{displayPattern.summary}</p>
      <div className="mt-6 border-t border-white/10 pt-4">
        <SeverityMeter severity={pattern.severity} compact locale={locale} />
      </div>
    </Link>
  );
}
