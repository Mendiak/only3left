import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeInView } from "@/components/FadeInView";
import { PatternSidebar } from "@/components/PatternSidebar";
import { PatternViewTracker } from "@/components/PatternViewTracker";
import { PatternVisualExample } from "@/components/PatternVisualExample";
import { PatternFaqSection } from "@/components/PatternFaqSection";
import { ManipulationMeter } from "@/components/ManipulationMeter";
import { AlsoLike } from "@/components/AlsoLike";
import { LongformSection } from "@/components/LongformSection";
import { ReferenceList } from "@/components/ReferenceList";
import { hasLongform } from "@/lib/longform";
import { ProgressBar } from "@/components/ProgressBar";
import { SeverityMeter } from "@/components/SeverityMeter";
import { localizePattern, ui } from "@/lib/i18n";
import { getPattern, patterns } from "@/lib/patterns";
import { slugify } from "@/lib/utils";
import { jsonLdScript, patternJsonLd, patternMetadata } from "@/lib/seo";

type PatternPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return patterns.map((pattern) => ({ slug: pattern.slug }));
}

export async function generateMetadata({ params }: PatternPageProps) {
  const { slug } = await params;
  const pattern = getPattern(slug);

  if (!pattern) {
    return { title: "Patrón no encontrado" };
  }

  return patternMetadata(pattern, "es");
}

export default async function SpanishPatternPage({ params }: PatternPageProps) {
  const { slug } = await params;
  const pattern = getPattern(slug);

  if (!pattern) {
    notFound();
  }

  const displayPattern = localizePattern(pattern, "es");

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(patternJsonLd(pattern, "es")) }}
      />
      <ProgressBar />

      <nav
        className="mb-8 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
        aria-label="Navegación"
      >
        <Link href="/es/patterns" className="transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink">
          Patrones
        </Link>
        <span aria-hidden="true" className="text-white/30">/</span>
        <Link
          href={`/es/categories/${slugify(pattern.category)}`}
          className="text-accent transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
        >
          {displayPattern.category}
        </Link>
      </nav>

      <div className="lg:grid lg:grid-cols-[1fr_14rem] lg:gap-12">
        <article>
          <header className="border-b border-white/10 pb-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-accent">
              <Link href={`/es/categories/${slugify(pattern.category)}`} className="transition-colors hover:text-paper">
                {displayPattern.category}
              </Link>
            </p>
            <h1 className="mt-4 break-words text-balance text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-6xl">{displayPattern.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">{displayPattern.summary}</p>
          </header>

          <FadeInView>
            <section className="border-b border-white/10 py-12">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{ui.es.whatIsIt}</h2>
              </div>
              <p className="mt-4 text-lg leading-8 text-muted">{displayPattern.description}</p>
            </section>
          </FadeInView>

          <div className="py-12">
            <LongformSection slug={pattern.slug} locale="es" />
          </div>

          <FadeInView>
            <section className="border-b border-white/10 py-12">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{ui.es.howItWorks}</h2>
              </div>
              <p className="mt-4 text-lg leading-8 text-muted">
                {displayPattern.title} hace que la acción preferida sea inmediata, emocional o visualmente dominante apoyándose en{" "}
                {displayPattern.psychology.join(", ").toLowerCase()}. La alternativa sigue disponible, solo que más lenta, discreta o fácil de
                dudar.
              </p>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{ui.es.visualExample}</h2>
              </div>
              <p className="mt-4 text-lg leading-8 text-muted">{ui.es.visualExampleIntro}</p>
              <div className="mt-6">
                <PatternVisualExample pattern={pattern} locale="es" />
              </div>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{ui.es.psychology}</h2>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {displayPattern.psychology.map((item) => (
                  <li key={item} className="border border-white/10 bg-surface px-3 py-1.5 text-sm text-paper/90">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{ui.es.realWorldExample}</h2>
              </div>
              <ul className="mt-5 space-y-4">
                {displayPattern.examples.map((example) => (
                  <li key={example} className="border-l-2 border-accent/70 pl-4 text-lg leading-8 text-muted">
                    {example}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                {ui.es.origin}: {displayPattern.origin}
              </p>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{ui.es.ethicalAlternative}</h2>
              </div>
              <div className="mt-5 border border-emerald-400/25 bg-emerald-400/[0.06] p-5 sm:p-6">
                <p className="text-base leading-8 text-emerald-50/90 sm:text-lg">{displayPattern.ethicalAlternative}</p>
              </div>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="py-10">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">{ui.es.toxicityMeter}</h2>
              </div>
              <div className="mt-5">
                <SeverityMeter severity={pattern.severity} locale="es" />
              </div>
              <div className="mt-6">
                <ManipulationMeter category={pattern.category} severity={pattern.severity} locale="es" />
              </div>
            </section>
          </FadeInView>

          <FadeInView>
            <PatternFaqSection pattern={pattern} locale="es" />
          </FadeInView>

          {!hasLongform(pattern.slug) && (
            <ReferenceList ids={["brignull", "mathur2019", "gray2018"]} locale="es" />
          )}

          <FadeInView>
            <AlsoLike currentSlug={pattern.slug} locale="es" />
          </FadeInView>

          <div className="border-t border-white/10 pt-8">
            <Link
              href="/es/patterns"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <span aria-hidden="true">←</span> Volver al catálogo
            </Link>
          </div>
          <PatternViewTracker pattern={{ slug: pattern.slug, title: localizePattern(pattern, "es").title, category: localizePattern(pattern, "es").category }} locale="es" />
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <PatternSidebar locale="es" />
          </div>
        </aside>
      </div>
    </main>
  );
}
