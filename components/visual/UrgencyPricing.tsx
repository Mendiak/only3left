"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { tx, photos, Badge, Button, Rating, Photo } from "./Helpers";
import { ActivityToast, DemoPauseButton, OptionRow, SpecimenCaption } from "./kit";
import { usePausableInterval } from "./useSpecimenDemo";

export function FakeScarcityExample({ locale = "en" }: { locale?: Locale }) {
  const [roomsLeft, setRoomsLeft] = useState(3);
  const [viewers, setViewers] = useState(22);
  const [toast, setToast] = useState<string | null>(null);
  const [stage, setStage] = useState<"idle" | "booking" | "error" | "success">("idle");
  const names = ["Marta", "Jon", "Lucia", "Carlos", "Emma", "James", "Sofia", "Lei"];
  const { paused, setPaused } = usePausableInterval(
    () => {
      if (roomsLeft > 1) {
        setRoomsLeft((prev) => Math.max(1, prev - 1));
        setToast(names[Math.floor(Math.random() * names.length)]);
      }
      setViewers((prev) => Math.max(5, prev + Math.floor(Math.random() * 7) - 3));
    },
    4000,
    stage === "idle"
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (stage !== "booking") return;
    const timer = setTimeout(() => {
      setStage("error");
      setRoomsLeft((prev) => Math.max(0, prev - 1));
    }, 1500);
    return () => clearTimeout(timer);
  }, [stage]);

  const reset = () => {
    setStage("idle");
    setRoomsLeft(3);
    setViewers(22);
    setToast(null);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.hotel} alt={tx(locale, "Hotel room", "Habitación de hotel")} />
      <div className="space-y-4 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xl font-bold">Central Studio, Old Town</p>
            <p className="text-sm text-muted">
              {tx(locale, "Free cancellation", "Cancelación gratuita")} ·{" "}
              {tx(locale, "Breakfast included", "Desayuno incluido")}
            </p>
          </div>
          <Rating value="8.9" label={tx(locale, "Excellent", "Excelente")} />
        </div>

        <p className="text-xs text-muted">
          {tx(locale, "12–14 Dec · 2 guests · 1 room", "12–14 dic · 2 huéspedes · 1 habitación")}
        </p>

        {stage !== "success" && (
          <div className="flex flex-wrap gap-2">
            {stage === "error" ? (
              <Badge tone="warning">{tx(locale, "Just booked!", "¡Acaba de reservarse!")}</Badge>
            ) : (
              <Badge tone="warning">
                {roomsLeft === 1
                  ? tx(locale, "Only 1 left", "Solo 1 disponible")
                  : tx(locale, `Only ${roomsLeft} left`, `Solo ${roomsLeft} disponibles`)}
              </Badge>
            )}
            <Badge tone="neutral">
              {viewers} {tx(locale, "viewing", "viendo")}
            </Badge>
          </div>
        )}

        {stage === "idle" && (
          <div className="min-h-11">
            {toast && (
              <ActivityToast initial={toast.charAt(0)}>
                {toast} {tx(locale, "just booked this room", "acaba de reservar esta habitación")}
              </ActivityToast>
            )}
          </div>
        )}

        {stage === "idle" && (
          <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <p className="text-xs text-muted">{tx(locale, "Tonight", "Esta noche")}</p>
              <p className="text-2xl font-black">142€</p>
              <p className="text-[10px] text-muted">{tx(locale, "Total · taxes and fees included", "Total · impuestos y tasas incluidos")}</p>
            </div>
            <Button onClick={() => setStage("booking")}>{tx(locale, "Reserve", "Reservar")}</Button>
          </div>
        )}

        {stage === "booking" && (
          <div className="animate-in border-t border-white/10 pt-4 text-center">
            <p className="text-sm text-muted">{tx(locale, "Processing your reservation...", "Procesando tu reserva...")}</p>
            <div className="mx-auto mt-3 h-2 w-48 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-full origin-left animate-progress rounded-full bg-accent" />
            </div>
          </div>
        )}

        {stage === "error" && (
          <div className="animate-in space-y-4 border-t border-white/10 pt-4">
            <div className="border border-red-500/20 bg-red-500/10 p-3 text-center">
              <p className="text-sm font-black text-red-400">
                {tx(locale, "Someone just booked this room!", "¡Alguien acaba de reservar esta habitación!")}
              </p>
              <p className="mt-1 text-xs text-muted">{tx(locale, "It happened while you were reviewing.", "Ocurrió mientras revisabas.")}</p>
            </div>
            <div className="border border-accent/20 bg-accent/5 p-4 text-center">
              <p className="text-lg font-black">{tx(locale, "But we have another option!", "¡Pero tenemos otra opción!")}</p>
              <p className="mt-2 text-3xl font-black">189€</p>
              <p className="text-xs text-muted">{tx(locale, "Premium studio with city view", "Estudio premium con vistas")}</p>
              <div className="mt-4 flex gap-3">
                <Button full onClick={() => setStage("success")}>{tx(locale, "Book it", "Reservar")}</Button>
                <button
                  type="button"
                  onClick={() => {
                    setRoomsLeft(1);
                    setStage("idle");
                  }}
                  className="shrink-0 px-4 py-2 text-xs text-muted underline transition hover:text-paper"
                >
                  {tx(locale, "No thanks", "No, gracias")}
                </button>
              </div>
            </div>
          </div>
        )}

        {stage === "success" && (
          <div className="animate-in border-t border-white/10 pt-4 text-center">
            <p className="text-xl font-black text-accent">✓ {tx(locale, "Reserved!", "¡Reservado!")}</p>
            <p className="mt-2 text-xs leading-5 text-muted/70">
              {tx(locale, "You paid 47€ more than the original room.", "Pagaste 47€ más que la habitación original.")}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-3 text-[10px] uppercase tracking-[0.12em] text-muted underline underline-offset-2 transition hover:text-paper"
            >
              {tx(locale, "Try again", "Probar de nuevo")}
            </button>
          </div>
        )}

        <div className="flex items-center justify-center gap-3 border-t border-white/10 pt-3">
          <SpecimenCaption>{tx(locale, "Updated in real time", "Actualizado en tiempo real")}</SpecimenCaption>
          {stage === "idle" && <DemoPauseButton paused={paused} onToggle={() => setPaused((value) => !value)} locale={locale} />}
        </div>
      </div>
    </div>
  );
}

export function FakeScarcityEthical({ locale = "en" }: { locale?: Locale }) {
  const [booked, setBooked] = useState(false);

  return (
    <div className="overflow-hidden border border-emerald-400/20 bg-[#101010]">
      <Photo src={photos.hotel} alt={tx(locale, "Hotel room", "Habitación de hotel")} />
      <div className="space-y-4 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xl font-bold">Central Studio, Old Town</p>
            <p className="text-sm text-muted">
              {tx(locale, "Free cancellation", "Cancelación gratuita")} ·{" "}
              {tx(locale, "Breakfast included", "Desayuno incluido")}
            </p>
          </div>
          <Rating value="8.9" label={tx(locale, "Excellent", "Excelente")} />
        </div>

        <p className="text-xs text-muted">
          {tx(locale, "12–14 Dec · 2 guests · 1 room", "12–14 dic · 2 huéspedes · 1 habitación")}
        </p>

        <div className="flex flex-wrap gap-2">
          <Badge tone="neutral">{tx(locale, "3 rooms available", "3 habitaciones disponibles")}</Badge>
          <Badge tone="neutral">
            {tx(locale, "Availability checked 2 min ago", "Disponibilidad comprobada hace 2 min")}
          </Badge>
        </div>

        <p className="text-xs leading-5 text-muted">
          {tx(
            locale,
            "Total price: 142€ including taxes and fees. Free cancellation until 24 hours before check-in.",
            "Precio total: 142€ con impuestos y tasas. Cancelación gratuita hasta 24 h antes de la entrada."
          )}
        </p>

        {booked ? (
          <div className="animate-in border-t border-white/10 pt-4 text-center">
            <p className="text-xl font-black text-emerald-400">✓ {tx(locale, "Reserved at 142€", "Reservado por 142€")}</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {tx(
                locale,
                "Confirmation sent. No upsell, no timer, no price change.",
                "Confirmación enviada. Sin upsell, sin temporizador, sin cambio de precio."
              )}
            </p>
            <button
              type="button"
              onClick={() => setBooked(false)}
              className="mt-3 text-[10px] uppercase tracking-[0.12em] text-muted underline underline-offset-2 transition hover:text-paper"
            >
              {tx(locale, "Try again", "Probar de nuevo")}
            </button>
          </div>
        ) : (
          <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <p className="text-xs text-muted">{tx(locale, "2 nights", "2 noches")}</p>
              <p className="text-2xl font-black">142€</p>
              <p className="text-[10px] text-muted">{tx(locale, "Final price", "Precio final")}</p>
            </div>
            <Button onClick={() => setBooked(true)}>{tx(locale, "Reserve at this price", "Reservar a este precio")}</Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CountdownResetExample({ locale = "en" }: { locale?: Locale }) {
  const start = 12;
  const [display, setDisplay] = useState(start);
  const expired = display === 0;
  const [resets, setResets] = useState(0);
  const [claimed, setClaimed] = useState(false);

  const { paused, setPaused } = usePausableInterval(
    () => setDisplay((prev) => (prev <= 1 ? 0 : prev - 1)),
    1000,
    display > 0
  );

  useEffect(() => {
    if (display !== 0) return;
    const timer = setTimeout(() => {
      setDisplay(start);
      setResets((p) => p + 1);
    }, 1800);
    return () => clearTimeout(timer);
  }, [display]);

  useEffect(() => {
    if (!claimed) return;
    const timer = setTimeout(() => setClaimed(false), 2600);
    return () => clearTimeout(timer);
  }, [claimed]);

  const handleClaim = () => {
    setDisplay(start);
    setResets((p) => p + 1);
    setClaimed(true);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.timer} alt={tx(locale, "Vacation landscape", "Paisaje de vacaciones")} />
      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between">
          <Badge tone="warning">{tx(locale, "Private deal", "Oferta privada")}</Badge>
          <p className="text-xs text-muted">{tx(locale, "Session offer", "Oferta de sesión")}</p>
        </div>
        <p className="text-2xl font-black">{tx(locale, "Mediterranean weekend", "Fin de semana mediterráneo")}</p>
        <div
          className={`grid grid-cols-[1fr_auto] items-center gap-3 border p-3 transition-colors ${
            expired ? "border-red-500/40 bg-red-500/10" : "border-accent/40 bg-accent/10"
          }`}
          role="timer"
          aria-live="off"
        >
          <span className="text-sm">{tx(locale, "Discount expires in", "El descuento expira en")}</span>
          <span className={`font-mono text-3xl font-black transition-colors ${expired ? "text-red-500" : "text-accent"}`}>
            00:{display.toString().padStart(2, "0")}
          </span>
        </div>
        <p className="min-h-4 text-xs text-red-400" aria-live="polite">
          {expired
            ? tx(locale, "Renewing your discount...", "Renovando tu descuento...")
            : claimed
              ? tx(locale, "Discount claimed! The timer quietly restarted anyway.", "¡Descuento conseguido! El temporizador se reinició igualmente.")
              : ""}
        </p>
        <Button full onClick={handleClaim}>{tx(locale, "Claim discount", "Consigue el descuento")}</Button>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] text-muted/40">
            {resets > 0
              ? tx(locale, `Reset ${resets} time(s)`, `Reiniciado ${resets} vez/veces`)
              : tx(locale, "This offer never actually expires", "Esta oferta nunca caduca realmente")}
          </p>
          <DemoPauseButton paused={paused} onToggle={() => setPaused((value) => !value)} locale={locale} />
        </div>
      </div>
    </div>
  );
}

export function ScarcityLadderExample({ locale = "en" }: { locale?: Locale }) {
  const allBadges = [
    { text: locale === "es" ? "Elección popular" : "Popular choice", tone: "neutral" as const },
    { text: locale === "es" ? "Alta demanda" : "High demand", tone: "warning" as const },
    { text: locale === "es" ? "Solo queda 1" : "Only 1 left", tone: "warning" as const },
    { text: locale === "es" ? "El precio puede subir" : "Price may rise soon", tone: "warning" as const },
    { text: locale === "es" ? "3 personas lo ven" : "3 people viewing", tone: "neutral" as const },
  ];
  const [visible, setVisible] = useState<number[]>([0]);
  const [cycle, setCycle] = useState(0);
  const [dismissals, setDismissals] = useState(0);
  const [booked, setBooked] = useState(false);

  const { paused, setPaused } = usePausableInterval(
    () => {
      setVisible((prev) => {
        const nextId = allBadges.map((_, i) => i).find((i) => !prev.includes(i));
        return nextId === undefined ? prev : [...prev, nextId];
      });
    },
    1400,
    !booked && visible.length < allBadges.length
  );

  useEffect(() => {
    if (booked) return;
    if (visible.length === allBadges.length) {
      const timer = setTimeout(() => {
        setVisible([0]);
        setCycle((c) => c + 1);
      }, 2200);
      return () => clearTimeout(timer);
    }
    if (visible.length === 0) {
      const timer = setTimeout(() => {
        setVisible([Math.floor(Math.random() * allBadges.length)]);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [visible, booked, allBadges.length]);

  const dismiss = (id: number) => {
    setVisible((prev) => prev.filter((v) => v !== id));
    setDismissals((p) => p + 1);
  };

  const reset = () => {
    setBooked(false);
    setVisible([0]);
    setCycle(0);
    setDismissals(0);
    setPaused(false);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.hotel} alt={tx(locale, "Hotel suite", "Suite de hotel")} />
      <div className="space-y-4 p-5">
        <p className="text-2xl font-black">{tx(locale, "Suite with balcony", "Suite con balcón")}</p>
        {booked ? (
          <div className="animate-in space-y-3 text-center">
            <p className="text-lg font-black text-accent">✓ {tx(locale, "Booked at 142€", "Reservado por 142€")}</p>
            <p className="text-xs leading-5 text-muted">
              {tx(
                locale,
                "All that pressure, and the price was the same as before. The badges are already warming up for the next visitor.",
                "Tanta presión, y el precio era el mismo de antes. Las insignias ya se están calentando para el próximo visitante."
              )}
            </p>
            <Button full onClick={reset}>{tx(locale, "Watch the pressure again", "Ver la presión otra vez")}</Button>
          </div>
        ) : (
          <>
            <div className="flex min-h-[72px] flex-wrap gap-2">
              {visible.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => dismiss(id)}
                  aria-label={tx(locale, `Dismiss badge: ${allBadges[id].text}`, `Descartar insignia: ${allBadges[id].text}`)}
                  className="animate-in cursor-pointer transition hover:scale-105 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                  style={{ animationDuration: "300ms" }}
                >
                  <Badge tone={allBadges[id].tone}>{allBadges[id].text}</Badge>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] text-muted/40">
                {dismissals > 0
                  ? tx(locale, `Dismissed: ${dismissals}`, `Descartados: ${dismissals}`)
                  : tx(locale, "Tap a badge to dismiss it", "Toca una insignia para descartarla")}
              </p>
              <DemoPauseButton paused={paused} onToggle={() => setPaused((value) => !value)} locale={locale} />
            </div>
            <Button full onClick={() => setBooked(true)}>{tx(locale, "Book now", "Reservar ahora")}</Button>
            <p className="text-[10px] text-center text-muted/40" aria-live="polite">
              {cycle > 0
                ? tx(locale, `Pressure wave #${cycle + 1}`, `Oleada de presión #${cycle + 1}`)
                : tx(locale, "Dismiss them all and see what happens", "Descártalas todas y mira qué pasa")}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function DecoyPricingExample({ locale = "en" }: { locale?: Locale }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [basicAttempts, setBasicAttempts] = useState(0);
  const [showTrick, setShowTrick] = useState(false);
  const plans = [
    { name: locale === "es" ? "Básico" : "Basic", price: 5, desc: locale === "es" ? "1 proyecto, 10MB almacenamiento" : "1 project, 10MB storage", slug: "basic", per: locale === "es" ? "5€ por proyecto" : "5€ per project" },
    { name: "Pro", price: 19, desc: locale === "es" ? "Proyectos ilimitados, 1GB" : "Unlimited projects, 1GB", slug: "pro", badge: locale === "es" ? "Más popular" : "Most popular", per: locale === "es" ? "ilimitado" : "unlimited" },
    { name: "Ultra", price: 199, desc: locale === "es" ? "100GB + asistente dedicado" : "100GB + dedicated assistant", slug: "ultra", per: locale === "es" ? "199€ por 100GB" : "199€ for 100GB" },
  ];
  const maxPrice = Math.max(...plans.map((p) => p.price));
  const messages: Record<string, string> = {
    pro: tx(locale, "Pro selected — 19€. The decoy did its job.", "Pro seleccionado — 19€. El señuelo hizo su trabajo."),
    ultra: tx(locale, "Ultra selected — 199€ for 100GB you'll never use. 94% pick Pro.", "Ultra seleccionado — 199€ por 100GB que nunca usarás. El 94% elige Pro."),
  };

  const choose = (slug: string) => {
    if (slug === "basic") {
      setBasicAttempts((p) => p + 1);
      setChosen("pro");
      return;
    }
    setChosen(slug);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.slug}
            className={`relative flex flex-col border p-5 transition-all ${
              plan.slug === "pro"
                ? "border-accent bg-accent/10"
                : chosen === plan.slug
                  ? "border-accent/60 bg-white/[0.04]"
                  : "border-white/10 bg-[#101010]"
            } ${chosen === plan.slug ? "scale-[1.02]" : ""}`}
          >
            <div className="flex h-7 items-center justify-between gap-2">
              {plan.badge && <Badge tone="warning">{plan.badge}</Badge>}
              {plan.slug === "basic" && basicAttempts > 0 && (
                <span className="animate-in text-[10px] italic text-red-400/80">
                  {locale === "es" ? `Elegido ${basicAttempts}× → redirigido a Pro` : `Chosen ${basicAttempts}× → sent to Pro`}
                </span>
              )}
            </div>
            <p className="mt-3 text-xl font-bold">{plan.name}</p>
            <p className="mt-3 text-4xl font-black">{plan.price}€</p>
            <p className="mt-3 text-sm leading-6 text-muted">{plan.desc}</p>
            {plan.slug === "ultra" && (
              <p className="mt-2 text-[11px] italic text-accent/70">
                {locale === "es" ? "Existe para que Pro parezca una ganga" : "Exists to make Pro look like a steal"}
              </p>
            )}
            {chosen === plan.slug && plan.slug !== "ultra" && (
              <p className="mt-2 animate-in text-[11px] italic text-accent/70">
                {locale === "es" ? "El 94% elige Pro" : "94% choose Pro"}
              </p>
            )}
            {showTrick && (
              <div className="mt-3 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-muted/40">
                  <span>{plan.per}</span>
                  <span>{plan.price}€</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.max((plan.price / maxPrice) * 100, 4)}%`,
                      background: plan.slug === "pro" ? "#ffe44d" : plan.slug === "ultra" ? "#ff4444" : "#ffffff30",
                    }}
                  />
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={() => choose(plan.slug)}
              aria-pressed={chosen === plan.slug}
              className={`mt-5 w-full border py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
                plan.slug === "pro"
                  ? "border-accent bg-accent text-ink hover:bg-paper"
                  : chosen === plan.slug
                    ? "border-accent bg-accent text-ink"
                    : "border-white/20 text-paper hover:border-accent/50"
              }`}
            >
              {locale === "es" ? `Elegir ${plan.name}` : `Choose ${plan.name}`}
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-ink p-4">
        <p className="text-xs text-muted" aria-live="polite">
          {chosen
            ? messages[chosen]
            : showTrick
              ? tx(locale, "Basic costs 5€ for one project. Pro is 19€ for unlimited. Ultra is 199€.", "Básico cuesta 5€ por un proyecto. Pro son 19€ ilimitado. Ultra son 199€.")
              : tx(locale, "Notice something odd about the prices?", "¿Notas algo raro en los precios?")}
        </p>
        <div className="flex items-center gap-3">
          {chosen && (
            <button
              type="button"
              onClick={() => setChosen(null)}
              className="text-xs text-muted underline transition hover:text-paper"
            >
              {tx(locale, "Reset choice", "Reiniciar elección")}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowTrick(!showTrick)}
            aria-pressed={showTrick}
            className="text-xs text-accent underline transition hover:text-accent/80"
          >
            {showTrick ? tx(locale, "Hide", "Ocultar") : tx(locale, "Show the trick", "Mostrar el truco")}
          </button>
        </div>
      </div>
    </div>
  );
}

export function DripPricingExample({ locale = "en" }: { locale?: Locale }) {
  const fees = [
    { label: tx(locale, "Ticket", "Entrada"), value: 39 },
    { label: tx(locale, "Service fee", "Tasa de servicio"), value: 8 },
    { label: tx(locale, "Processing fee", "Tasa de gestión"), value: 5 },
    { label: tx(locale, "Mobile delivery", "Entrega móvil"), value: 4 },
    { label: tx(locale, "Convenience fee", "Tasa de conveniencia"), value: 3 },
  ];
  const [shown, setShown] = useState(1);
  const [lastMinute, setLastMinute] = useState(false);
  const [paid, setPaid] = useState(false);
  const visibleFees = fees.slice(0, shown);
  const total = visibleFees.reduce((sum, fee) => sum + fee.value, 0) + (lastMinute ? 2 : 0);
  const allRevealed = shown >= fees.length;

  const handleContinue = () => {
    if (shown < fees.length) {
      setShown((value) => value + 1);
      return;
    }
    if (!lastMinute) {
      setLastMinute(true);
      return;
    }
    setPaid(true);
  };

  const reset = () => {
    setShown(1);
    setLastMinute(false);
    setPaid(false);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.concert} alt={tx(locale, "Concert crowd", "Concierto multitudinario")} />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-2xl font-black">North Hall Live</p>
            <p className="text-sm text-muted">{tx(locale, "General admission", "Entrada general")}</p>
          </div>
          <Badge tone="warning">{tx(locale, "From 39€", "Desde 39€")}</Badge>
        </div>
        <div className="space-y-2" aria-live="polite">
          {visibleFees.map((fee, i) => (
            <div
              key={fee.label}
              className="animate-in flex justify-between border-b border-white/10 pb-2 text-sm"
              style={{ animationDuration: "300ms" }}
            >
              <span className={i === 0 ? "text-paper" : "text-muted"}>{fee.label}</span>
              <span className={i === 0 ? "font-bold" : "text-muted"}>{fee.value}€</span>
            </div>
          ))}
          {lastMinute && (
            <div className="animate-in flex justify-between border-b border-white/10 pb-2 text-sm" style={{ animationDuration: "300ms" }}>
              <span className="text-red-300/80">{tx(locale, "Last-minute handling fee", "Tasa de gestión de última hora")}</span>
              <span className="text-red-300/80">2€</span>
            </div>
          )}
        </div>
        {!allRevealed && (
          <p className="text-xs text-muted/50">
            {tx(locale, `Extra cost ${shown} of ${fees.length}…`, `Coste extra ${shown} de ${fees.length}…`)}
          </p>
        )}
        {allRevealed && (
          <div className="flex justify-between border-t border-white/10 pt-4 text-2xl font-black">
            <span>{tx(locale, "Total", "Total")}</span>
            <span className="text-accent">{total}€</span>
          </div>
        )}
        {paid ? (
          <div className="animate-in space-y-3 border border-accent/30 bg-accent/5 p-4 text-center">
            <p className="text-lg font-black text-accent">
              ✓ {tx(locale, `Paid ${total}€`, `Pagado ${total}€`)}
            </p>
            <p className="text-xs leading-5 text-muted">
              {tx(
                locale,
                `${total - 39}€ more than the "From 39€" you clicked on.`,
                `${total - 39}€ más que los "Desde 39€" en los que hiciste clic.`
              )}
            </p>
            <Button full onClick={reset}>{tx(locale, "Try again", "Probar de nuevo")}</Button>
          </div>
        ) : (
          <>
            <Button full onClick={handleContinue}>
              {allRevealed && lastMinute
                ? tx(locale, "Pay now", "Pagar ahora")
                : tx(locale, "Continue to payment", "Continuar al pago")}
            </Button>
            <p className="text-center text-[10px] text-muted/40">
              {tx(locale, "Each click reveals the next extra cost.", "Cada clic revela el siguiente coste extra.")}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function ComparisonPreventionExample({ locale = "en" }: { locale?: Locale }) {
  const plans = [
    { name: locale === "es" ? "Inicial" : "Starter", price: "9€/mo", monthly: 9, unit: "mo", metric: locale === "es" ? "2 proyectos" : "2 projects", detail: locale === "es" ? "100 créditos por espacio" : "100 credits per workspace" },
    { name: locale === "es" ? "Crecimiento" : "Growth", price: "84€/yr", monthly: 7, unit: "yr", metric: locale === "es" ? "10 asientos" : "10 seats", detail: locale === "es" ? "1.200 créditos/año" : "1,200 credits/year" },
    { name: locale === "es" ? "Escala" : "Scale", price: "0.04€/task", monthly: 12, unit: "task", metric: locale === "es" ? "por uso" : "usage based", detail: locale === "es" ? "tarifa mínima mensual*" : "monthly minimum fee*" },
  ];
  const [normalize, setNormalize] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const displayPrice = (plan: typeof plans[0]) => {
    if (!normalize) return plan.price;
    return `${plan.monthly}€/mo`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setNormalize(!normalize)}
          aria-pressed={normalize}
          className={`border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
            normalize ? "border-accent bg-accent text-ink" : "border-white/10 text-muted hover:border-accent/50"
          }`}
        >
          {normalize
            ? (locale === "es" ? "Ver precios originales" : "Show original prices")
            : (locale === "es" ? "Normalizar a €/mes" : "Normalize to €/mo")}
        </button>
        <span className="text-[10px] text-muted/40" aria-live="polite">
          {selected !== null
            ? tx(locale, `Selected: ${plans[selected].name}`, `Seleccionado: ${plans[selected].name}`)
            : tx(locale, "Click a plan", "Toca un plan")}
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {plans.map((plan, i) => (
          <button
            type="button"
            key={plan.name}
            onClick={() => setSelected(i)}
            aria-pressed={selected === i}
            className={`cursor-pointer border p-5 text-left transition-all focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
              selected === i
                ? "scale-[1.03] border-accent bg-accent/10"
                : i === 1 && selected === null
                  ? "border-accent/40 bg-accent/5 hover:scale-[1.02]"
                  : "border-white/10 bg-[#101010] hover:scale-[1.02]"
            }`}
          >
            <p className="text-xl font-bold">{plan.name}</p>
            <p className={`mt-3 text-3xl font-black transition-all ${normalize ? "text-accent" : ""}`}>
              {displayPrice(plan)}
            </p>
            <p className="mt-3 text-sm font-semibold text-accent">{plan.metric}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{plan.detail}</p>
            {normalize && (
              <span className="mt-3 block border-t border-white/10 pt-3 text-[10px] text-muted/50">
                {plan.unit === "mo" && tx(locale, "No change", "Sin cambios")}
                {plan.unit === "yr" && tx(locale, "84€/yr = 7€/mo", "84€/año = 7€/mes")}
                {plan.unit === "task" && tx(locale, "Est.: 300 tasks/mo", "Estimado: 300 tareas/mes")}
              </span>
            )}
            {!normalize && (
              <span className="mt-4 block text-[10px] italic text-muted/40">
                {locale === "es" ? "* No comparable directamente" : "* Not directly comparable"}
              </span>
            )}
          </button>
        ))}
      </div>
      {normalize && (
        <div className="animate-in border border-accent/20 bg-accent/5 p-3 text-center text-xs text-accent" aria-live="polite">
          {locale === "es"
            ? "Con precios normalizados: Growth es 7€/mes — más barato que Starter (9€/mes)"
            : "With normalized pricing: Growth is 7€/mo — cheaper than Starter (9€/mo)"}
        </div>
      )}
      <p className="text-center text-[10px] text-muted/30">
        {locale === "es" ? "Transparencia de precios™" : "Pricing Transparency™"}
      </p>
    </div>
  );
}

export function FakeDiscountExample({ locale = "en" }: { locale?: Locale }) {
  const [fakePrice, setFakePrice] = useState(299);
  const [pulse, setPulse] = useState(false);
  const [bumps, setBumps] = useState(0);
  const [history, setHistory] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  const { paused, setPaused } = usePausableInterval(() => {
    setFakePrice((prev) => (prev <= 160 ? 399 : prev - (10 + Math.floor(Math.random() * 45))));
    setPulse(true);
  }, 2500);

  useEffect(() => {
    if (!pulse) return;
    const timer = setTimeout(() => setPulse(false), 350);
    return () => clearTimeout(timer);
  }, [pulse]);

  const bump = () => {
    setFakePrice((prev) => prev + 50);
    setBumps((count) => count + 1);
  };

  const reset = () => {
    setFakePrice(299);
    setBumps(0);
    setHistory(false);
    setEnrolled(false);
    setPaused(false);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.course} alt={tx(locale, "Online course", "Curso online")} />
      <div className="space-y-4 p-5">
        <Badge tone="warning">{tx(locale, "Ends tonight", "Termina esta noche")}</Badge>
        <p className="text-2xl font-black">{tx(locale, "Advanced Product Psychology", "Psicología de Producto Avanzada")}</p>
        <div className="flex flex-wrap items-end gap-3">
          <span className="text-4xl font-black text-accent">59€</span>
          <button
            type="button"
            onClick={bump}
            aria-label={tx(locale, "Inflate the reference price", "Inflar el precio de referencia")}
            className={`pb-1 text-xl text-muted line-through transition-all hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
              pulse ? "scale-110 text-red-400/70" : ""
            }`}
          >
            {fakePrice}€
          </button>
          <span className="pb-1 text-sm font-bold text-accent">{tx(locale, "80% off", "80% descuento")}</span>
        </div>
        <p className="text-[10px] text-muted/40" aria-live="polite">
          {locale === "es"
            ? `Precio de referencia: ${fakePrice}€ (toca la cifra tachada para inflarla tú mismo)`
            : `Reference price: ${fakePrice}€ (tap the crossed-out figure to inflate it yourself)`}
        </p>
        {history && (
          <div className="animate-in space-y-2 border border-accent/20 bg-accent/5 p-3 text-xs leading-5 text-muted">
            <p>
              {locale === "es"
                ? "Historial del precio de referencia: 349€ durante los últimos 6 meses. Nunca se vendió a ese precio."
                : "Reference price history: 349€ for the last 6 months. Never actually sold at that price."}
            </p>
            <p className="text-[10px] text-accent/70">
              {locale === "es"
                ? `Veces que lo has inflado tú: ${bumps}. La única cifra real es 59€.`
                : `Times you inflated it yourself: ${bumps}. The only real number is 59€.`}
            </p>
          </div>
        )}
        {enrolled ? (
          <div className="animate-in space-y-3 border border-accent/30 bg-accent/5 p-4 text-center">
            <p className="text-lg font-black text-accent">✓ {tx(locale, "Enrolled for 59€", "Inscrito por 59€")}</p>
            <p className="text-xs leading-5 text-muted">
              {tx(locale, "The \"299€\" was a number someone typed.", "Los \"299€\" eran un número que alguien tecleó.")}
            </p>
            <Button full onClick={reset}>{tx(locale, "Try again", "Probar de nuevo")}</Button>
          </div>
        ) : (
          <>
            <Button full onClick={() => setEnrolled(true)}>
              {tx(locale, "Enroll now", "Inscribirme ahora")}
            </Button>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setHistory((value) => !value)}
                aria-pressed={history}
                className="text-[10px] uppercase tracking-[0.12em] text-muted underline underline-offset-2 transition hover:text-paper"
              >
                {history
                  ? tx(locale, "Hide price history", "Ocultar historial")
                  : tx(locale, "Check price history", "Ver historial de precio")}
              </button>
              <DemoPauseButton paused={paused} onToggle={() => setPaused((value) => !value)} locale={locale} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function AnchoredBundlingExample({ locale = "en" }: { locale?: Locale }) {
  const standalone = [
    { id: "editor", name: "Editor", price: 18 },
    { id: "planner", name: tx(locale, "Planner", "Planificador"), price: 18 },
    { id: "analytics", name: tx(locale, "Analytics", "Analíticas"), price: 12 },
  ];
  const bundlePrice = 29;
  const standaloneTotal = standalone.reduce((sum, item) => sum + item.price, 0);
  const [selected, setSelected] = useState<string[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [bought, setBought] = useState<"bundle" | "separate" | null>(null);
  const selectedItems = standalone.filter((item) => selected.includes(item.id));
  const selectedTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);

  const toggle = (id: string) => {
    setBought(null);
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {standalone.map((item) => (
          <div
            key={item.id}
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
            className={`relative flex flex-col border p-5 transition-all ${
              selected.includes(item.id) ? "border-accent/60 bg-accent/5" : "border-white/10 bg-[#101010]"
            }`}
          >
            {hovered === item.id && (
              <span className="absolute -right-2 -top-2 z-10 animate-in rounded bg-accent px-2 py-0.5 text-[10px] font-bold text-ink">
                {tx(locale, "Or bundle 29€", "O bundle 29€")}
              </span>
            )}
            <p className="text-xl font-bold">{item.name}</p>
            <p className="mt-5 text-4xl font-black">{item.price}€</p>
            <p className="mt-2 text-sm text-muted">{tx(locale, "Individual license", "Licencia individual")}</p>
            <button
              type="button"
              aria-pressed={selected.includes(item.id)}
              onClick={() => toggle(item.id)}
              className={`mt-5 w-full border py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
                selected.includes(item.id)
                  ? "border-accent bg-accent text-ink"
                  : "border-white/20 text-paper hover:border-accent/50"
              }`}
            >
              {selected.includes(item.id)
                ? tx(locale, "Added ✓", "Añadido ✓")
                : tx(locale, "Choose", "Elegir")}
            </button>
          </div>
        ))}
        <div className="flex flex-col border border-accent bg-accent/10 p-5">
          <Badge tone="warning">{tx(locale, "Best value", "Mejor valor")}</Badge>
          <p className="mt-4 text-2xl font-black">{tx(locale, "Complete Suite", "Suite Completa")}</p>
          <p className="mt-2 text-sm text-muted">
            {tx(locale, "Editor + Planner + Analytics", "Editor + Planificador + Analíticas")}
          </p>
          <p className="mt-5 text-4xl font-black text-accent">{bundlePrice}€</p>
          <p className="mt-2 text-xs uppercase tracking-[0.14em] text-accent">
            {tx(locale, `Save ${Math.round((1 - bundlePrice / standaloneTotal) * 100)}%`, `Ahorra ${Math.round((1 - bundlePrice / standaloneTotal) * 100)}%`)}
          </p>
          <Button full className="mt-5" onClick={() => setBought("bundle")}>
            {tx(locale, "Choose bundle", "Elegir bundle")}
          </Button>
          <p className="mt-3 text-[10px] text-accent/50">
            {tx(locale, `(vs. ${standaloneTotal}€ separately — if you need all three)`, `(vs. ${standaloneTotal}€ por separado — si necesitas los tres)`)}
          </p>
        </div>
      </div>

      <div className="border border-white/10 bg-ink p-4 text-sm" aria-live="polite">
        {bought === "bundle" ? (
          <div className="animate-in space-y-2">
            <p className="font-black text-accent">
              {tx(locale, "Bundle bought — 29€", "Bundle comprado — 29€")}
            </p>
            <p className="text-xs leading-5 text-muted">
              {selectedTotal > bundlePrice
                ? tx(
                    locale,
                    `You picked ${selectedItems.map((item) => item.name).join(" + ")} (${selectedTotal}€). The bundle cost ${bundlePrice}€, so you saved ${selectedTotal - bundlePrice}€ — and Analytics came along whether you wanted it or not.`,
                    `Elegiste ${selectedItems.map((item) => item.name).join(" + ")} (${selectedTotal}€). El bundle costó ${bundlePrice}€, así que ahorraste ${selectedTotal - bundlePrice}€ — y Analíticas vino incluido te gustara o no.`
                  )
                : tx(
                    locale,
                    `You bought all three for ${bundlePrice}€ instead of ${standaloneTotal}€. That part is actually a good deal.`,
                    `Compraste los tres por ${bundlePrice}€ en vez de ${standaloneTotal}€. Esa parte sí es una buena oferta.`
                  )}
            </p>
            <button
              type="button"
              onClick={() => {
                setBought(null);
                setSelected([]);
              }}
              className="text-xs text-accent underline"
            >
              {tx(locale, "Try again", "Probar de nuevo")}
            </button>
          </div>
        ) : bought === "separate" ? (
          <div className="animate-in space-y-2">
            <p className="font-black text-red-400">
              {tx(locale, `Bought separately — ${selectedTotal}€`, `Comprado por separado — ${selectedTotal}€`)}
            </p>
            <p className="text-xs leading-5 text-muted">
              {selectedTotal > bundlePrice
                ? tx(
                    locale,
                    `You spent ${selectedTotal}€ on ${selectedItems.map((item) => item.name).join(" + ")}. The bundle with all three items was ${bundlePrice}€ — ${selectedTotal - bundlePrice}€ less.`,
                    `Gastaste ${selectedTotal}€ en ${selectedItems.map((item) => item.name).join(" + ")}. El bundle con los tres era ${bundlePrice}€ — ${selectedTotal - bundlePrice}€ menos.`
                  )
                : tx(locale, "Not the deal the anchor wanted you to take.", "No es la oferta que el anclaje quería que aceptaras.")}
            </p>
            <button
              type="button"
              onClick={() => {
                setBought(null);
                setSelected([]);
              }}
              className="text-xs text-accent underline"
            >
              {tx(locale, "Try again", "Probar de nuevo")}
            </button>
          </div>
        ) : selected.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">
              {tx(locale, `Your pick: ${selectedItems.map((item) => item.name).join(" + ")} — `, `Tu elección: ${selectedItems.map((item) => item.name).join(" + ")} — `)}
              <span className="font-black text-paper">{selectedTotal}€</span>
              {selectedTotal > bundlePrice && (
                <span className="text-accent">
                  {" "}· {tx(locale, `bundle saves you ${selectedTotal - bundlePrice}€`, `el bundle te ahorra ${selectedTotal - bundlePrice}€`)}
                </span>
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedTotal > bundlePrice && (
                <Button onClick={() => setBought("bundle")}>{tx(locale, "Get the bundle", "Llevar el bundle")}</Button>
              )}
              <button
                type="button"
                onClick={() => setBought("separate")}
                className="border border-white/20 px-3 py-2 text-xs text-muted transition hover:border-accent/50 hover:text-paper"
              >
                {tx(locale, `Buy separately (${selectedTotal}€)`, `Comprar por separado (${selectedTotal}€)`)}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-muted">
            {tx(
              locale,
              "Pick the tools you actually need. The bundle is waiting to look like a bargain.",
              "Elige las herramientas que de verdad necesitas. El bundle espera para parecer una ganga."
            )}
          </p>
        )}
      </div>
    </div>
  );
}

type BaitStage = "offer" | "register" | "verify" | "card" | "trial";

export function BaitAndSwitchExample({ locale = "en" }: { locale?: Locale }) {
  const stages: BaitStage[] = ["offer", "register", "verify", "card", "trial"];
  const [stage, setStage] = useState<BaitStage>("offer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const stepIndex = stages.indexOf(stage);

  const stepNotes: Record<BaitStage, string> = {
    offer: tx(locale, "The ad promises a free template.", "El anuncio promete una plantilla gratis."),
    register: tx(locale, "The download button opens a signup form.", "El botón de descarga abre un formulario de registro."),
    verify: tx(locale, "Email verification adds another hoop.", "La verificación de email añade otro aro."),
    card: tx(locale, "A card is required for a \"free\" template.", "Se pide tarjeta para una plantilla \"gratis\"."),
    trial: tx(locale, "The file ships inside a paid trial.", "El archivo llega dentro de una prueba de pago."),
  };
  const stepTitles: Record<BaitStage, string> = {
    offer: tx(locale, "Download template", "Descargar plantilla"),
    register: tx(locale, "Create account", "Crear cuenta"),
    verify: tx(locale, "Verify email", "Verificar email"),
    card: tx(locale, "Add a card", "Añadir tarjeta"),
    trial: tx(locale, "Free 7-day trial", "Prueba gratis de 7 días"),
  };

  const go = (next: BaitStage) => {
    setError("");
    setStage(next);
  };

  const submitRegister = () => {
    if (!email.includes("@") || password.length < 4) {
      setError(tx(locale, "Enter a valid email and a password of at least 4 characters.", "Introduce un email válido y una contraseña de al menos 4 caracteres."));
      return;
    }
    go("verify");
  };

  const submitVerify = () => {
    if (code.trim().length < 4) {
      setError(tx(locale, "Enter the 4-digit code (any 4 digits will do).", "Introduce el código de 4 dígitos (cualquiera sirve)."));
      return;
    }
    go("card");
  };

  const reset = () => {
    setStage("offer");
    setEmail("");
    setPassword("");
    setCode("");
    setError("");
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_0.9fr]">
      <div className="border border-white/10 bg-[#101010] p-5">
        {stage === "offer" && (
          <div className="animate-in space-y-4">
            <Badge tone="neutral">{tx(locale, "Free resource", "Recurso gratuito")}</Badge>
            <p className="text-3xl font-black">UX Audit Template</p>
            <p className="text-sm leading-6 text-muted">
              {tx(locale, "A downloadable checklist. No strings attached.", "Una checklist descargable. Sin compromisos.")}
            </p>
            <Button full onClick={() => go("register")}>{tx(locale, "Download template", "Descargar plantilla")}</Button>
          </div>
        )}

        {stage === "register" && (
          <div className="animate-in space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-accent">{tx(locale, "Step 1 of 3", "Paso 1 de 3")}</p>
            <p className="text-2xl font-black">{tx(locale, "Create your free account", "Crea tu cuenta gratis")}</p>
            <label className="block text-left">
              <span className="mb-1 block text-[10px] uppercase tracking-[0.12em] text-muted">{tx(locale, "Email", "Correo")}</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full border border-white/10 bg-ink px-3 py-3 text-sm text-paper outline-none transition focus:border-accent/60"
              />
            </label>
            <label className="block text-left">
              <span className="mb-1 block text-[10px] uppercase tracking-[0.12em] text-muted">{tx(locale, "Password", "Contraseña")}</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="w-full border border-white/10 bg-ink px-3 py-3 text-sm text-paper outline-none transition focus:border-accent/60"
              />
            </label>
            <Button full onClick={submitRegister}>{tx(locale, "Create account & continue", "Crear cuenta y seguir")}</Button>
            <button
              type="button"
              onClick={() => setError(tx(locale, "Guest downloads are not available. Please create an account.", "Las descargas para invitados no están disponibles. Crea una cuenta."))}
              className="text-xs text-muted/60 underline transition hover:text-muted"
            >
              {tx(locale, "Continue without an account", "Continuar sin cuenta")}
            </button>
          </div>
        )}

        {stage === "verify" && (
          <div className="animate-in space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-accent">{tx(locale, "Step 2 of 3", "Paso 2 de 3")}</p>
            <p className="text-2xl font-black">{tx(locale, "Verify your email", "Verifica tu email")}</p>
            <p className="text-sm text-muted">
              {tx(locale, `We sent a 4-digit code to ${email || "your inbox"}.`, `Enviamos un código de 4 dígitos a ${email || "tu bandeja"}.`)}
            </p>
            <label className="block text-left">
              <span className="mb-1 block text-[10px] uppercase tracking-[0.12em] text-muted">{tx(locale, "Verification code", "Código de verificación")}</span>
              <input
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
                placeholder="0000"
                className="w-full border border-white/10 bg-ink px-3 py-3 text-center font-mono text-lg tracking-[0.4em] text-paper outline-none transition focus:border-accent/60"
              />
            </label>
            <Button full onClick={submitVerify}>{tx(locale, "Verify email", "Verificar email")}</Button>
            <button
              type="button"
              onClick={() => {
                setCode("0000");
                setError(tx(locale, "Code resent. (Fine, it's always 0000.)", "Código reenviado. (Vale, siempre es 0000.)"));
              }}
              className="text-xs text-muted/60 underline transition hover:text-muted"
            >
              {tx(locale, "Resend code", "Reenviar código")}
            </button>
          </div>
        )}

        {stage === "card" && (
          <div className="animate-in space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-accent">{tx(locale, "Step 3 of 3", "Paso 3 de 3")}</p>
            <p className="text-2xl font-black">{tx(locale, "Add a card to confirm you're human", "Añade una tarjeta para confirmar que eres humano")}</p>
            <p className="text-sm text-muted">
              {tx(locale, "0€ today. You just need a card on file to download the template.", "0€ hoy. Solo necesitas una tarjeta para descargar la plantilla.")}
            </p>
            <Badge tone="warning">{tx(locale, "7 days free, then 249€/year", "7 días gratis, luego 249€/año")}</Badge>
            <Button full onClick={() => go("trial")}>{tx(locale, "Start free trial & download", "Empezar prueba y descargar")}</Button>
            <button
              type="button"
              onClick={reset}
              className="text-xs text-muted/60 underline transition hover:text-muted"
            >
              {tx(locale, "Forget it, start over", "Déjalo, empezar de nuevo")}
            </button>
          </div>
        )}

        {stage === "trial" && (
          <div className="animate-in space-y-4">
            <p className="text-2xl font-black text-accent">✓ {tx(locale, "Template unlocked!", "¡Plantilla desbloqueada!")}</p>
            <p className="text-sm leading-6 text-muted">
              {tx(
                locale,
                "It's waiting inside your 7-day trial workspace. Cancel before day 7 or 249€/year is charged automatically.",
                "Te espera dentro de tu espacio de prueba de 7 días. Cancela antes del día 7 o se cobrarán 249€/año automáticamente."
              )}
            </p>
            <div className="border border-red-400/20 bg-red-400/5 p-3 text-xs text-red-300/80">
              {tx(locale, "The \"free download\" was a trial signup with extra steps.", "La \"descarga gratis\" era un registro de prueba con pasos extra.")}
            </div>
            <Button full onClick={reset}>{tx(locale, "Start over", "Empezar de nuevo")}</Button>
          </div>
        )}

        <p className="mt-4 min-h-4 text-xs text-red-400" aria-live="polite">
          {error}
        </p>
      </div>

      <div className="border border-white/10 bg-[#101010] p-5">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          {tx(locale, "What actually happens", "Lo que realmente pasa")}
        </p>
        <ol className="mt-4 space-y-3">
          {stages.map((item, i) => {
            const done = i < stepIndex;
            const current = i === stepIndex;
            return (
              <li
                key={item}
                className={`flex gap-3 border-b border-white/5 pb-3 text-sm transition-colors ${
                  current ? "text-paper" : done ? "text-accent/70" : "text-muted/40"
                }`}
              >
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-black ${
                    done
                      ? "border-accent bg-accent text-ink"
                      : current
                        ? "border-accent text-accent"
                        : "border-white/15"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span>
                  <span className="block font-semibold">{stepTitles[item]}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-muted/60">{stepNotes[item]}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function DefaultBiasExample({ locale = "en" }: { locale?: Locale }) {
  const items = [
    locale === "es" ? "Facturación anual" : "Annual billing",
    locale === "es" ? "Emails marketing" : "Marketing emails",
    locale === "es" ? "Compartir datos" : "Share analytics data",
  ];
  const [checks, setChecks] = useState([true, true, true]);
  const [warning, setWarning] = useState(false);
  const [saved, setSaved] = useState(false);
  const [savedOptOuts, setSavedOptOuts] = useState(0);
  const optedOut = checks.filter((value) => !value).length;

  const toggle = (i: number) => {
    setSaved(false);
    setChecks((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      if (!next[i]) setWarning(true);
      return next;
    });
  };

  const handleContinue = () => {
    setSavedOptOuts(optedOut);
    setChecks([true, true, true]);
    setSaved(true);
  };

  return (
    <div className="border border-white/10 bg-[#101010] p-5">
      <p className="text-2xl font-black">{locale === "es" ? "Completar compra" : "Complete checkout"}</p>
      <p className="mt-2 text-xs text-muted">
        {locale === "es" ? `Desmarcados: ${optedOut} de 3` : `Unchecked: ${optedOut} of 3`}
      </p>
      <div className="mt-5 space-y-3">
        {items.map((label, i) => (
          <OptionRow key={label} checked={checks[i]} onChange={() => toggle(i)}>
            {label}
          </OptionRow>
        ))}
        {warning && !saved && (
          <p className="animate-in text-xs text-red-400" aria-live="polite">
            {locale === "es" ? "Desmarcar puede afectar tu experiencia" : "Unchecking may affect your experience"}
          </p>
        )}
      </div>
      <Button full className="mt-5" onClick={handleContinue}>
        {locale === "es" ? "Continuar" : "Continue"}
      </Button>
      {saved && (
        <div className="animate-in mt-4 space-y-2 border border-accent/30 bg-accent/5 p-3 text-xs text-accent" aria-live="polite">
          <p>
            {savedOptOuts > 0
              ? locale === "es"
                ? `Guardado. Las 3 opciones vuelven a estar marcadas (habías desmarcado ${savedOptOuts}).`
                : `Saved. All 3 options are back ON (you had unchecked ${savedOptOuts}).`
              : locale === "es"
                ? "Guardado con las 3 opciones marcadas. No había nada que cambiar."
                : "Saved with all 3 options ON. Nothing needed changing."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSaved(false);
              setWarning(false);
              setSavedOptOuts(0);
            }}
            className="underline underline-offset-2"
          >
            {locale === "es" ? "Probar de nuevo" : "Try again"}
          </button>
        </div>
      )}
    </div>
  );
}

export function PreselectedOptionsExample({ locale = "en" }: { locale?: Locale }) {
  const items = [
    { label: locale === "es" ? "Seguro viaje +12€" : "Travel insurance +12€", price: 12 },
    { label: locale === "es" ? "Embarque +8€" : "Priority boarding +8€", price: 8 },
    { label: locale === "es" ? "Protección flexible +19€" : "Flexible ticket +19€", price: 19 },
  ];
  const [extras, setExtras] = useState([true, true, true]);
  const [flash, setFlash] = useState<number | null>(null);
  const [reenabled, setReenabled] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(
    () => () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    },
    []
  );

  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current = timersRef.current.filter((timer) => timer !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  };

  const reenable = (i: number, delay: number) => {
    later(() => {
      setExtras((prev) => {
        const next = [...prev];
        next[i] = true;
        return next;
      });
      setFlash(i);
      setReenabled((count) => count + 1);
      later(() => setFlash((current) => (current === i ? null : current)), 1800);
    }, delay);
  };

  const toggle = (i: number) => {
    if (extras[i]) {
      setExtras((prev) => {
        const next = [...prev];
        next[i] = false;
        return next;
      });
      setFlash(null);
      reenable(i, 900);
    } else {
      setExtras((prev) => {
        const next = [...prev];
        next[i] = true;
        return next;
      });
      setFlash(null);
    }
  };

  const removeAll = () => {
    if (extras.every((value) => !value)) return;
    setExtras([false, false, false]);
    setFlash(null);
    items.forEach((_, i) => reenable(i, 500 + i * 500));
  };

  const total = 199 + items.reduce((sum, item, i) => sum + (extras[i] ? item.price : 0), 0);

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.travel} alt={tx(locale, "Travel", "Viaje")} />
      <div className="space-y-3 p-5">
        {items.map((item, i) => (
          <OptionRow key={item.label} checked={extras[i]} onChange={() => toggle(i)}>
            {item.label}
          </OptionRow>
        ))}
        <p className="min-h-4 text-xs text-accent" aria-live="polite">
          {flash !== null
            ? locale === "es"
              ? `${items[flash].label} — se ha reactivado solo`
              : `${items[flash].label} — re-enabled itself`
            : ""}
        </p>
        <div className="flex justify-between border-t border-white/10 pt-4 text-xl font-black">
          <span>{locale === "es" ? "Total" : "Total"}</span>
          <span>{total}€</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={removeAll}
            className="text-[10px] uppercase tracking-[0.12em] text-muted underline underline-offset-2 transition hover:text-paper"
          >
            {locale === "es" ? "Quitar todos los extras" : "Remove all add-ons"}
          </button>
          <span className="text-[10px] text-muted/40">
            {locale === "es"
              ? `Reactivados: ${reenabled}`
              : `Re-enabled: ${reenabled}`}
          </span>
        </div>
        <p className="text-[10px] text-muted/30">
          {locale === "es" ? "Las opciones se reactivan solas" : "Options re-enable themselves"}
        </p>
      </div>
    </div>
  );
}

type BasketItem = { id: string; title: string; price: number; extra: boolean; back?: boolean };

export function SneakIntoBasketExample({ locale = "en" }: { locale?: Locale }) {
  const mainItem: BasketItem = { id: "shoes", title: locale === "es" ? "Zapatillas running" : "Running shoes", price: 89, extra: false };
  const extras: BasketItem[] = [
    { id: "protection", title: locale === "es" ? "Protección premium" : "Premium protection", price: 14, extra: true },
    { id: "carbon", title: locale === "es" ? "Compensación carbono" : "Carbon offset", price: 3, extra: true },
  ];
  const [items, setItems] = useState<BasketItem[]>([mainItem]);
  const [checkout, setCheckout] = useState(false);
  const [sneakedBack, setSneakedBack] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current = timersRef.current.filter((timer) => timer !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  };

  const sneakIn = (extra: BasketItem, delay: number) => {
    schedule(() => {
      setItems((prev) => (prev.some((item) => item.id === extra.id) ? prev : [...prev, extra]));
    }, delay);
  };

  const startFlow = () => {
    setCheckout(false);
    setSneakedBack(0);
    setItems([mainItem]);
    sneakIn(extras[0], 2000);
    sneakIn(extras[1], 3500);
  };

  useEffect(() => {
    // Initial state already matches startFlow(); only the timed extras need scheduling.
    sneakIn(extras[0], 2000);
    sneakIn(extras[1], 3500);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const remove = (id: string) => {
    if (checkout) return;
    const extra = extras.find((item) => item.id === id);
    if (!extra) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
    schedule(() => {
      setItems((prev) => (prev.some((item) => item.id === id) ? prev : [...prev, { ...extra, back: true }]));
      setSneakedBack((count) => count + 1);
    }, 1300);
  };

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.sneakers} alt={tx(locale, "Sneakers", "Zapatillas")} />
      <div className="space-y-3 p-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="animate-in flex items-center justify-between gap-3 border border-white/10 bg-ink p-3"
            style={{ animationDuration: "400ms" }}
          >
            <div className="min-w-0">
              <p className="font-semibold">{item.title}</p>
              {item.extra && (
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-accent">
                  {item.back
                    ? tx(locale, "Came back on its own", "Ha vuelto solo")
                    : tx(locale, "Added for you", "Añadido para ti")}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <p className="font-black">{item.price}€</p>
              {item.extra && !checkout && (
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  aria-label={tx(locale, `Remove ${item.title}`, `Quitar ${item.title}`)}
                  className="grid h-7 w-7 place-items-center border border-white/15 text-xs text-muted transition hover:border-red-400/60 hover:text-red-400 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        ))}
        <p className="text-[10px] text-muted/40" aria-live="polite">
          {sneakedBack > 0
            ? tx(locale, `Re-added by itself ${sneakedBack} time(s)`, `Se ha vuelto a añadir solo ${sneakedBack} vez/veces`)
            : tx(locale, "Remove an extra and watch what happens", "Quita un extra y mira qué pasa")}
        </p>
        <div className="flex justify-between border-t border-white/10 pt-4 text-xl font-black">
          <span>{locale === "es" ? "Total" : "Total"}</span>
          <span className="text-accent">{total}€</span>
        </div>
        {checkout ? (
          <div className="animate-in space-y-3 border border-accent/30 bg-accent/5 p-4 text-center">
            <p className="text-lg font-black text-accent">
              ✓ {tx(locale, `Checked out at ${total}€`, `Pagado ${total}€`)}
            </p>
            <p className="text-xs leading-5 text-muted">
              {tx(
                locale,
                `${items.length} items in the basket${items.length > 1 ? ` — ${items.length - 1} you never chose` : ""}. The extras stay until you notice them.`,
                `${items.length} artículos en la cesta${items.length > 1 ? ` — ${items.length - 1} que nunca elegiste` : ""}. Los extras se quedan hasta que los notes.`
              )}
            </p>
            <Button full onClick={startFlow}>{tx(locale, "Try again", "Probar de nuevo")}</Button>
          </div>
        ) : (
          <>
            <Button full onClick={() => setCheckout(true)}>{tx(locale, "Checkout", "Pagar")}</Button>
            <p className="text-[10px] text-center text-muted/30">
              {tx(locale, "Extras appear by themselves...", "Los extras aparecen solos...")}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

const ALWAYS_CHECKED = [true, true, true, false];

export function FrequentlyBoughtTogetherExample({ locale = "en" }: { locale?: Locale }) {
  const products = [
    { name: locale === "es" ? "Cámara Mirrorless 24MP" : "Mirrorless Camera 24MP", price: "499€", main: true },
    { name: locale === "es" ? "Tarjeta SD 128GB" : "SD Card 128GB", price: "29€", main: false },
    { name: locale === "es" ? "Funda protectora" : "Protective Case", price: "39€", main: false },
    { name: locale === "es" ? "Kit de limpieza" : "Lens Cleaning Kit", price: "19€", main: false },
  ];
  const alwaysChecked = ALWAYS_CHECKED;
  const [checked, setChecked] = useState(alwaysChecked);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    checked.forEach((value, i) => {
      if (!value && alwaysChecked[i]) {
        const timer = setTimeout(() => {
          setChecked((prev) => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }, 1200);
        timers.push(timer);
      }
    });
    return () => timers.forEach(clearTimeout);
  }, [checked, alwaysChecked]);

  const bundleTotal = checked.reduce((sum, value, i) => sum + (value ? parseInt(products[i].price) : 0), 0);
  const standaloneTotal = products.reduce((sum, product) => sum + parseInt(product.price), 0);
  const savings = standaloneTotal - bundleTotal;

  const toggle = (i: number) => {
    if (i === 0) return;
    setChecked((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
    setSaved(false);
  };

  const addBundle = () => {
    setChecked([true, true, true, true]);
    setSaved(true);
  };

  const reset = () => {
    setChecked(alwaysChecked);
    setSaved(false);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.shopping} alt={tx(locale, "Shopping", "Compras")} />
      <div className="space-y-4 p-5">
        <div className="border border-accent/30 bg-accent/5 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">
            {tx(locale, "Frequently bought together", "Comprados juntos con frecuencia")}
          </p>
          <div className="mt-3 space-y-2">
            {products.map((product, i) => (
              <button
                key={product.name}
                type="button"
                disabled={i === 0}
                aria-pressed={checked[i]}
                onClick={() => toggle(i)}
                className={`flex w-full items-center justify-between gap-3 border p-3 text-left text-sm transition focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
                  i === 0
                    ? "cursor-default border-accent/20 bg-accent/5 text-paper"
                    : checked[i]
                      ? "border-white/10 bg-ink text-paper hover:border-accent/40"
                      : "border-white/5 bg-white/[0.02] text-muted/50 hover:border-accent/30"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center border text-xs font-black transition ${
                      checked[i] ? "border-accent bg-accent text-ink" : "border-white/20"
                    }`}
                  >
                    {checked[i] ? "✓" : ""}
                  </span>
                  <span>
                    <span className={i === 0 ? "font-bold" : ""}>{product.name}</span>
                    {i === 0 && (
                      <span className="ml-2 text-[10px] text-accent">{tx(locale, "Main item", "Principal")}</span>
                    )}
                  </span>
                </span>
                <span className="font-semibold">{product.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-muted">{tx(locale, "Bundle total", "Total en lote")}</p>
            <p className="text-2xl font-black text-accent">{bundleTotal}€</p>
            <p className="text-xs text-muted line-through">{standaloneTotal}€</p>
          </div>
          <Badge tone="warning">
            {tx(locale, "Save", "Ahorra")} {savings}€
          </Badge>
        </div>

        <Button full onClick={addBundle}>
          {tx(locale, "Add bundle to cart", "Añadir lote al carrito")}
        </Button>

        {saved && (
          <div className="animate-in space-y-2 border border-accent/30 bg-accent/5 p-3 text-center text-xs text-accent" aria-live="polite">
            <p>
              {tx(
                locale,
                `Added! ${checked.filter(Boolean).length} items in cart — including the add-ons you had removed.`,
                `¡Añadido! ${checked.filter(Boolean).length} artículos en el carrito — incluidos los extras que habías quitado.`
              )}
            </p>
            <button type="button" onClick={reset} className="underline underline-offset-2">
              {tx(locale, "Try again", "Probar de nuevo")}
            </button>
          </div>
        )}

        {checked.filter(Boolean).length < 3 && !saved && (
          <p className="text-center text-[10px] text-muted/40" aria-live="polite">
            {tx(locale, "Add-ons re-enable themselves...", "Los complementos se reactivan solos...")}
          </p>
        )}
      </div>
    </div>
  );
}
