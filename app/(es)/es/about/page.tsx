import Link from "next/link";
import { FadeInView } from "@/components/FadeInView";
import { patterns } from "@/lib/patterns";
import { categories } from "@/lib/categories";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata({
  path: "/about",
  locale: "es",
  title: "Acerca del archivo de patrones oscuros",
  description:
    "ONLY 3 LEFT es una guía de campo educativa que documenta patrones oscuros y UX engañosa como especímenes de interfaz: nombrados, clasificados y explicados.",
  keywords: ["patrones oscuros", "UX engañosa", "educación en diseño ético"],
});

export default function SpanishAboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
      <FadeInView>
        <p className="text-xs uppercase tracking-[0.28em] text-accent">Acerca del archivo</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Una guía de campo, no un altar.</h1>
      </FadeInView>
      <div className="mt-8 space-y-6 text-lg leading-8 text-muted">
        <FadeInView delay={100}>
          <p>
            ONLY 3 LEFT documenta patrones de UX engañosa como especímenes de interfaz: nombrados, clasificados, explicados y
            observados con distancia profesional. El objetivo es educativo. Desarrolladores, diseñadores, equipos de producto y
            personas curiosas deberían poder reconocer la mecánica, entender por qué funciona y elegir alternativas mejores.
          </p>
        </FadeInView>
        <FadeInView delay={200}>
          <p>
            El catálogo reúne {patterns.length} patrones con nombre en {categories.length} categorías, desde urgencia falsa y
            precio por goteo hasta laberintos de cookies, confirmshaming y lavado de autoridad con IA. Cada ficha incluye
            definición, palancas psicológicas, ejemplos reales, contexto legal y una alternativa ética que produce el mismo
            resultado de negocio sin la trampa. Todos los patrones están disponibles en inglés y español.
          </p>
        </FadeInView>
        <FadeInView delay={300}>
          <p>
            El tono es seco a propósito, porque la manipulación suele llegar envuelta en microcopy simpático. La crítica es
            seria; el guiño es parte del método de observación. Cuando una afirmación es legal o empírica, citamos la fuente
            primaria: deceptive.design de Harry Brignull, Mathur et al. (2019), el informe de la FTC de 2022, la Directiva
            europea sobre prácticas comerciales desleales, el Reglamento de Servicios Digitales, el DMA, las guías del EDPB y
            la WCAG.
          </p>
        </FadeInView>
      </div>

      <FadeInView delay={350}>
        <section className="mt-12 border-t border-white/10 pt-8" aria-labelledby="metodologia">
          <h2 id="metodologia" className="text-2xl font-semibold text-paper">
            Cómo se construye el catálogo
          </h2>
          <ul className="mt-5 space-y-3 text-muted">
            <li className="border-l-2 border-accent pl-4 leading-8">
              Cada patrón necesita un mecanismo distinto. Los casi duplicados se fusionan o se referencian entre sí en lugar de
              rellenar espacio.
            </li>
            <li className="border-l-2 border-accent pl-4 leading-8">
              Todas las fichas responden a las mismas cinco preguntas: qué es, cómo funciona, por qué funciona, qué dice la ley y
              cómo es la alternativa ética.
            </li>
            <li className="border-l-2 border-accent pl-4 leading-8">
              El contenido es abierto: el conjunto de datos completo se publica en JSON bajo CC BY 4.0 para investigadores,
              periodistas y otros catálogos.
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/es/dark-patterns"
              className="bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
            >
              ¿Qué son los patrones oscuros?
            </Link>
            <Link
              href="/es/patterns"
              className="border border-white/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
            >
              Ver el catálogo
            </Link>
            <a
              href="/dataset.json"
              className="border border-white/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
            >
              Descargar el dataset
            </a>
          </div>
        </section>
      </FadeInView>

      <FadeInView delay={400}>
        <section className="mt-12 border-t border-white/10 pt-8" aria-labelledby="autor">
          <h2 id="autor" className="text-2xl font-semibold text-paper">
            Quién lo mantiene
          </h2>
          <p className="mt-4 leading-8 text-muted">
            ONLY 3 LEFT es un proyecto independiente y no comercial creado y mantenido por Mikel Aramendia. No está afiliado a
            ningún regulador ni proveedor mencionado en el catálogo. Las correcciones y sugerencias de fuentes son bienvenidas en{" "}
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
