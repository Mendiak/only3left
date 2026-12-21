import Link from "next/link";
import { SeverityMeter } from "@/components/SeverityMeter";
import type { Locale } from "@/lib/i18n";
import { localePath, localizePattern } from "@/lib/i18n";
import type { Pattern } from "@/lib/types";

type PatternCardProps = {
  pattern: Pattern;
  locale?: Locale;
};

const icons: Record<string, string> = {
  "Urgency & Scarcity": "⚠️",
  "Pricing Manipulation": "€",
  "Subscription Traps": "↺",
  "Interface Manipulation": "◐",
  "Privacy Manipulation": "◼",
  "Social Engineering": "!",
  "Attention Capture": "∞",
  "Mobile Addiction": "●",
  "Trust & Authority Abuse": "★",
};

export function PatternCard({ pattern, locale = "en" }: PatternCardProps) {
  const displayPattern = localizePattern(pattern, locale);

  return (
    <Link prefetch={false} href={localePath(locale, `/patterns/${pattern.slug}`)} className="group flex min-h-64 flex-col justify-between border border-white/10 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-accent/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
      <div>
        <div className="mb-5 flex items-start justify-between gap-4">
          <span className="text-3xl" aria-hidden="true">
            {icons[pattern.category] ?? "!"}
          </span>
          <span className="text-right text-xs uppercase tracking-[0.2em] text-muted">{displayPattern.category}</span>
        </div>
        <h3 className="text-2xl font-semibold group-hover:text-accent">{displayPattern.title}</h3>
        <p className="mt-3 leading-7 text-muted">{displayPattern.summary}</p>
      </div>
      <div className="mt-6">
        <p className="mb-2 text-xs uppercase tracking-[0.22em] text-muted">{locale === "es" ? "Toxicidad" : "Toxicity"}</p>
        <SeverityMeter severity={pattern.severity} compact locale={locale} />
      </div>
    </Link>
  );
}
