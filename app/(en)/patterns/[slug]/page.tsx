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
  // Static params keep pattern pages fast while content remains plain local data.
  return patterns.map((pattern) => ({ slug: pattern.slug }));
}

export async function generateMetadata({ params }: PatternPageProps) {
  const { slug } = await params;
  const pattern = getPattern(slug);

  if (!pattern) {
    return { title: "Pattern not found" };
  }

  return patternMetadata(pattern, "en");
}

export default async function PatternPage({ params }: PatternPageProps) {
  const { slug } = await params;
  const pattern = getPattern(slug);

  if (!pattern) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(patternJsonLd(pattern, "en")) }}
      />
      <ProgressBar />

      <nav
        className="mb-8 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
        aria-label="Breadcrumb"
      >
        <Link href="/patterns" className="transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink">
          Patterns
        </Link>
        <span aria-hidden="true" className="text-white/30">/</span>
        <Link
          href={`/categories/${slugify(pattern.category)}`}
          className="text-accent transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
        >
          {pattern.category}
        </Link>
      </nav>

      <div className="lg:grid lg:grid-cols-[1fr_14rem] lg:gap-12">
        <article>
          <header className="border-b border-white/10 pb-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-accent">
              <Link href={`/categories/${slugify(pattern.category)}`} className="transition-colors hover:text-paper">
                {pattern.category}
              </Link>
            </p>
            <h1 className="mt-4 break-words text-balance text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-6xl">{pattern.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">{pattern.summary}</p>
          </header>

          <FadeInView>
            <section className="border-b border-white/10 py-12" aria-labelledby="what-is-it">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 id="what-is-it" className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">What is it?</h2>
              </div>
              <p className="mt-4 text-lg leading-8 text-muted">{pattern.description}</p>
            </section>
          </FadeInView>

          <div className="py-12">
            <LongformSection slug={pattern.slug} locale="en" />
          </div>

          <FadeInView>
            <section className="border-b border-white/10 py-12" aria-labelledby="how-it-works">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 id="how-it-works" className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">How it works</h2>
              </div>
              <p className="mt-4 text-lg leading-8 text-muted">
                {pattern.title} makes the preferred action immediate, emotionally charged, or visually dominant by leaning on{" "}
                {pattern.psychology.join(", ").toLowerCase()}. The alternative stays available, just slower, duller, or easier to doubt.
              </p>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12" aria-labelledby="visual-example">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 id="visual-example" className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">Visual Example</h2>
              </div>
              <p className="mt-4 text-lg leading-8 text-muted">
                A simplified specimen designed to make the pattern recognizable at a glance.
              </p>
              <div className="mt-6">
                <PatternVisualExample pattern={pattern} />
              </div>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12" aria-labelledby="psychology">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 id="psychology" className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">Psychology</h2>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {pattern.psychology.map((item) => (
                  <li key={item} className="border border-white/10 bg-surface px-3 py-1.5 text-sm text-paper/90">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12" aria-labelledby="examples">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 id="examples" className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">Real World Example</h2>
              </div>
              <ul className="mt-5 space-y-4">
                {pattern.examples.map((example) => (
                  <li key={example} className="border-l-2 border-accent/70 pl-4 text-lg leading-8 text-muted">
                    {example}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">Origin: {pattern.origin}</p>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="border-b border-white/10 py-12" aria-labelledby="alternative">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 id="alternative" className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">Ethical Alternative</h2>
              </div>
              <div className="mt-5 border border-emerald-400/25 bg-emerald-400/[0.06] p-5 sm:p-6">
                <p className="text-base leading-8 text-emerald-50/90 sm:text-lg">{pattern.ethicalAlternative}</p>
              </div>
            </section>
          </FadeInView>

          <FadeInView>
            <section className="py-12" aria-labelledby="toxicity">
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-6 bg-accent" />
                <h2 id="toxicity" className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">Toxicity Meter</h2>
              </div>
              <div className="mt-5">
                <SeverityMeter severity={pattern.severity} />
              </div>
              <div className="mt-6">
                <ManipulationMeter category={pattern.category} severity={pattern.severity} />
              </div>
            </section>
          </FadeInView>

          <FadeInView>
            <PatternFaqSection pattern={pattern} />
          </FadeInView>

          {!hasLongform(pattern.slug) && (
            <ReferenceList ids={["brignull", "mathur2019", "gray2018"]} locale="en" />
          )}

          <FadeInView>
            <AlsoLike currentSlug={pattern.slug} />
          </FadeInView>

          <div className="border-t border-white/10 pt-8">
            <Link
              href="/patterns"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <span aria-hidden="true">←</span> Back to Catalogue
            </Link>
          </div>
          <PatternViewTracker pattern={{ slug: pattern.slug, title: pattern.title, category: pattern.category }} />
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <PatternSidebar />
          </div>
        </aside>
      </div>
    </main>
  );
}
