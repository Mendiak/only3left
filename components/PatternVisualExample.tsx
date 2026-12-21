"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { Pattern } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import { localizePattern } from "@/lib/i18n";
import { SpecimenFrame } from "./visual/Helpers";
import { EthicalAlternativeVisual } from "./visual/EthicalAlternative";
import { TrapRevealer } from "@/components/TrapRevealer";

type VisualComponent = ComponentType<{ locale: Locale }>;
type VisualModule = Record<string, VisualComponent>;
type VisualModuleKey = "urgency" | "subscription" | "privacy" | "attention" | "trust";
type VisualEntry = { module: VisualModuleKey; name: string };

// Lazy module chunks: each pattern page only downloads the visual family it
// actually renders instead of every interactive specimen on the site.
const moduleLoaders: Record<VisualModuleKey, () => Promise<VisualModule>> = {
  urgency: () => import("./visual/UrgencyPricing").then((m) => m as unknown as VisualModule),
  subscription: () => import("./visual/SubscriptionInterface").then((m) => m as unknown as VisualModule),
  privacy: () => import("./visual/PrivacySocial").then((m) => m as unknown as VisualModule),
  attention: () => import("./visual/AttentionGamification").then((m) => m as unknown as VisualModule),
  trust: () => import("./visual/TrustMobile").then((m) => m as unknown as VisualModule),
};

type PatternVisualExampleProps = {
  pattern: Pattern;
  locale?: Locale;
};

const visualExamples: Record<string, VisualEntry> = {
  "fake-scarcity": { module: "urgency", name: "FakeScarcityExample" },
  "countdown-reset": { module: "urgency", name: "CountdownResetExample" },
  confirmshaming: { module: "privacy", name: "ConfirmshamingExample" },
  "roach-motel": { module: "subscription", name: "RoachMotelExample" },
  "decoy-pricing": { module: "urgency", name: "DecoyPricingExample" },
  "hidden-cancellation": { module: "subscription", name: "HiddenCancellationExample" },
  "forced-continuity": { module: "subscription", name: "ForcedContinuityExample" },
  "privacy-zuckering": { module: "privacy", name: "PrivacyZuckeringExample" },
  "social-proof-inflation": { module: "privacy", name: "SocialProofInflationExample" },
  "visual-hierarchy-manipulation": { module: "privacy", name: "VisualHierarchyExample" },
  "cookie-labyrinth": { module: "privacy", name: "CookieLabyrinthExample" },
  "infinite-scroll": { module: "attention", name: "InfiniteScrollFeed" },
  "notification-addiction": { module: "attention", name: "NotificationAddictionExample" },
  "default-bias": { module: "urgency", name: "DefaultBiasExample" },
  "preselected-options": { module: "urgency", name: "PreselectedOptionsExample" },
  "drip-pricing": { module: "urgency", name: "DripPricingExample" },
  "sneak-into-basket": { module: "urgency", name: "SneakIntoBasketExample" },
  "bait-and-switch": { module: "urgency", name: "BaitAndSwitchExample" },
  "disguised-ads": { module: "privacy", name: "DisguisedAdsExample" },
  nagging: { module: "attention", name: "NaggingExample" },
  "trick-questions": { module: "privacy", name: "TrickQuestionsExample" },
  misdirection: { module: "privacy", name: "MisdirectionExample" },
  "comparison-prevention": { module: "urgency", name: "ComparisonPreventionExample" },
  "fake-discount": { module: "urgency", name: "FakeDiscountExample" },
  "fake-activity": { module: "privacy", name: "FakeActivityExample" },
  "friend-spam": { module: "privacy", name: "FriendSpamExample" },
  "permission-priming": { module: "privacy", name: "PermissionPrimingExample" },
  "forced-registration": { module: "subscription", name: "ForcedRegistrationExample" },
  "autoplay-trap": { module: "subscription", name: "AutoplayTrapExample" },
  "streak-pressure": { module: "attention", name: "StreakPressureExample" },
  "paywall-tease": { module: "attention", name: "PaywallTeaseExample" },
  "anchored-bundling": { module: "urgency", name: "AnchoredBundlingExample" },
  "review-gating": { module: "privacy", name: "ReviewGatingExample" },
  "loyalty-lock-in": { module: "subscription", name: "LoyaltyLockInExample" },
  "scarcity-ladder": { module: "urgency", name: "ScarcityLadderExample" },
  "ai-authority-washing": { module: "trust", name: "AiAuthorityWashingExample" },
  "negative-option-billing": { module: "subscription", name: "NegativeOptionBillingExample" },
  "survey-to-sales-funnel": { module: "trust", name: "SurveyToSalesFunnelExample" },
  "visual-obstruction": { module: "trust", name: "VisualObstructionExample" },
  "like-gating": { module: "privacy", name: "LikeGateExample" },
  "validation-loop": { module: "attention", name: "ValidationLoopExample" },
  "reaction-pressure": { module: "attention", name: "ReactionPressureExample" },
  "hard-to-close": { module: "attention", name: "HardToCloseExample" },
  "live-activity-indicator": { module: "attention", name: "LiveActivityExample" },
  "social-cross-sell": { module: "privacy", name: "SocialCrossSellExample" },
  "frequently-bought-together": { module: "urgency", name: "FrequentlyBoughtTogetherExample" },
};

const ethicalExamples: Record<string, VisualEntry> = {
  "fake-scarcity": { module: "urgency", name: "FakeScarcityEthical" },
  "hard-to-close": { module: "attention", name: "HardToCloseEthical" },
  "visual-obstruction": { module: "trust", name: "VisualObstructionEthical" },
};

const specimenMinHeight: Record<string, string> = {
  "fake-scarcity": "min-h-[540px]",
  "hard-to-close": "min-h-[420px]",
  "visual-obstruction": "min-h-[500px]",
};

const ethicalNotes: Record<string, { en: string; es: string }> = {
  "fake-scarcity": {
    en: "Real inventory, the final price, and no manufactured timer.",
    es: "Inventario real, el precio final y ningún temporizador fabricado.",
  },
  "hard-to-close": {
    en: "A 44×44px close button, Escape, outside click and visible focus.",
    es: "Cierre de 44×44 px, Escape, clic fuera y foco visible.",
  },
  "visual-obstruction": {
    en: "One cancellation path, no extra layers, no retention theatre.",
    es: "Un único camino de cancelación, sin capas extra ni teatro de retención.",
  },
};

const specimenTitles: Record<string, Record<"en" | "es", string>> = {
  "fake-scarcity": { en: "Hotel booking result", es: "Resultado de reserva de hotel" },
  "countdown-reset": { en: "Flash sale checkout", es: "Compra flash" },
  confirmshaming: { en: "Exit-intent discount modal", es: "Modal de descuento al salir" },
  "roach-motel": { en: "Subscription account area", es: "Área de suscripción" },
  "decoy-pricing": { en: "SaaS pricing table", es: "Tabla de precios SaaS" },
  "hidden-cancellation": { en: "Settings navigation", es: "Navegación de ajustes" },
  "forced-continuity": { en: "Trial signup panel", es: "Panel de prueba gratuita" },
  "privacy-zuckering": { en: "Mobile onboarding permission", es: "Permiso de onboarding móvil" },
  "social-proof-inflation": { en: "Product page trust signals", es: "Señales de confianza en producto" },
  "visual-hierarchy-manipulation": { en: "Unequal consent controls", es: "Controles de consentimiento desiguales" },
  "cookie-labyrinth": { en: "Cookie consent banner", es: "Banner de cookies" },
  "infinite-scroll": { en: "Instagram-like feed", es: "Feed estilo Instagram" },
  "notification-addiction": { en: "Mobile notification grid", es: "Cuadrícula de notificaciones" },
  "default-bias": { en: "Checkout defaults", es: "Opciones por defecto en checkout" },
  "preselected-options": { en: "Travel checkout extras", es: "Extras en reserva de viaje" },
  "drip-pricing": { en: "Ticket checkout with late fees", es: "Compra de entradas con tasas ocultas" },
  "sneak-into-basket": { en: "Cart with inserted add-on", es: "Carrito con extra añadido" },
  "bait-and-switch": { en: "Download page switch", es: "Página de descarga con cambio" },
  "disguised-ads": { en: "Search results with native ad", es: "Resultados con anuncio nativo" },
  nagging: { en: "Repeated mobile prompt", es: "Notificación repetitiva" },
  "trick-questions": { en: "Marketing consent form", es: "Formulario de consentimiento" },
  misdirection: { en: "Promotion with buried terms", es: "Promoción con condiciones ocultas" },
  "comparison-prevention": { en: "Hard-to-compare plans", es: "Planes difíciles de comparar" },
  "fake-discount": { en: "Inflated reference price", es: "Precio de referencia inflado" },
  "fake-activity": { en: "Live purchase notifications", es: "Notificaciones de compras en vivo" },
  "friend-spam": { en: "Contact import invitation", es: "Invitación de importación de contactos" },
  "permission-priming": { en: "Pre-permission prompt", es: "Aviso previo al permiso" },
  "forced-registration": { en: "Guest checkout blocked", es: "Checkout de invitado bloqueado" },
  "autoplay-trap": { en: "Video autoplay queue", es: "Cola de reproducción automática" },
  "streak-pressure": { en: "Habit streak screen", es: "Pantalla de racha" },
  "paywall-tease": { en: "Article paywall tease", es: "Cebo de muro de pago" },
  "anchored-bundling": { en: "Bundle pricing anchor", es: "Anclaje de precio en bundle" },
  "review-gating": { en: "Filtered review flow", es: "Flujo de reseñas filtrado" },
  "loyalty-lock-in": { en: "Rewards balance", es: "Saldo de recompensas" },
  "scarcity-ladder": { en: "Stacked pressure badges", es: "Insignias de presión apiladas" },
  "ai-authority-washing": { en: "AI-recommended upsell", es: "Upsell recomendado por IA" },
  "negative-option-billing": { en: "Renewal by default", es: "Renovación automática" },
  "survey-to-sales-funnel": { en: "Quiz result sales funnel", es: "Embudo de venta por cuestionario" },
  "visual-obstruction": { en: "Obstructed mobile page", es: "Página móvil obstruida" },
  "like-gating": { en: "Content locked behind a like", es: "Contenido bloqueado tras un like" },
  "validation-loop": { en: "Like notification feed", es: "Feed de notificaciones de likes" },
  "reaction-pressure": { en: "Emotional engagement bait", es: "Señuelo emocional de engagement" },
  "hard-to-close": { en: "Newsletter popup with tiny close target", es: "Popup con botón de cierre minúsculo" },
  "live-activity-indicator": { en: "Live activity feed on a hotel listing", es: "Feed de actividad en vivo en hotel" },
  "social-cross-sell": { en: "Cross-sell with fake social proof", es: "Cross-sell con prueba social falsa" },
  "frequently-bought-together": { en: "Pre-selected bundle widget", es: "Widget de lote preseleccionado" },
};

export function PatternVisualExample({ pattern, locale = "en" }: PatternVisualExampleProps) {
  const [showEthical, setShowEthical] = useState(false);
  const [loadedModules, setLoadedModules] = useState<Partial<Record<VisualModuleKey, VisualModule>>>({});
  const example = visualExamples[pattern.slug];
  const ethical = ethicalExamples[pattern.slug];
  const moduleKey = example?.module;
  const title = specimenTitles[pattern.slug] || { en: "Interface specimen", es: "Espécimen de interfaz" };
  const frameTitle = locale === "en" ? title.en : title.es;
  const minHeight = specimenMinHeight[pattern.slug] ?? "";
  const ethicalNote = ethicalNotes[pattern.slug];

  useEffect(() => {
    if (!moduleKey || loadedModules[moduleKey]) return;
    let active = true;
    moduleLoaders[moduleKey]().then((mod) => {
      if (active) setLoadedModules((previous) => ({ ...previous, [moduleKey]: mod }));
    });
    return () => {
      active = false;
    };
  }, [moduleKey, loadedModules]);

  const loadedModule = moduleKey ? loadedModules[moduleKey] : undefined;
  const Example = example && loadedModule ? loadedModule[example.name] : undefined;
  const EthicalExample = ethical && loadedModule ? loadedModule[ethical.name] : undefined;

  if (!example) {
    return (
      <SpecimenFrame title={frameTitle} locale={locale}>
        <p className="text-muted">{localizePattern(pattern, locale as Locale).summary}</p>
      </SpecimenFrame>
    );
  }

  if (!Example) {
    return (
      <SpecimenFrame title={frameTitle} locale={locale} minHeight={minHeight}>
        <p className="text-muted">
          {locale === "es" ? "Cargando espécimen interactivo…" : "Loading interactive specimen…"}
        </p>
      </SpecimenFrame>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setShowEthical(false)}
          aria-pressed={!showEthical}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
            !showEthical ? "bg-accent text-ink" : "border border-white/10 text-muted hover:border-accent/50"
          }`}
        >
          {locale === "es" ? "Patrón oscuro" : "Dark pattern"}
        </button>
        <button
          type="button"
          onClick={() => setShowEthical(true)}
          aria-pressed={showEthical}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition focus-visible:outline focus-visible:outline-1 focus-visible:outline-emerald-400 ${
            showEthical ? "bg-emerald-500 text-ink" : "border border-white/10 text-muted hover:border-emerald-500/50"
          }`}
        >
          {locale === "es" ? "Alternativa ética" : "Ethical alternative"}
        </button>
      </div>

      {showEthical ? (
        <div className="space-y-3">
          <SpecimenFrame title={frameTitle} locale={locale} tone="ethical" minHeight={EthicalExample ? minHeight : ""}>
            {EthicalExample ? <EthicalExample locale={locale} /> : <EthicalAlternativeVisual slug={pattern.slug} locale={locale} />}
          </SpecimenFrame>
          <div className="border border-emerald-400/20 bg-emerald-400/5 p-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-400/80">
              {locale === "es" ? "Misma tarea, sin presión" : "Same task, no pressure"}
            </p>
            <p className="mt-2 text-sm leading-6 text-emerald-100/80">
              {ethicalNote
                ? locale === "es"
                  ? ethicalNote.es
                  : ethicalNote.en
                : localizePattern(pattern, locale as Locale).ethicalAlternative}
            </p>
          </div>
        </div>
      ) : (
        <TrapRevealer slug={pattern.slug} locale={locale}>
          <SpecimenFrame title={frameTitle} locale={locale} minHeight={minHeight}>
            <Example locale={locale} />
          </SpecimenFrame>
        </TrapRevealer>
      )}
    </div>
  );
}
