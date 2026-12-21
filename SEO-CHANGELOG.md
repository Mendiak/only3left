# SEO & Analytics changelog

Notas de cambios para interpretar los datos de Search Console y GA4.
Añade una anotación en GA4 (Admin → Anotaciones) con estas fechas si quieres
marcar los cambios en los informes.

## 2026-12-21 — Auditoría GSC/GA4 y correcciones

**Contexto de datos (1 sep – 20 dic 2026)**
- GSC: ~200 impresiones, 1 clic; `/dark-patterns` con 71 impresiones y posición ~62, marcada como "Crawled – currently not indexed".
- GA4: ~18 sesiones / 109 páginas vistas en 90 días; sin sesiones orgánicas (solo Direct y Referral).

**Desplegado (commit ac4b71c)**
- Corregido soft-404 en `/patterns/[slug]` en inglés (`dynamicParams = false` en patrones y categorías EN/ES).
- Añadido 404 global personalizado (`app/global-not-found.tsx`) con `noindex`.
- Redirecciones 308 de slugs antiguos de categoría:
  - `/categories/urgency-scarcity` → `/categories/urgency-and-scarcity`
  - `/es/categories/urgency-scarcity` → `/es/categories/urgency-and-scarcity`
  - `/categories/trust-authority-abuse` → `/categories/trust-and-authority-abuse`
  - `/es/categories/trust-authority-abuse` → `/es/categories/trust-and-authority-abuse`
- Sitemap reenviado en GSC; `lastmod` actualizado a 2026-12-21.
- Página pilar `/dark-patterns` y `/es/dark-patterns`: índice completo de los 46 patrones por categoría, H2 y FAQ alineados con consultas ("qué son", "tipos", "ejemplos").
- Nuevo contenido longform EN+ES en: `forced-continuity`, `nagging`, `hidden-cancellation`, `preselected-options`, `autoplay-trap`.
- Enlaces a la guía en cabecera y a guía + dataset en footer.
- Ampliadas `/about` y `/es/about`.
- Corregido "40 patrones" → 46 en metadatos y README.
- GA4: eventos nuevos `pattern_view`, `outbound_click`, `dataset_download`, `random_pattern` (solo con consentimiento). Cookie flags corregidas a `samesite=lax;secure`.

**Para interpretar los datos**
- Los eventos nuevos empezarán a aparecer en GA4 (Informes → Engagement → Eventos) a partir del 2026-12-21.
- GSC puede tardar días o semanas en rastrear e indexar los cambios; comparar siempre por fecha de rastreo, no por fecha de publicación.
- Quick wins a vigilar en GSC: `forced continuity`, `nagging dark pattern`, `roach motel`, `hidden cancellation`, `preselected options`, `autoplay trap`.
