import { FadeInView } from "@/components/FadeInView";
import { PatternGrid } from "@/components/PatternGrid";
import { patterns } from "@/lib/patterns";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  path: "/patterns",
  locale: "es",
  title: "Ejemplos de patrones oscuros: catálogo completo",
  description:
    `Un archivo de ${patterns.length} patrones oscuros y tácticas de UX engañosa que presionan, ocultan, distraen o preseleccionan. Ejemplos, psicología y alternativas éticas.`,
  keywords: [
    "ejemplos de patrones oscuros",
    "lista de dark patterns",
    "patrones de diseño engañosos",
    "catálogo de patrones oscuros",
  ],
});

export default function SpanishPatternsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <FadeInView>
        <div className="mb-12">
          <div className="editorial-rule-full h-px w-full" />
          <p className="eyebrow mt-5">Catálogo</p>
          <h1 className="mt-4 text-balance text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-6xl">Catálogo de patrones oscuros</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            {patterns.length} fichas para reconocer la táctica, entender qué palanca psicológica activa y ver la alternativa ética. Filtra por categoría o toxicidad.
          </p>
        </div>
      </FadeInView>
      <PatternGrid patterns={patterns} locale="es" />
    </main>
  );
}
