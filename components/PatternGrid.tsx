"use client";

import { useEffect, useMemo, useState } from "react";
import { FadeInView } from "@/components/FadeInView";
import { PatternCard } from "@/components/PatternCard";
import type { Locale } from "@/lib/i18n";
import { localizeCategory, localizePattern, ui } from "@/lib/i18n";
import type { Pattern } from "@/lib/types";

type PatternGridProps = {
  patterns: Pattern[];
  locale?: Locale;
};

type Filters = {
  search: string;
  category: string | null;
  max: Pattern["severity"] | null;
};

const emptyFilters: Filters = { search: "", category: null, max: null };
const allSeverities = [1, 2, 3, 4, 5] as const;

export function PatternGrid({ patterns, locale = "en" }: PatternGridProps) {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const { search, category: selectedCategory, max: maxSeverity } = filters;
  const t = ui[locale];

  const categories = useMemo(
    () => [...new Set(patterns.map((p) => p.category))].sort(),
    [patterns]
  );

  const severityLevels = useMemo(
    () => [...new Set(patterns.map((p) => p.severity))].sort((a, b) => a - b),
    [patterns]
  );

  function persistFilters(next: Filters) {
    const params = new URLSearchParams();
    if (next.search.trim()) params.set("q", next.search);
    if (next.category) params.set("category", next.category);
    if (next.max !== null) params.set("max", String(next.max));
    const query = params.toString();
    window.history.replaceState(null, "", query ? `${window.location.pathname}?${query}` : window.location.pathname);
  }

  function applyFilters(patch: Partial<Filters>) {
    const next = { ...filters, ...patch };
    setFilters(next);
    persistFilters(next);
  }

  // Filters live in the URL so a filtered view can be shared, bookmarked and
  // restored with the browser back/forward buttons. Restoring happens after
  // hydration to keep the server-rendered catalogue intact for crawlers.
  useEffect(() => {
    function syncFromUrl() {
      const params = new URLSearchParams(window.location.search);
      const category = params.get("category");
      const max = Number(params.get("max"));
      setFilters({
        search: params.get("q") ?? "",
        category: category && categories.includes(category) ? category : null,
        max: severityLevels.includes(max as Pattern["severity"]) ? (max as Pattern["severity"]) : null,
      });
    }
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [categories, severityLevels]);

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return patterns.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (maxSeverity !== null && p.severity > maxSeverity) return false;
      if (query) {
        // Search the copy the user is actually reading, not the English source.
        const display = locale === "es" ? localizePattern(p, locale) : p;
        if (
          !display.title.toLowerCase().includes(query) &&
          !display.summary.toLowerCase().includes(query) &&
          !display.description.toLowerCase().includes(query)
        ) return false;
      }
      return true;
    });
  }, [patterns, selectedCategory, maxSeverity, search, locale]);

  const hasActiveFilters = selectedCategory !== null || maxSeverity !== null || search.trim() !== "";

  function clearFilters() {
    applyFilters(emptyFilters);
  }

  const chipBase =
    "inline-flex min-h-9 max-w-full items-center border px-3 py-1.5 text-left text-[11px] font-medium uppercase leading-4 tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink";
  const chipActive = "border-accent bg-accent/10 text-accent";
  const chipIdle = "border-white/10 text-muted hover:border-white/25 hover:text-paper";

  return (
    <div>
      <h2 className="sr-only">{locale === "es" ? "Todos los patrones" : "All patterns"}</h2>
      <div className="mb-8 space-y-5">
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
          <input
            type="search"
            name="pattern-search"
            value={search}
            onChange={(e) => applyFilters({ search: e.target.value })}
            placeholder={t.searchPatterns}
            aria-label={t.searchPatterns}
            className="h-12 w-full border border-white/10 bg-surface pl-10 pr-11 text-sm text-paper placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
          {search && (
            <button
              type="button"
              onClick={() => applyFilters({ search: "" })}
              aria-label={locale === "es" ? "Borrar búsqueda" : "Clear search"}
              className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-muted transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          )}
        </div>

        <div className="space-y-3">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => applyFilters({ category: null })}
              aria-pressed={selectedCategory === null}
              className={`${chipBase} shrink-0 ${selectedCategory === null ? chipActive : chipIdle}`}
            >
              {t.allCategories}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => applyFilters({ category: cat === selectedCategory ? null : cat })}
                aria-pressed={cat === selectedCategory}
                className={`${chipBase} shrink-0 ${cat === selectedCategory ? chipActive : chipIdle}`}
              >
                {localizeCategory(cat, locale)}
              </button>
            ))}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={locale === "es" ? "Filtrar por toxicidad máxima" : "Filter by maximum toxicity"}
          >
            <span className="mr-1 text-xs text-muted">{locale === "es" ? "Toxicidad máxima" : "Max toxicity"}</span>
            <button
              type="button"
              onClick={() => applyFilters({ max: null })}
              aria-pressed={maxSeverity === null}
              className={`${chipBase} ${maxSeverity === null ? chipActive : chipIdle}`}
            >
              {t.anySeverity}
            </button>
            {allSeverities.map((level) => {
              const available = severityLevels.includes(level);
              const selected = maxSeverity === level;
              const included = maxSeverity !== null && level <= maxSeverity;

              return (
                <button
                  key={level}
                  type="button"
                  disabled={!available}
                  onClick={() => applyFilters({ max: selected ? null : level })}
                  aria-pressed={selected}
                  aria-label={`${locale === "es" ? "Toxicidad hasta" : "Toxicity up to"} ${level} ${
                    locale === "es" ? "de" : "of"
                  } 5 (${level}/5)`}
                  className={`group inline-flex min-h-9 items-center gap-2 border px-2.5 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:cursor-not-allowed disabled:opacity-35 ${
                    selected
                      ? "border-accent bg-accent/10 text-accent"
                      : included
                        ? "border-accent/40 bg-accent/[0.04] text-paper"
                        : "border-white/10 text-muted hover:border-white/25 hover:text-paper"
                  }`}
                >
                  <span aria-hidden="true" className="flex items-end gap-[3px]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`w-[3px] ${i < level ? "h-3" : "h-2"} ${
                          selected
                            ? i < level
                              ? "bg-accent"
                              : "bg-accent/25"
                            : included
                              ? i < level
                                ? "bg-accent/70"
                                : "bg-white/10"
                              : i < level
                                ? "bg-white/30"
                                : "bg-white/10"
                        }`}
                      />
                    ))}
                  </span>
                  <span aria-hidden="true" className="text-[11px] tabular-nums">
                    {level}/5
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
          <p className="text-xs text-muted" role="status" aria-live="polite">
            {t.showing} <span className="tabular-nums text-paper">{filtered.length}</span> {t.of_total}{" "}
            <span className="tabular-nums">{patterns.length}</span>
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {t.clearFilters}
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pattern, i) => (
            <FadeInView key={pattern.slug} delay={i * 40} className="h-full">
              <PatternCard pattern={pattern} locale={locale} />
            </FadeInView>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-white/15 px-6 py-16 text-center">
          <p className="text-lg font-medium text-paper">{t.noResults}</p>
          <p className="mt-2 text-sm text-muted">{t.tryAdjusting}</p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn-secondary mt-6"
          >
            {t.clearFilters}
          </button>
        </div>
      )}
    </div>
  );
}
