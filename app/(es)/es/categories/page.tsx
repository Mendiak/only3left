import Link from "next/link";
import { categories } from "@/lib/categories";
import { FadeInView } from "@/components/FadeInView";
import { localizeCategoryData, localePath, localizePattern } from "@/lib/i18n";
import { getPatternsByCategory } from "@/lib/patterns";
import { categoriesJsonLd, jsonLdScript, staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  path: "/categories",
  locale: "es",
  title: "Categorías de patrones oscuros",
  description:
    "Diez categorías de patrones oscuros — desde Urgencia y escasez hasta Abuso de confianza y autoridad — con las tácticas de cada una.",
  keywords: [
    "categorías de patrones oscuros",
    "tipos de dark patterns",
    "taxonomía de UX engañosa",
  ],
});

export default function SpanishCategoriesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(categoriesJsonLd("es")) }}
      />
      <FadeInView>
        <div className="mb-12">
          <div className="editorial-rule-full h-px w-full" />
          <p className="eyebrow mt-5">Taxonomía</p>
          <h1 className="mt-4 text-balance text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-6xl">Categorías</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            El plano del museo: diez familias de tácticas que hacen que las interfaces parezcan más honestas de lo que son.
          </p>
        </div>
      </FadeInView>

      <div className="space-y-5">
        {categories.map((category, i) => {
          const displayCategory = localizeCategoryData(category, "es");
          const categoryPatterns = getPatternsByCategory(category.title);

          return (
            <FadeInView key={category.slug} delay={i * 80}>
              <section
                id={category.slug}
                className="scroll-mt-28 border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-accent/40 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-[-0.015em]">
                      <Link
                        href={localePath("es", `/categories/${category.slug}`)}
                        className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
                      >
                        {displayCategory.title}
                      </Link>
                    </h2>
                    <p className="mt-3 max-w-2xl leading-7 text-muted">{displayCategory.description}</p>
                    <Link
                      href={localePath("es", `/categories/${category.slug}`)}
                      className="mt-4 inline-flex min-h-8 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-accent transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
                    >
                      Leer la guía <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    {categoryPatterns.length} patrones
                  </span>
                </div>
                {categoryPatterns.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {categoryPatterns.map((pattern) => (
                      <Link
                        key={pattern.slug}
                        href={localePath("es", `/patterns/${pattern.slug}`)}
                        className="inline-flex min-h-9 items-center border border-white/10 bg-ink/40 px-3 py-1.5 text-sm text-paper transition-colors duration-200 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                      >
                        {localizePattern(pattern, "es").title}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            </FadeInView>
          );
        })}
      </div>
    </main>
  );
}
