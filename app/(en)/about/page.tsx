import Link from "next/link";
import { FadeInView } from "@/components/FadeInView";
import { patterns } from "@/lib/patterns";
import { categories } from "@/lib/categories";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  path: "/about",
  locale: "en",
  title: "About the Dark Patterns Archive",
  description:
    "ONLY 3 LEFT is an educational field guide documenting dark patterns and deceptive UX as interface specimens: named, classified, explained and sourced.",
  keywords: ["dark patterns archive", "deceptive UX education", "ONLY 3 LEFT"],
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
      <FadeInView>
        <p className="text-xs uppercase tracking-[0.28em] text-accent">About the archive</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">A field guide, not a shrine.</h1>
      </FadeInView>
      <div className="mt-8 space-y-6 text-lg leading-8 text-muted">
        <FadeInView delay={100}>
          <p>
            ONLY 3 LEFT documents deceptive UX patterns as interface specimens: named, classified, explained, and kept at a
            professional distance. The goal is educational. Developers, designers, product teams, and curious readers should be
            able to recognize the mechanics, understand why they work, and choose better alternatives.
          </p>
        </FadeInView>
        <FadeInView delay={200}>
          <p>
            The catalogue currently covers {patterns.length} named patterns across {categories.length} categories, from fake
            urgency and drip pricing to cookie labyrinths, confirmshaming and AI authority washing. Each entry includes a
            definition, the psychological levers involved, real-world examples, the legal context and an ethical alternative that
            produces the same business outcome without the trick. Every pattern is available in English and Spanish.
          </p>
        </FadeInView>
        <FadeInView delay={300}>
          <p>
            The tone is deliberately dry because manipulation often arrives in cheerful microcopy. The critique is serious; the
            wink is evidence handling. Where a claim is legal or empirical, we cite the primary source: Harry Brignull&apos;s
            deceptive.design, Mathur et al. (2019), the FTC&apos;s 2022 dark patterns report, the EU Unfair Commercial Practices
            Directive, the Digital Services Act, the DMA, the EDPB guidelines and WCAG.
          </p>
        </FadeInView>
      </div>

      <FadeInView delay={350}>
        <section className="mt-12 border-t border-white/10 pt-8" aria-labelledby="methodology">
          <h2 id="methodology" className="text-2xl font-semibold text-paper">
            How the catalogue is built
          </h2>
          <ul className="mt-5 space-y-3 text-muted">
            <li className="border-l-2 border-accent pl-4 leading-8">
              Each pattern needs a distinct mechanism. Near-duplicates are merged or cross-referenced instead of padded.
            </li>
            <li className="border-l-2 border-accent pl-4 leading-8">
              Every entry answers the same five questions: what it is, how it works, why it works, what the law says, and what the
              ethical alternative looks like.
            </li>
            <li className="border-l-2 border-accent pl-4 leading-8">
              The contents are open: the full dataset is published as machine-readable JSON under CC BY 4.0 for researchers,
              journalists and other catalogues.
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dark-patterns"
              className="bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
            >
              What are dark patterns?
            </Link>
            <Link
              href="/patterns"
              className="border border-white/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
            >
              Browse the catalogue
            </Link>
            <a
              href="/dataset.json"
              className="border border-white/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
            >
              Download the dataset
            </a>
          </div>
        </section>
      </FadeInView>

      <FadeInView delay={400}>
        <section className="mt-12 border-t border-white/10 pt-8" aria-labelledby="author">
          <h2 id="author" className="text-2xl font-semibold text-paper">
            Who maintains it
          </h2>
          <p className="mt-4 leading-8 text-muted">
            ONLY 3 LEFT is an independent, non-commercial project built and maintained by Mikel Aramendia. It is not affiliated
            with any regulator or vendor mentioned in the catalogue. Corrections and source suggestions are welcome on{" "}
            <a
              href="https://github.com/Mendiak/only3left"
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper underline decoration-accent/40 underline-offset-4 transition hover:text-accent"
            >
              GitHub
            </a>
            .
          </p>
        </section>
      </FadeInView>
    </main>
  );
}
