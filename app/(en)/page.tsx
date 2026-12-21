import { CategoryCard } from "@/components/CategoryCard";
import { CookieSimulator } from "@/components/CookieSimulator";
import { DefinitionSection } from "@/components/DefinitionSection";
import { FadeInView } from "@/components/FadeInView";
import { FakeCountdown } from "@/components/FakeCountdown";
import { Hero } from "@/components/Hero";
import { PatternCard } from "@/components/PatternCard";
import { PricingTrap } from "@/components/PricingTrap";
import { categories } from "@/lib/categories";
import { getFeaturedPatterns } from "@/lib/patterns";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  path: "/",
  locale: "en",
  title: "Dark Patterns Catalogue",
  description:
    "An interactive catalogue of dark patterns and deceptive UX techniques — name, classify, and understand the interface tricks used to influence decisions online.",
  keywords: [
    "dark patterns",
    "deceptive UX",
    "dark pattern catalogue",
    "dark pattern examples",
    "UX manipulation",
  ],
});

export default function HomePage() {
  const featuredPatterns = getFeaturedPatterns();

  return (
    <main>
      <Hero />

      <DefinitionSection locale="en" />

      <FadeInView>
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8" aria-labelledby="featured-patterns">
          <div className="mb-9">
            <div className="editorial-rule-full h-px w-full" />
            <p className="eyebrow mt-5">Exhibit A</p>
            <h2 id="featured-patterns" className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Featured Patterns
            </h2>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {featuredPatterns.map((pattern, i) => (
              <FadeInView key={pattern.slug} delay={i * 80} className="h-full">
                <PatternCard pattern={pattern} />
              </FadeInView>
            ))}
          </div>
        </section>
      </FadeInView>

      <FadeInView>
        <section className="border-y border-white/10 bg-surface/40" aria-labelledby="interactive-specimens">
          <div className="mx-auto grid max-w-6xl gap-5 px-5 py-20 sm:px-8 lg:grid-cols-3">
            <div className="lg:col-span-3">
              <div className="editorial-rule-full h-px w-full" />
              <p className="eyebrow mt-5">Interactive Specimens</p>
              <h2 id="interactive-specimens" className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                Small manipulations, politely mounted.
              </h2>
            </div>
            <FakeCountdown />
            <CookieSimulator />
            <PricingTrap />
          </div>
        </section>
      </FadeInView>

      <FadeInView>
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8" aria-labelledby="categories">
          <div className="mb-9">
            <div className="editorial-rule-full h-px w-full" />
            <p className="eyebrow mt-5">Taxonomy</p>
            <h2 id="categories" className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Categories
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {categories.map((category, i) => (
              <FadeInView key={category.slug} delay={i * 60} className="h-full">
                <CategoryCard category={category} />
              </FadeInView>
            ))}
          </div>
        </section>
      </FadeInView>
    </main>
  );
}
