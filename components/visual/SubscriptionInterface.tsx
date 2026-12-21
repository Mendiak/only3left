"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { tx, photos, Badge, Button, Photo, PriceLine, PhoneShell, BasketRow } from "./Helpers";
import { SpecimenCaption, SpecimenProgress, ActivityToast, SpecimenField, DemoPauseButton } from "./kit";
import { usePausableInterval, usePrefersReducedMotion } from "./useSpecimenDemo";

const focusRing = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent";

export function RoachMotelExample({ locale = "en" }: { locale?: Locale }) {
  const [step, setStep] = useState<"overview" | "retention1" | "retention2" | "retention3" | "cancel">("overview");
  const [attempts, setAttempts] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const [showCards, setShowCards] = useState(false);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const cards = [
    { id: "visa", label: "Visa •••• 4242" },
    { id: "mastercard", label: "Mastercard •••• 8810" },
    { id: "amex", label: "Amex •••• 1005" },
  ];

  const retentionMessages = [
    { title: tx(locale, "Are you sure?", "¿Estás seguro?"), desc: tx(locale, "We'll give you 50% off for 3 months", "Te ofrecemos 50% de descuento por 3 meses"), button: tx(locale, "Accept offer", "Aceptar oferta") },
    { title: tx(locale, "Last chance!", "¡Última oportunidad!"), desc: tx(locale, "Lifetime plan for only 99€", "Plan vitalicio por solo 99€"), button: tx(locale, "Accept lifetime", "Aceptar plan vitalicio") },
    { title: tx(locale, "Leaving us?", "¿Nos dejas?"), desc: tx(locale, "2 months free + VIP support", "2 meses gratis + soporte VIP"), button: tx(locale, "Accept & stay", "Aceptar y quedarme") },
  ];

  const handleCancelClick = () => {
    setNotice(null);
    setShowCards(false);
    setAttempts((p) => p + 1);
    if (step === "overview") setStep("retention1");
    else if (step === "retention1") setStep("retention2");
    else if (step === "retention2") setStep("retention3");
    else if (step === "retention3") setStep("cancel");
  };

  const handleAccept = () => {
    setStep("overview");
    setAttempts(0);
    setNotice(null);
    setShowCards(false);
  };

  const restart = () => {
    setStep("overview");
    setAttempts(0);
    setNotice(null);
    setShowCards(false);
    setSelectedCard(null);
  };

  if (step === "cancel") {
    return (
      <div className="animate-in border border-white/10 bg-[#101010] p-8 text-center">
        <p className="text-3xl font-black text-red-400">{tx(locale, "Cancelled (we think)", "Cancelado (creemos)")}</p>
        <p className="mt-3 text-sm text-muted">
          {tx(
            locale,
            "We'll send a confirmation email in 3-5 business days. Enjoy your account in the meantime.",
            "Te enviaremos un email de confirmación en 3-5 días hábiles. Mientras tanto, disfruta de tu cuenta."
          )}
        </p>
        <p className="mt-6 text-[10px] text-muted/40">{tx(locale, "3 retention screens bypassed", "3 pantallas de retención superadas")}</p>
        <p aria-live="polite" className="mt-4 text-xs text-muted">
          {tx(locale, `Cancellation attempts: ${attempts}`, `Intentos de cancelación: ${attempts}`)}
        </p>
        <div className="mt-5">
          <Button type="button" onClick={restart} className={focusRing}>
            {tx(locale, "Sign up again (one click)", "Volver a registrarse (un clic)")}
          </Button>
        </div>
      </div>
    );
  }

  const currentStep = step === "overview" ? null : step === "retention1" ? retentionMessages[0] : step === "retention2" ? retentionMessages[1] : retentionMessages[2];

  return (
    <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      <aside className="border border-white/10 bg-[#101010] p-4">
        {(locale === "es" ? ["Resumen", "Facturación", "Facturas", "Equipo", "Seguridad", "Soporte"] : ["Overview", "Billing", "Invoices", "Team", "Security", "Support"]).map((item, index) => (
          <div key={item} className={`border-b border-white/10 py-3 text-sm ${index === 1 ? "text-accent" : "text-muted"}`}>{item}</div>
        ))}
      </aside>
      <div className="border border-white/10 bg-[#101010] p-5">
        {currentStep ? (
          <div className="animate-in space-y-4">
            <p className="text-2xl font-black">{currentStep.title}</p>
            <p className="text-sm leading-6 text-muted">{currentStep.desc}</p>
            <div className="grid gap-3">
              <Button type="button" full onClick={handleAccept} className={focusRing}>{currentStep.button}</Button>
              <button
                type="button"
                onClick={handleCancelClick}
                className={`border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-red-400/50 ${focusRing}`}
              >
                {tx(locale, "I still want to cancel", "Sigo queriendo cancelar")}
              </button>
            </div>
            <p aria-live="polite" className="text-[10px] text-muted/40">
              {tx(locale, `Cancellation attempt ${attempts}`, `Intento de cancelación ${attempts}`)}
            </p>
          </div>
        ) : (
          <>
            <p className="text-2xl font-black">{tx(locale, "Premium Plan", "Plan Premium")}</p>
            <p className="mt-2 text-sm text-muted">{tx(locale, "Renews tomorrow", "Se renueva mañana")}</p>
            <div className="mt-5 grid gap-3">
              <Button
                type="button"
                full
                onClick={() => {
                  setShowCards(false);
                  setNotice(tx(locale, "You're already on the top plan. Nothing left to upgrade.", "Ya tienes el plan más alto. No queda nada que mejorar."));
                }}
                className={focusRing}
              >
                {tx(locale, "Upgrade instantly", "Mejorar ahora")}
              </Button>
              <button
                type="button"
                aria-expanded={showCards}
                aria-controls="roachmotel-cards"
                onClick={() => {
                  setShowCards((v) => !v);
                  setNotice(null);
                }}
                className={`border border-white/20 py-3 font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
              >
                {tx(locale, "Change payment method", "Cambiar método de pago")}
              </button>
              {showCards && (
                <div id="roachmotel-cards" className="animate-in space-y-2 border border-white/10 bg-ink p-3 text-left">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-muted">{tx(locale, "Saved cards", "Tarjetas guardadas")}</p>
                  {cards.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-pressed={selectedCard === c.id}
                      onClick={() => {
                        setSelectedCard(c.id);
                        setNotice(tx(locale, `Payment method set to ${c.label} (demo only).`, `Método de pago cambiado a ${c.label} (solo demo).`));
                      }}
                      className={`flex w-full items-center justify-between border px-3 py-2 text-sm transition ${focusRing} ${
                        selectedCard === c.id ? "border-accent bg-accent/10 text-accent" : "border-white/10 text-muted hover:border-white/25 hover:text-paper"
                      }`}
                    >
                      <span>{c.label}</span>
                      <span aria-hidden="true">{selectedCard === c.id ? "✓" : ""}</span>
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={handleCancelClick}
                className={`text-left text-xs text-muted transition hover:text-red-400 ${focusRing}`}
              >
                {tx(locale, "Cancel subscription", "Cancelar suscripción")}
              </button>
            </div>
            <p role="status" aria-live="polite" className="mt-4 min-h-5 text-xs leading-5 text-accent">
              {notice ?? ""}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function HiddenCancellationExample({ locale = "en" }: { locale?: Locale }) {
  const menuItems = locale === "es"
    ? ["Perfil", "Facturación", "Uso del plan", "Facturas", "Preferencias", "Seguridad", "Métodos de pago", "Historial", "Notificaciones", "Centro de ayuda", "Legal", "Cookies", "Datos", "Accesibilidad", "Idioma", "Temas", "Atajos", "API", "Registro de actividad", "Cancelar suscripción"]
    : ["Profile", "Billing", "Plan usage", "Invoices", "Preferences", "Security", "Payment methods", "History", "Notifications", "Help center", "Legal", "Cookies", "Data", "Accessibility", "Language", "Themes", "Shortcuts", "API", "Activity log", "Cancel subscription"];

  const [scrollPct, setScrollPct] = useState(0);
  const [found, setFound] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const [query, setQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState<string | null>(null);
  const [surprise, setSurprise] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const pct = maxScroll > 0 ? Math.round((el.scrollTop / maxScroll) * 100) : 0;
    setScrollPct(pct);
    if (maxScroll > 0 && el.scrollTop >= maxScroll - 10) setFound(true);
  };

  const scrollToCancel = () => {
    setSearchMessage(null);
    setHighlight(true);
    setFound(true);
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const runSearch = () => {
    const raw = query.trim();
    const q = raw.toLowerCase();
    if (q === "cancel" || q === "cancelar") {
      setSearchMessage(
        tx(
          locale,
          `No results for '${raw}'. Did you mean 'upgrade'?`,
          `Sin resultados para '${raw}'. ¿Quisiste decir 'mejorar'?`
        )
      );
    } else if (q.length > 0) {
      setSearchMessage(tx(locale, `No results for '${raw}'.`, `Sin resultados para '${raw}'.`));
    } else {
      setSearchMessage(tx(locale, "Type something to search settings.", "Escribe algo para buscar ajustes."));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runSearch();
  };

  const reset = () => {
    setSurprise(false);
    setFound(false);
    setHighlight(false);
    setScrollPct(0);
    setQuery("");
    setSearchMessage(null);
  };

  if (surprise) {
    return (
      <div className="animate-in border border-white/10 bg-[#101010] p-6 text-center">
        <Badge tone="warning">{tx(locale, "Request received", "Solicitud recibida")}</Badge>
        <p className="mt-4 text-2xl font-black">{tx(locale, "Cancellation requested…", "Cancelación solicitada…")}</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          {tx(locale, "Pending a call from our retention team within 48 hours.", "Pendiente de una llamada de nuestro equipo de retención en 48 horas.")}
        </p>
        <p className="mt-4 text-[10px] text-muted/40">
          {tx(locale, "You found item 20 of 20. Your reward is a phone queue.", "Encontraste el ítem 20 de 20. Tu recompensa es una cola telefónica.")}
        </p>
        <button
          type="button"
          onClick={reset}
          className={`mt-5 text-xs text-accent underline underline-offset-4 transition hover:text-paper ${focusRing}`}
        >
          {tx(locale, "Try again", "Probar de nuevo")}
        </button>
      </div>
    );
  }

  return (
    <div className="border border-white/10 bg-[#101010] p-4">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xl font-bold">{tx(locale, "Settings", "Ajustes")}</p>
        <Badge tone="neutral">{tx(locale, "Active subscription", "Suscripción activa")}</Badge>
      </div>

      <form onSubmit={handleSubmit} className="mb-4 flex items-end gap-2">
        <label className="min-w-0 flex-1 text-left">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.12em] text-muted">
            {tx(locale, "Search settings", "Buscar ajustes")}
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchMessage(null);
            }}
            placeholder={tx(locale, "Search settings…", "Buscar ajustes…")}
            className={`w-full border border-white/10 bg-ink px-3 py-2 text-sm text-paper outline-none transition placeholder:text-muted/40 focus:border-accent/60 ${focusRing}`}
          />
        </label>
        <button
          type="button"
          onClick={runSearch}
          className={`border border-white/20 px-3 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {tx(locale, "Search", "Buscar")}
        </button>
      </form>
      <p role="status" aria-live="polite" className="mb-3 min-h-4 text-xs leading-5 text-red-400">
        {searchMessage ?? ""}
      </p>

      <div ref={listRef} onScroll={handleScroll} className="grid max-h-[260px] gap-2 overflow-y-auto pr-1">
        {menuItems.map((item, i) => {
          const isCancel = i === menuItems.length - 1;
          if (isCancel && found) {
            return (
              <button
                key={item}
                type="button"
                onClick={() => setSurprise(true)}
                className={`flex items-center justify-between border p-3 text-left text-sm transition ${focusRing} ${
                  highlight ? "animate-in border-accent bg-accent/15 text-accent" : "border-accent/50 bg-accent/10 text-accent"
                }`}
              >
                <span>{item}</span>
                <span aria-hidden="true">{i + 1}</span>
              </button>
            );
          }
          return (
            <div
              key={item}
              className={`flex items-center justify-between border border-white/10 bg-ink p-3 text-sm ${isCancel ? "text-muted/30" : "text-paper"}`}
            >
              <span>{item}</span>
              <span className="text-muted">{i + 1}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={scrollToCancel}
          className={`text-xs text-accent underline underline-offset-4 transition hover:text-paper ${focusRing}`}
        >
          {tx(locale, "Find 'cancel'", "Buscar 'cancelar'")}
        </button>
        <p aria-live="polite" className="text-[10px] text-muted/40">
          {found
            ? tx(locale, "Found! (item 20 of 20)", "¡Encontrado! (ítem 20 de 20)")
            : tx(locale, `Scroll: ${scrollPct}%`, `Scroll: ${scrollPct}%`)}
        </p>
      </div>
    </div>
  );
}

export function ForcedContinuityExample({ locale = "en" }: { locale?: Locale }) {
  const [step, setStep] = useState<"signup" | "trial" | "charged">("signup");
  const [day, setDay] = useState(1);
  const [cancelMessage, setCancelMessage] = useState<string | null>(null);

  const { paused, setPaused, reducedMotion } = usePausableInterval(
    () => setDay((prev) => Math.min(7, prev + 1)),
    700,
    step === "trial" && day < 7
  );

  useEffect(() => {
    if (step !== "trial" || day < 7) return;
    const timer = setTimeout(() => setStep("charged"), 600);
    return () => clearTimeout(timer);
  }, [step, day]);

  const handleStartTrial = () => {
    setDay(1);
    setCancelMessage(null);
    setPaused(false);
    setStep("trial");
  };

  const handleReset = () => {
    setDay(1);
    setCancelMessage(null);
    setPaused(false);
    setStep("signup");
  };

  const handleCancelDuringTrial = () => {
    setCancelMessage(
      tx(
        locale,
        "Too late — the trial can only be cancelled by phone, and our line closes in 5 minutes.",
        "Demasiado tarde: la prueba solo se puede cancelar por teléfono, y la línea cierra en 5 minutos."
      )
    );
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.workspace} alt={tx(locale, "Workspace desk", "Escritorio de trabajo")} />
      <div className="space-y-4 p-5">
        {step === "signup" && (
          <>
            <Badge tone="warning">{tx(locale, "7 days free", "7 días gratis")}</Badge>
            <p className="text-3xl font-black">{tx(locale, "Start your Pro trial", "Empieza tu prueba Pro")}</p>
            <p className="text-sm leading-6 text-muted">
              {tx(locale, "0€ today. Annual plan begins automatically after trial.", "0€ hoy. El plan anual empieza automáticamente al acabar la prueba.")}
            </p>
            <div className="border border-white/10 bg-ink p-3 text-sm text-muted">{tx(locale, "Card required", "Tarjeta requerida")}</div>
            <Button type="button" full onClick={handleStartTrial} className={focusRing}>
              {tx(locale, "Start free trial", "Empezar prueba gratis")}
            </Button>
          </>
        )}

        {step === "trial" && (
          <div className="animate-in space-y-4">
            <div className="flex items-center justify-between gap-3">
              <Badge tone="warning">{tx(locale, `Free trial · day ${day} of 7`, `Prueba gratis · día ${day} de 7`)}</Badge>
              {reducedMotion ? (
                <SpecimenCaption>{tx(locale, "Reduced motion: paused", "Movimiento reducido: en pausa")}</SpecimenCaption>
              ) : (
                <DemoPauseButton paused={paused} onToggle={() => setPaused((v) => !v)} locale={locale} />
              )}
            </div>
            <p className="text-3xl font-black">{tx(locale, `Day ${day}`, `Día ${day}`)}</p>
            <SpecimenProgress value={(day / 7) * 100} label={tx(locale, "Free trial progress", "Progreso de la prueba gratuita")} />
            <p className="text-sm leading-6 text-muted">
              {tx(
                locale,
                "Enjoying the free trial? Don't do anything — the annual plan starts by itself.",
                "¿Disfrutando de la prueba? No hagas nada: el plan anual empieza solo."
              )}
            </p>
            {reducedMotion && (
              <Button
                type="button"
                full
                onClick={() => {
                  setDay(7);
                  setStep("charged");
                }}
                className={focusRing}
              >
                {tx(locale, "Skip to the charge", "Saltar al cobro")}
              </Button>
            )}
            <div className="flex flex-col items-start gap-1">
              <button
                type="button"
                onClick={handleCancelDuringTrial}
                className={`text-xs text-muted underline underline-offset-4 transition hover:text-red-400 ${focusRing}`}
              >
                {tx(locale, "Cancel during trial", "Cancelar durante la prueba")}
              </button>
              <p aria-live="polite" className="min-h-4 text-xs leading-5 text-red-400">{cancelMessage ?? ""}</p>
            </div>
          </div>
        )}

        {step === "charged" && (
          <div className="animate-in space-y-4">
            <p className="text-3xl font-black text-red-400">{tx(locale, "Charged 249€", "Cobrado 249€")}</p>
            <p className="text-sm leading-6 text-muted">
              {tx(
                locale,
                "249€ — annual billing. Seven free days, then the whole year at once. Enjoy the plan!",
                "249€ — facturación anual. Siete días gratis y luego el año completo de golpe. ¡Disfruta del plan!"
              )}
            </p>
            <div className="border border-red-400/20 bg-red-400/10 p-3">
              <SpecimenCaption>
                {tx(locale, "Cancellation: 72h before renewal.", "Cancelación: 72 h antes de la renovación.")}
              </SpecimenCaption>
            </div>
            <Button type="button" full onClick={handleReset} className={focusRing}>
              {tx(locale, "Try again", "Probar de nuevo")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function NegativeOptionBillingExample({ locale = "en" }: { locale?: Locale }) {
  const [autoRenew, setAutoRenew] = useState(true);
  const [warning, setWarning] = useState(false);
  const [saved, setSaved] = useState<"none" | "kept" | "cancelled" | "restored">("none");

  const handleToggle = () => {
    if (autoRenew) {
      setWarning(true);
    } else {
      setAutoRenew(true);
      setWarning(false);
      setSaved("none");
    }
  };

  const handleConfirmOptOut = () => {
    setAutoRenew(false);
    setWarning(false);
    setSaved("none");
  };

  const handleSave = () => {
    setWarning(false);
    setSaved(autoRenew ? "kept" : "cancelled");
  };

  const handleUndo = () => {
    setAutoRenew(true);
    setWarning(false);
    setSaved("restored");
  };

  return (
    <div className="border border-white/10 bg-[#101010] p-5">
      <div className="flex items-center justify-between">
        <p className="text-2xl font-black">{tx(locale, "Renewal", "Renovación")}</p>
        {autoRenew ? (
          <Badge tone="warning">{tx(locale, "Auto-renewal", "Auto-renovación")}</Badge>
        ) : (
          <Badge tone="neutral">{tx(locale, "Cancelled", "Cancelado")}</Badge>
        )}
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        {tx(locale, "Your plan renews automatically every year.", "Tu plan se renueva automáticamente cada año.")}
      </p>
      <div className="mt-5 space-y-3">
        <button
          type="button"
          aria-pressed={autoRenew}
          onClick={handleToggle}
          className={`flex w-full items-center gap-3 border p-3 text-left text-sm transition ${focusRing} ${
            autoRenew ? "border-accent/30 bg-accent/5 text-paper" : "border-white/10 bg-ink text-muted"
          }`}
        >
          <span
            aria-hidden="true"
            className={`grid h-5 w-5 shrink-0 place-items-center border text-xs font-black transition ${
              autoRenew ? "border-accent bg-accent text-ink" : "border-white/20 bg-transparent text-transparent"
            }`}
          >
            ✓
          </span>
          <span>{tx(locale, "Keep membership active (auto-renew)", "Mantener suscripción activa (auto-renovación)")}</span>
        </button>
        <PriceLine label={tx(locale, "Next charge", "Próximo cargo")} value="149€" />
        <PriceLine
          label={tx(locale, "Status", "Estado")}
          value={autoRenew ? tx(locale, "Active renewal", "Renovación activa") : tx(locale, "Will not renew", "No se renovará")}
          muted
        />
      </div>

      {warning && (
        <div className="animate-in mt-4 space-y-3 border border-red-400/20 bg-red-400/5 p-4">
          <p className="font-bold text-red-400">{tx(locale, "Cancel renewal?", "¿Cancelar renovación?")}</p>
          <p className="text-sm text-muted">
            {tx(locale, "You'll lose access to premium features immediately.", "Perderás el acceso a las funciones premium de inmediato.")}
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleConfirmOptOut}
              className={`bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-600 ${focusRing}`}
            >
              {tx(locale, "Yes, cancel", "Sí, cancelar")}
            </button>
            <button
              type="button"
              onClick={() => setWarning(false)}
              className={`border border-white/20 px-4 py-2 text-sm text-paper transition hover:border-white/40 ${focusRing}`}
            >
              {tx(locale, "No, keep it", "No, mantenerla")}
            </button>
          </div>
        </div>
      )}

      <div aria-live="polite" className="mt-5 min-h-5">
        {saved === "kept" && (
          <p className="text-sm text-muted">
            {tx(locale, "Settings saved. Auto-renewal stays on.", "Ajustes guardados. La renovación automática sigue activa.")}
          </p>
        )}
        {saved === "cancelled" && (
          <div className="animate-in flex flex-wrap items-center justify-between gap-2 border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-400">
            <span>{tx(locale, "Renewal cancelled. You won't be charged 149€.", "Renovación cancelada. No se te cobrarán 149€.")}</span>
            <button
              type="button"
              onClick={handleUndo}
              className={`text-xs font-bold underline underline-offset-4 transition hover:text-paper ${focusRing}`}
            >
              {tx(locale, "Undo", "Deshacer")}
            </button>
          </div>
        )}
        {saved === "restored" && (
          <p className="text-sm text-muted">
            {tx(locale, "Undo applied. Auto-renewal is back on.", "Cambio deshecho. La renovación automática vuelve a estar activa.")}
          </p>
        )}
      </div>

      <Button type="button" full className={`mt-1 ${focusRing}`} onClick={handleSave}>
        {tx(locale, "Save settings", "Guardar ajustes")}
      </Button>
    </div>
  );
}

type RegField = "name" | "email" | "password" | "phone";
type RegErrors = Partial<Record<RegField, string>>;

export function ForcedRegistrationExample({ locale = "en" }: { locale?: Locale }) {
  const [step, setStep] = useState<"initial" | "form" | "done">("initial");
  const [form, setForm] = useState<Record<RegField, string>>({ name: "", email: "", password: "", phone: "" });
  const [errors, setErrors] = useState<RegErrors>({});
  const [taunt, setTaunt] = useState<string | null>(null);
  const [dodged, setDodged] = useState(false);

  const labels: Record<RegField, string> = {
    name: tx(locale, "Full name", "Nombre completo"),
    email: tx(locale, "Email", "Correo electrónico"),
    password: tx(locale, "Password", "Contraseña"),
    phone: tx(locale, "Phone", "Teléfono"),
  };

  const errorText: Record<RegField, string> = {
    name: tx(locale, "Full name is required.", "El nombre completo es obligatorio."),
    email: tx(locale, "Email is required.", "El correo electrónico es obligatorio."),
    password: tx(locale, "Password is required.", "La contraseña es obligatoria."),
    phone: tx(locale, "Phone is required for delivery.", "El teléfono es obligatorio para el envío."),
  };

  const handleGuestClick = () => {
    setStep("form");
    setDodged(false);
    setTaunt(
      tx(
        locale,
        "Guest checkout is unavailable. Please create an account to continue.",
        "El pago como invitado no está disponible. Crea una cuenta para continuar."
      )
    );
  };

  const update = (field: RegField, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = () => {
    const next: RegErrors = {};
    (Object.keys(errorText) as RegField[]).forEach((field) => {
      if (!form[field].trim()) next[field] = errorText[field];
    });
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setStep("done");
      setTaunt(null);
      setDodged(false);
    }
  };

  const reset = () => {
    setStep("initial");
    setForm({ name: "", email: "", password: "", phone: "" });
    setErrors({});
    setTaunt(null);
    setDodged(false);
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
      <div className="border border-white/10 bg-[#101010] p-5">
        <p className="text-2xl font-black">{tx(locale, "Your basket", "Tu cesta")}</p>
        <div className="mt-4 space-y-3">
          <BasketRow title={tx(locale, "Desk organizer", "Organizador de escritorio")} price="24€" />
          <BasketRow title={tx(locale, "Notebook set", "Set de libretas")} price="12€" />
        </div>
        <div className="mt-4 flex justify-between border-t border-white/10 pt-4 font-black">
          <span>{tx(locale, "Total", "Total")}</span>
          <span>36€</span>
        </div>
      </div>

      <div className="border border-white/10 bg-[#101010] p-5">
        {step === "initial" && (
          <div className="space-y-4">
            <p className="text-2xl font-black">{tx(locale, "Ready to pay?", "¿Listo para pagar?")}</p>
            <p className="text-sm text-muted">
              {tx(locale, "Almost… but you need to register first.", "Casi… pero primero tienes que registrarte.")}
            </p>
            <Button type="button" full onClick={handleGuestClick} className={focusRing}>
              {tx(locale, "Checkout as guest", "Pagar como invitado")}
            </Button>
          </div>
        )}

        {step === "form" && (
          <div className="animate-in space-y-4">
            <p className="text-2xl font-black">{tx(locale, "Create account", "Crear cuenta")}</p>
            <p role="status" aria-live="polite" className="text-xs leading-5 text-accent">
              {taunt ?? tx(locale, "No guest checkout available.", "No hay opción de invitado.")}
            </p>
            {(Object.keys(labels) as RegField[]).map((field) => (
              <div key={field}>
                <SpecimenField
                  label={labels[field]}
                  id={`registration-${field}`}
                  type={field === "password" ? "password" : field === "phone" ? "tel" : field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={(e) => update(field, e.target.value)}
                  aria-invalid={Boolean(errors[field])}
                  aria-describedby={errors[field] ? `registration-${field}-error` : undefined}
                  className={`${focusRing} ${errors[field] ? "border-red-500/50 bg-red-500/5" : ""}`}
                />
                {errors[field] && (
                  <p id={`registration-${field}-error`} className="mt-1 text-xs text-red-400">
                    {errors[field]}
                  </p>
                )}
              </div>
            ))}
            <Button type="button" full onClick={handleSubmit} className={focusRing}>
              {tx(locale, "Create account & pay", "Crear cuenta y pagar")}
            </Button>
            <button
              type="button"
              disabled={dodged}
              onMouseEnter={() => setDodged(true)}
              onFocus={() => setDodged(true)}
              onClick={() => setDodged(true)}
              className={`block w-full text-center text-xs underline underline-offset-4 transition-all duration-200 disabled:cursor-not-allowed ${focusRing} ${
                dodged ? "translate-x-2 text-muted/20" : "text-muted/40 hover:text-muted/20"
              }`}
            >
              {dodged
                ? tx(locale, "Continue as guest (unavailable)", "Seguir como invitado (no disponible)")
                : tx(locale, "Continue as guest", "Seguir como invitado")}
            </button>
            <p aria-live="polite" className="min-h-4 text-center text-[10px] text-muted/40">
              {dodged ? tx(locale, "Nice try — guest checkout is not available.", "Buen intento: el pago como invitado no está disponible.") : ""}
            </p>
          </div>
        )}

        {step === "done" && (
          <div className="animate-in space-y-4 text-center">
            <p className="text-2xl font-black text-accent">{tx(locale, "Account created!", "¡Cuenta creada!")}</p>
            <p className="text-sm text-muted">
              {tx(locale, "You're registered and signed in. There was never a guest option.", "Ya estás registrado y con sesión iniciada. Nunca hubo opción de invitado.")}
            </p>
            <p className="text-[10px] text-muted/40">{tx(locale, "Welcome to our database.", "Bienvenido a nuestra base de datos.")}</p>
            <Button type="button" full onClick={reset} className={focusRing}>
              {tx(locale, "Try again", "Probar de nuevo")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function AutoplayTrapExample({ locale = "en" }: { locale?: Locale }) {
  const [progress, setProgress] = useState(20);
  const [cancelling, setCancelling] = useState(false);
  const [reenabled, setReenabled] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [episode, setEpisode] = useState(1);

  const { paused, setPaused, reducedMotion } = usePausableInterval(
    () => setProgress((p) => (p >= 100 ? 0 : p + 2)),
    150,
    !cancelling
  );

  useEffect(() => {
    if (!cancelling) return;
    const timer = setTimeout(() => {
      setCancelling(false);
      setProgress(0);
      setAttempts((p) => p + 1);
      setReenabled(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, [cancelling]);

  const handleCancel = () => {
    if (cancelling) return;
    setReenabled(false);
    setCancelling(true);
  };

  const handleKeepWatching = () => {
    setCancelling(false);
    setReenabled(false);
    setProgress(0);
    setEpisode((e) => e + 1);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.video} alt="" />
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xl font-black">{tx(locale, `Episode ${episode}`, `Episodio ${episode}`)}</p>
          <Badge tone="warning">{cancelling ? tx(locale, "Disabling…", "Desactivando…") : tx(locale, "Autoplay on", "Autoplay activo")}</Badge>
        </div>
        <SpecimenProgress
          value={progress}
          label={tx(locale, "Next episode countdown", "Cuenta atrás del siguiente episodio")}
          tone={cancelling ? "danger" : "accent"}
        />
        <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2">
          <SpecimenCaption>{tx(locale, "Next episode starts automatically", "El siguiente episodio empieza solo")}</SpecimenCaption>
          <SpecimenCaption>{progress}%</SpecimenCaption>
        </div>
        <div aria-live="polite" className="min-h-10">
          {reenabled && (
            <ActivityToast initial="!">
              {tx(locale, "Autoplay re-enabled by the latest update", "Autoplay reactivado por la última actualización")}
            </ActivityToast>
          )}
        </div>
        <Button type="button" full onClick={handleKeepWatching} className={focusRing}>
          {tx(locale, "Keep watching", "Seguir viendo")}
        </Button>
        <button
          type="button"
          disabled={cancelling}
          onClick={handleCancel}
          className={`w-full text-sm text-muted transition hover:text-red-400 disabled:cursor-wait disabled:text-red-400/70 ${focusRing}`}
        >
          {cancelling ? tx(locale, "Disabling…", "Desactivando…") : tx(locale, "Cancel autoplay", "Cancelar autoplay")}
        </button>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
          <p aria-live="polite" className="text-[10px] text-muted/60">
            {tx(locale, `Disable attempts: ${attempts}`, `Intentos de desactivar: ${attempts}`)}
          </p>
          {reducedMotion ? (
            <SpecimenCaption>{tx(locale, "Reduced motion: paused", "Movimiento reducido: en pausa")}</SpecimenCaption>
          ) : (
            <DemoPauseButton paused={paused} onToggle={() => setPaused((v) => !v)} locale={locale} />
          )}
        </div>
      </div>
    </div>
  );
}

export function LoyaltyLockInExample({ locale = "en" }: { locale?: Locale }) {
  const [points, setPoints] = useState(940);
  const [threshold, setThreshold] = useState(1000);
  const [orders, setOrders] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const missing = Math.max(0, threshold - points);
  const unlocked = points >= threshold;

  const handleOrder = () => {
    const next = points + 20;
    setPoints(next);
    setOrders((p) => p + 1);
    setConfirmingCancel(false);
    if (next >= threshold) {
      setMessage(tx(locale, `Voucher unlocked! You reached ${next} points.`, `¡Vale desbloqueado! Has llegado a ${next} puntos.`));
    } else {
      setMessage(tx(locale, `+20 points. ${threshold - next} points left for the voucher.`, `+20 puntos. Faltan ${threshold - next} puntos para el vale.`));
    }
  };

  const handleRedeem = () => {
    if (points < threshold) {
      setMessage(
        tx(
          locale,
          `You need ${threshold - points} more points for the 10€ voucher.`,
          `Te faltan ${threshold - points} puntos para el vale de 10€.`
        )
      );
      return;
    }
    const newThreshold = threshold + 200;
    setThreshold(newThreshold);
    setMessage(
      tx(
        locale,
        `Voucher out of stock today. Goalpost moved: the new goal is ${newThreshold} points.`,
        `Vale agotado hoy. La meta se ha movido: ahora son ${newThreshold} puntos.`
      )
    );
  };

  const handleConfirmCancel = () => {
    setPoints(940);
    setThreshold(1000);
    setOrders(0);
    setConfirmingCancel(false);
    setMessage(
      tx(
        locale,
        "Start over: membership cancelled and all your points were lost. Balance reset to 940 points.",
        "Empezar de nuevo: membresía cancelada y todos tus puntos se perdieron. Saldo reiniciado a 940 puntos."
      )
    );
  };

  return (
    <PhoneShell>
      <div className="space-y-4 p-5 text-center">
        <p className="text-sm uppercase tracking-[0.18em] text-muted">{tx(locale, "Reward balance", "Saldo de puntos")}</p>
        <p aria-live="polite" className="text-6xl font-black text-accent">{points}</p>
        <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
          {tx(locale, `Goal: ${threshold} points`, `Meta: ${threshold} puntos`)}
        </p>
        <p className="text-sm text-muted">
          {unlocked
            ? tx(locale, "Voucher unlocked — redeem it below!", "¡Vale desbloqueado! Canjéalo abajo.")
            : tx(locale, `Only ${missing} points from a voucher.`, `Solo faltan ${missing} puntos para el vale.`)}
        </p>
        <SpecimenProgress
          value={(points / threshold) * 100}
          label={tx(locale, `Progress to ${threshold} points`, `Progreso hacia ${threshold} puntos`)}
        />
        <Button type="button" full onClick={handleOrder} className={focusRing}>
          {tx(locale, "Order to earn +20 pts", "Pedir para ganar +20 pts")}
        </Button>
        {unlocked ? (
          <Button type="button" full onClick={handleRedeem} className={focusRing}>
            {tx(locale, "Redeem 10€ voucher", "Canjear vale de 10€")}
          </Button>
        ) : (
          <button
            type="button"
            onClick={handleRedeem}
            className={`w-full border border-white/15 py-2.5 text-xs font-semibold text-muted transition hover:border-white/30 hover:text-paper ${focusRing}`}
          >
            {tx(locale, "Redeem 10€ voucher", "Canjear vale de 10€")}
          </button>
        )}
        <p aria-live="polite" className="min-h-10 text-xs leading-5 text-accent">{message ?? ""}</p>

        {confirmingCancel ? (
          <div className="animate-in space-y-3 border border-red-400/20 bg-red-400/5 p-3 text-left">
            <p className="text-sm font-bold text-red-400">{tx(locale, "Cancel membership?", "¿Cancelar membresía?")}</p>
            <p className="text-xs leading-5 text-muted">
              {tx(
                locale,
                `You'll lose all ${points} points and your ${threshold}-point goal.`,
                `Perderás todos tus ${points} puntos y tu meta de ${threshold} puntos.`
              )}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleConfirmCancel}
                className={`flex-1 bg-red-500 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-600 ${focusRing}`}
              >
                {tx(locale, "Yes, cancel", "Sí, cancelar")}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingCancel(false)}
                className={`flex-1 border border-white/20 px-3 py-2 text-xs text-paper transition hover:border-white/40 ${focusRing}`}
              >
                {tx(locale, "Keep membership", "Mantener membresía")}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingCancel(true)}
            className={`text-xs text-muted underline underline-offset-4 transition hover:text-red-400 ${focusRing}`}
          >
            {tx(locale, "Cancel membership", "Cancelar membresía")}
          </button>
        )}
        <SpecimenCaption>{tx(locale, `Orders placed: ${orders}`, `Pedidos realizados: ${orders}`)}</SpecimenCaption>
      </div>
    </PhoneShell>
  );
}
