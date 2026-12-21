import Link from "next/link";
import { categories } from "@/lib/categories";
import { FadeInView } from "@/components/FadeInView";
import { getPatternsByCategory } from "@/lib/patterns";
import { categoriesJsonLd, jsonLdScript, staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  path: "/categories",
  locale: "en",
  title: "Dark Pattern Categories",
  description:
    "Ten categories of dark patterns — from Urgency & Scarcity to Trust & Authority Abuse — with the tactics that belong to each.",
  keywords: [
    "dark pattern categories",
    "types of dark patterns",
    "deceptive UX taxonomy",
  ],
});

export default function CategoriesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(categoriesJsonLd("en")) }}
      />
      <FadeInView>
        <div className="mb-12">
          <div className="editorial-rule-full h-px w-full" />
          <p className="eyebrow mt-5">Taxonomy</p>
          <h1 className="mt-4 text-balance text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-6xl">Categories</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            A museum map for the persuasive little mechanisms that make interfaces less honest than they look.
          </p>
        </div>
      </FadeInView>

      <div className="space-y-5">
        {categories.map((category, i) => {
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
                        href={`/categories/${category.slug}`}
                        className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
                      >
                        {category.title}
                      </Link>
                    </h2>
                    <p className="mt-3 max-w-2xl leading-7 text-muted">{category.description}</p>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="mt-4 inline-flex min-h-8 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-accent transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
                    >
                      Read the category guide <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    {categoryPatterns.length} patterns
                  </span>
                </div>
                {categoryPatterns.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {categoryPatterns.map((pattern) => (
                      <Link
                        key={pattern.slug}
                        href={`/patterns/${pattern.slug}`}
                        className="inline-flex min-h-9 items-center border border-white/10 bg-ink/40 px-3 py-1.5 text-sm text-paper transition-colors duration-200 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                      >
                        {pattern.title}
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
