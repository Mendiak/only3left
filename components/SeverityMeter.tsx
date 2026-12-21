import type { Pattern } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import { localizeToxicity } from "@/lib/i18n";
import { toxicityLabel } from "@/lib/utils";

type SeverityMeterProps = {
  severity: Pattern["severity"];
  compact?: boolean;
  locale?: Locale;
};

const severityTone: Record<Pattern["severity"], string> = {
  1: "bg-emerald-400",
  2: "bg-lime-400",
  3: "bg-amber-400",
  4: "bg-orange-400",
  5: "bg-red-500",
};

export function SeverityMeter({ severity, compact = false, locale = "en" }: SeverityMeterProps) {
  const label = localizeToxicity(severity, locale) ?? toxicityLabel(severity);

  return (
    <div
      role="img"
      aria-label={locale === "es" ? `Toxicidad ${severity} de 5` : `Toxicity ${severity} out of 5`}
      className="flex flex-wrap items-center gap-x-2.5 gap-y-1"
    >
      <span aria-hidden="true" className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`${compact ? "h-1.5 w-3.5" : "h-2 w-5"} ${i < severity ? severityTone[severity] : "bg-white/10"}`}
          />
        ))}
      </span>
      <span
        aria-hidden="true"
        className={`font-medium uppercase tracking-[0.18em] text-muted ${compact ? "text-[10px]" : "text-[11px]"}`}
      >
        {label}
      </span>
    </div>
  );
}
