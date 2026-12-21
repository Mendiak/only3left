import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localePath, localizeCategoryData } from "@/lib/i18n";
import type { Category } from "@/lib/types";

type CategoryCardProps = {
  category: Category;
  locale?: Locale;
};

export function CategoryCard({ category, locale = "en" }: CategoryCardProps) {
  const displayCategory = localizeCategoryData(category, locale);

  return (
    <Link
      prefetch={false}
      href={localePath(locale, `/categories/${category.slug}`)}
      className="group flex h-full flex-col border border-white/10 bg-surface p-5 transition duration-300 ease-out hover:border-accent/60 hover:bg-raised hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] font-medium uppercase leading-none tracking-[0.2em] text-muted transition-colors group-hover:text-accent">
          {locale === "es" ? "Categoría" : "Category"}
        </p>
        <span
          aria-hidden="true"
          className="text-sm leading-none text-white/25 transition duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
        >
          →
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.01em] text-paper transition-colors group-hover:text-accent">
        {displayCategory.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{displayCategory.description}</p>
    </Link>
  );
}
