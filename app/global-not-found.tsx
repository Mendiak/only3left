import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | ONLY 3 LEFT",
  description: "The page you requested does not exist in the ONLY 3 LEFT catalogue.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink font-sans text-paper antialiased">
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-5 py-20 sm:px-8">
          <p className="text-xs uppercase tracking-[0.28em] text-accent">Error 404</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
            This specimen has left the building.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            The page you requested does not exist in the catalogue. It may have moved, or the
            link may be mistyped. / La página que buscas no existe en el catálogo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
            >
              Home
            </Link>
            <Link
              href="/patterns"
              className="border border-white/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
            >
              All 46 patterns
            </Link>
            <Link
              href="/dark-patterns"
              className="border border-white/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
            >
              What are dark patterns?
            </Link>
            <Link
              href="/es"
              className="border border-white/20 px-5 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
            >
              Ir a la versión en español
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
