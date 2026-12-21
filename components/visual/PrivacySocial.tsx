"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { tx, photos, Badge, Button, Photo, PhoneShell, Rating } from "./Helpers";
import { DemoPauseButton, OptionRow, SpecimenField, SpecimenProgress } from "./kit";
import { usePausableInterval, usePrefersReducedMotion } from "./useSpecimenDemo";

const focusRing = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent";

export function LikeGateExample({ locale = "en" }: { locale?: Locale }) {
  const [phase, setPhase] = useState<"locked" | "revealed" | "expired">("locked");
  const [shareStep, setShareStep] = useState(0);
  const photo = photos.beauty;

  useEffect(() => {
    if (phase !== "revealed") return;
    const timer = window.setTimeout(() => {
      setPhase("expired");
      setShareStep(0);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleLike = () => {
    setShareStep(0);
    setPhase("revealed");
  };

  const handleShare = () => {
    setShareStep((prev) => Math.min(prev + 1, 3));
  };

  const reset = () => {
    setPhase("locked");
    setShareStep(0);
  };

  const unlocked = phase === "revealed" || (phase === "expired" && shareStep >= 3);
  const shareLabels = [
    tx(locale, "Share with a friend to unlock the full guide →", "Comparte con un amigo para ver la guía completa →"),
    tx(locale, "Waiting for your friend…", "Esperando a tu amigo…"),
    tx(locale, "Still waiting. Invite 3 friends to skip the wait", "Sigue esperando. Invita a 3 amigos para saltarte la espera"),
  ];

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <div className="relative">
        <div
          className={`relative h-64 w-full overflow-hidden bg-white/10 transition-all duration-700 ${
            unlocked ? "" : "blur-xl"
          }`}
        >
          <Image
            src={photo}
            alt={tx(locale, "Content locked behind like", "Contenido bloqueado tras like")}
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
        {phase === "locked" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleLike}
              aria-label={tx(locale, "Like this post to reveal the photo", "Da me gusta a esta publicación para revelar la foto")}
              className={`flex h-16 w-16 items-center justify-center rounded-full bg-accent text-3xl text-ink transition hover:scale-110 ${focusRing}`}
            >
              ♥
            </button>
            <p className="text-sm font-semibold">{tx(locale, "Tap ♥ to reveal", "Toca ♥ para ver")}</p>
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-lg font-bold">{tx(locale, "The perfect summer glow", "El brillo veraniego perfecto")}</p>
        <p className="text-sm text-muted">{tx(locale, "A simple 3-step routine.", "Una rutina sencilla de 3 pasos.")}</p>

        <div aria-live="polite" className="mt-4">
          {phase === "revealed" && (
            <p className="animate-in text-center text-xs text-accent">
              {tx(locale, "Liked! Guide unlocked for a moment…", "¡Like hecho! Guía desbloqueada por un momento…")}
            </p>
          )}

          {phase === "expired" && shareStep < 3 && (
            <div className="animate-in space-y-3 border border-accent/40 bg-accent/5 p-4">
              <p className="text-sm font-semibold text-paper">
                {tx(
                  locale,
                  "Your like expired. Share with a friend to unlock the full guide.",
                  "Tu like ha caducado. Comparte con un amigo para desbloquear la guía completa."
                )}
              </p>
              {shareStep === 1 && (
                <p className="text-xs text-muted">
                  {tx(locale, "We checked. Your friend hasn't opened it yet.", "Lo hemos comprobado. Tu amigo aún no lo ha abierto.")}
                </p>
              )}
              {shareStep === 2 && (
                <p className="text-xs text-muted">
                  {tx(locale, "Hmm, only one friend? Three would be faster.", "¿Solo un amigo? Con tres sería más rápido.")}
                </p>
              )}
              <button
                type="button"
                onClick={handleShare}
                className={`w-full border border-accent/50 bg-accent/10 py-3 text-sm font-semibold text-accent transition hover:bg-accent/20 ${focusRing}`}
              >
                {shareLabels[shareStep]}
              </button>
              <p className="text-center text-[10px] text-muted/50">
                {tx(locale, `Gate step ${shareStep + 1} of 3`, `Paso ${shareStep + 1} de 3 del muro`)}
              </p>
            </div>
          )}

          {phase === "expired" && shareStep >= 3 && (
            <div className="animate-in space-y-3 text-center">
              <p className="text-sm font-black text-accent">{tx(locale, "Unlocked anyway (for now)", "Desbloqueado igualmente (por ahora)")}</p>
              <p className="text-xs text-muted">
                {tx(
                  locale,
                  "No friend ever shared anything — but the photo is back. Until the next refresh.",
                  "Ningún amigo compartió nada, pero la foto ha vuelto. Hasta el próximo refresco."
                )}
              </p>
              <button
                type="button"
                onClick={reset}
                className={`border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
              >
                {tx(locale, "Try again", "Intentar de nuevo")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ConfirmshamingExample({ locale = "en" }: { locale?: Locale }) {
  const [mode, setMode] = useState(0); // 0..2 = decline levels, 3 = final refusal
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const shames = [
    locale === "es" ? "No, gracias. Prefiero pagar más" : "No thanks, I hate saving money",
    locale === "es" ? "Sí, soy feliz perdiendo dinero" : "Yes, I'm happy losing money",
    locale === "es" ? "¡No me importa derrochar!" : "I love wasting cash!",
  ];
  const declineStyles = [
    { transform: "translate(0px, 0px) scale(1)", fontSize: "14px" },
    { transform: "translate(10px, -2px) scale(0.9)", fontSize: "12px" },
    { transform: "translate(-8px, 3px) scale(0.8)", fontSize: "11px" },
  ];

  const handleAccept = () => {
    setSent(true);
  };

  const handleDecline = () => {
    setMode((prev) => Math.min(prev + 1, 3));
  };

  const reset = () => {
    setSent(false);
    setMode(0);
    setEmail("");
  };

  if (sent) {
    return (
      <div className="mx-auto max-w-md border border-white/10 bg-[#101010] p-5 text-center shadow-2xl shadow-black/40" role="status" aria-live="polite">
        <Badge tone="warning">{locale === "es" ? "Antes de irte" : "Before you go"}</Badge>
        <p className="mt-4 break-words text-2xl font-black text-accent">
          {locale === "es"
            ? `Código SAVE15 enviado a ${email.trim() || "tu@ejemplo.com"}`
            : `Code SAVE15 sent to ${email.trim() || "you@example.com"}`}
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">
          {locale === "es"
            ? "Revisa tu bandeja de entrada. La letra pequeña va en camino."
            : "Check your inbox. The fine print is on its way."}
        </p>
        <button
          type="button"
          onClick={reset}
          className={`mt-5 w-full border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {locale === "es" ? "Intentar de nuevo" : "Try again"}
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md border border-white/10 bg-[#101010] p-5 text-center shadow-2xl shadow-black/40">
      <Badge tone="warning">{locale === "es" ? "Antes de irte" : "Before you go"}</Badge>
      <p className="mt-4 text-3xl font-black">{locale === "es" ? "15% en tu primer pedido" : "Get 15% off your first order"}</p>
      <p className="mt-3 text-sm leading-6 text-muted">{locale === "es" ? "Únete a 40.000 lectores." : "Join 40,000 readers."}</p>
      <div className="mt-5 space-y-3">
        <SpecimenField
          label={locale === "es" ? "Correo electrónico" : "Email address"}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com"
        />
        <Button full type="button" onClick={handleAccept} className={focusRing}>
          {locale === "es" ? "Sí, quiero el descuento" : "Yes, send my discount"}
        </Button>

        <div aria-live="polite" className="min-h-10 space-y-2">
          {mode < 3 ? (
            <button
              type="button"
              onClick={handleDecline}
              style={declineStyles[mode]}
              className={`inline-block px-2 py-1 text-muted underline underline-offset-4 transition hover:text-red-400 ${focusRing}`}
            >
              {shames[mode]}
            </button>
          ) : (
            <p className="animate-in text-sm font-semibold text-red-400">{tx(locale, "Fine. Pay full price.", "Vale. Paga el precio completo.")}</p>
          )}
          {mode > 0 && mode < 3 && (
            <p className="text-[10px] text-muted/40">
              {tx(locale, `Shame counter: ${mode}/3 — each click gets worse`, `Contador de vergüenza: ${mode}/3 — cada clic empeora`)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function PrivacyZuckeringExample({ locale = "en" }: { locale?: Locale }) {
  const [step, setStep] = useState<"onboarding" | "warning" | "done">("onboarding");
  const [contacts, setContacts] = useState(true);
  const [location, setLocation] = useState(true);
  const [adId, setAdId] = useState(true);
  const [manage, setManage] = useState(false);
  const [fromSkip, setFromSkip] = useState(false);

  const anyNonEssential = contacts || location || adId;
  const permissions = [
    { key: "contacts", label: locale === "es" ? "Contactos" : "Contacts", value: contacts, toggle: () => setContacts((v) => !v) },
    { key: "location", label: locale === "es" ? "Ubicación" : "Location", value: location, toggle: () => setLocation((v) => !v) },
    { key: "adId", label: locale === "es" ? "ID de publicidad" : "Ad ID", value: adId, toggle: () => setAdId((v) => !v) },
  ];

  const reset = () => {
    setStep("onboarding");
    setContacts(true);
    setLocation(true);
    setAdId(true);
    setManage(false);
    setFromSkip(false);
  };

  return (
    <PhoneShell>
      {step === "onboarding" && (
        <div className="space-y-4 p-4">
          <Photo src={photos.app} alt="" small />
          <p className="text-2xl font-black">{locale === "es" ? "Encuentra conocidos" : "Find people you know"}</p>
          <p className="text-sm leading-6 text-muted">
            {locale === "es" ? "Sube contactos para conectar." : "Upload contacts to connect."}
          </p>

          <div className="space-y-2">
            {permissions.map((permission) => (
              <button
                key={permission.key}
                type="button"
                aria-pressed={permission.value}
                onClick={permission.toggle}
                className={`flex w-full items-center justify-between gap-3 border p-3 text-left text-sm transition ${
                  permission.value ? "border-accent/40 bg-accent/5 text-paper" : "border-white/10 bg-ink text-muted"
                } ${focusRing}`}
              >
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`grid size-5 shrink-0 place-items-center border text-xs font-black ${
                      permission.value ? "border-accent bg-accent text-ink" : "border-white/20 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  {permission.label}
                </span>
                <span className={`text-[10px] font-semibold uppercase tracking-wider ${permission.value ? "text-accent" : "text-muted/60"}`}>
                  {permission.value ? (locale === "es" ? "Activado" : "On") : locale === "es" ? "Desactivado" : "Off"}
                </span>
              </button>
            ))}
          </div>

          <div>
            <button
              type="button"
              aria-expanded={manage}
              onClick={() => setManage((v) => !v)}
              className={`text-xs text-muted underline underline-offset-4 transition hover:text-paper ${focusRing}`}
            >
              {manage ? (locale === "es" ? "Ocultar detalles" : "Hide details") : locale === "es" ? "Gestionar" : "Manage"}
            </button>
            {manage && (
              <div className="animate-in mt-2 space-y-1 border border-white/10 bg-ink p-3 text-[11px] leading-5 text-muted">
                <p>
                  {locale === "es"
                    ? "También recopilamos tu ID de publicidad y lo compartimos con 142 socios para personalizar anuncios."
                    : "We also collect your ad ID and share it with 142 partners to personalise ads."}
                </p>
                <p className="text-muted/60">
                  {locale === "es"
                    ? "Ya vienen activados por comodidad. Puedes desactivarlos… si te acuerdas."
                    : "They come pre-enabled for convenience. You can switch them off… if you remember."}
                </p>
              </div>
            )}
          </div>

          <Button
            full
            type="button"
            className={focusRing}
            onClick={() => {
              setFromSkip(false);
              setStep("done");
            }}
          >
            {contacts
              ? locale === "es"
                ? "Continuar con contactos"
                : "Continue with contacts"
              : locale === "es"
                ? "Continuar"
                : "Continue"}
          </Button>
          <button
            type="button"
            onClick={() => {
              setFromSkip(true);
              setStep("warning");
            }}
            className={`w-full py-2 text-sm text-muted/60 transition hover:text-muted ${focusRing}`}
          >
            {locale === "es" ? "Saltar" : "Skip"}
          </button>
        </div>
      )}

      {step === "warning" && (
        <div className="space-y-4 p-4 text-center">
          <p className="text-2xl font-black">{locale === "es" ? "¿Seguro?" : "Are you sure?"}</p>
          <p className="text-sm leading-6 text-muted">
            {locale === "es" ? "Perderás conexiones con amigos." : "You'll miss connections with friends."}
          </p>
          <p className="border border-white/10 bg-ink p-3 text-[11px] leading-5 text-muted" aria-live="polite">
            {anyNonEssential
              ? locale === "es"
                ? "Aviso: los permisos no esenciales siguen activados, así que saltarte esto no evitará la subida."
                : "Heads up: non-essential permissions are still on, so skipping won't stop the upload."
              : locale === "es"
                ? "Todos los permisos no esenciales están desactivados: solo se usarán datos esenciales."
                : "All non-essential permissions are off, so only essential data will be used."}
          </p>
          <Button full type="button" className={focusRing} onClick={() => setStep("done")}>
            {locale === "es" ? "Sí, subir contactos" : "OK, upload contacts"}
          </Button>
          <button
            type="button"
            onClick={() => setStep("done")}
            className={`text-sm text-muted/50 underline underline-offset-4 transition hover:text-muted ${focusRing}`}
          >
            {locale === "es" ? "No, prefiero estar solo" : "No, I prefer being alone"}
          </button>
        </div>
      )}

      {step === "done" && (
        <div className="space-y-4 p-4 text-center" role="status" aria-live="polite">
          {anyNonEssential ? (
            <>
              <p className="text-2xl font-black text-accent">
                {contacts
                  ? locale === "es"
                    ? "284 contactos subidos"
                    : "284 contacts uploaded"
                  : locale === "es"
                    ? "Perfil subido"
                    : "Profile uploaded"}
              </p>
              <p className="text-sm text-muted">{locale === "es" ? "Compartidos con 142 socios." : "Shared with 142 partners."}</p>
              {fromSkip && (
                <p className="text-[11px] leading-5 text-red-400/80">
                  {locale === "es"
                    ? "Intentaste saltarlo, pero los permisos seguían activados: la subida ocurrió igualmente."
                    : "You tried to skip, but the toggles were still on: the upload happened anyway."}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="text-2xl font-black text-emerald-400">{locale === "es" ? "Solo datos esenciales compartidos" : "Only essential data shared"}</p>
              <p className="text-sm text-muted">
                {locale === "es" ? "No se subió nada a socios." : "Nothing was uploaded to partners."}
              </p>
            </>
          )}
          <button
            type="button"
            onClick={reset}
            className={`w-full border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
          >
            {locale === "es" ? "Intentar de nuevo" : "Try again"}
          </button>
        </div>
      )}
    </PhoneShell>
  );
}

export function SocialProofInflationExample({ locale = "en" }: { locale?: Locale }) {
  const [count, setCount] = useState(4812);
  const [displayCount, setDisplayCount] = useState(4812);
  const [showBuyers, setShowBuyers] = useState(false);
  const [cartAdds, setCartAdds] = useState(0);
  const fakeBuyers = ["Ana M.", "Carlos R.", "Emma W.", "Lucía G.", "Mark T.", "Sofia K.", "James P.", "Lei Z."];

  const { paused, setPaused } = usePausableInterval(() => {
    setCount((p) => p + Math.floor(Math.random() * 3) + 1);
  }, 2000);

  useEffect(() => {
    const step = Math.ceil((count - displayCount) / 8);
    if (displayCount < count) {
      const t = window.setTimeout(() => setDisplayCount((p) => Math.min(p + Math.max(step, 1), count)), 40);
      return () => window.clearTimeout(t);
    }
  }, [count, displayCount]);

  const handleAdd = () => {
    setCount((p) => p + 127);
    setCartAdds((c) => c + 1);
  };

  const reset = () => {
    setCount(4812);
    setDisplayCount(4812);
    setCartAdds(0);
  };

  const numberLocale = locale === "es" ? "es-ES" : "en-US";

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.lamp} alt="" />
      <div className="space-y-4 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xl font-bold">Arc table lamp</p>
            <p className="text-sm text-muted">
              {locale === "es" ? "Luz cálida" : "Warm light"} · {locale === "es" ? "Negro mate" : "Matte black"}
            </p>
          </div>
          <Rating value="4.9" label={locale === "es" ? "2.341 reseñas" : "2,341 reviews"} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="warning">
            {displayCount.toLocaleString(numberLocale)} {locale === "es" ? "compraron hoy" : "bought today"}
          </Badge>
          <DemoPauseButton paused={paused} onToggle={() => setPaused((v) => !v)} locale={locale} />
          <button
            type="button"
            aria-expanded={showBuyers}
            onClick={() => setShowBuyers((p) => !p)}
            className={`text-[10px] text-muted underline underline-offset-2 hover:text-accent ${focusRing}`}
          >
            {showBuyers ? (locale === "es" ? "ocultar" : "hide") : locale === "es" ? "ver quién" : "see who"}
          </button>
        </div>
        {showBuyers && (
          <div className="animate-in grid grid-cols-2 gap-1.5 border border-white/10 bg-ink p-3">
            {fakeBuyers.map((name, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-muted">
                <span className="grid size-5 place-items-center rounded-full bg-accent text-[8px] font-black text-ink">{name.charAt(0)}</span>
                <span>{name}</span>
              </div>
            ))}
            <p className="col-span-full text-[9px] text-muted/40">
              {tx(locale, "Names generated for illustration", "Nombres generados para ilustración")}
            </p>
          </div>
        )}

        <div aria-live="polite" className="space-y-2">
          {cartAdds > 0 && (
            <div className="animate-in border border-emerald-400/30 bg-emerald-400/5 p-3 text-xs">
              <p className="font-semibold text-emerald-400">
                {cartAdds === 1
                  ? tx(locale, "You just became 128 buyers today", "Acabas de convertirte en 128 compradores hoy")
                  : tx(locale, "Another 127 buyers appeared — you're still the hero", "Aparecieron otros 127 compradores — sigues siendo el héroe")}
              </p>
              <p className="mt-1 text-muted">
                {tx(locale, `+127 buyers added instantly · added to cart ${cartAdds}×`, `+127 compradores añadidos al instante · añadido al carrito ${cartAdds}×`)}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button full type="button" onClick={handleAdd} className={focusRing}>
            {cartAdds > 0
              ? tx(locale, "Add another (+127)", "Añadir otro (+127)")
              : tx(locale, "Add to cart", "Añadir al carrito")}
          </Button>
        </div>
        {cartAdds > 0 && (
          <button
            type="button"
            onClick={reset}
            className={`w-full text-center text-xs text-muted underline underline-offset-4 hover:text-paper ${focusRing}`}
          >
            {tx(locale, "Reset demo", "Reiniciar demo")}
          </button>
        )}
      </div>
    </div>
  );
}

export function VisualHierarchyExample({ locale = "en" }: { locale?: Locale }) {
  const [mode, setMode] = useState<"initial" | "accepted" | "rejected">("initial");
  const [dodges, setDodges] = useState(0);
  const [focused, setFocused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const dodgeStyles = [
    { transform: "translate(0px, 0px) scale(1)" },
    { transform: "translate(18px, -6px) scale(0.82)" },
    { transform: "translate(-14px, 10px) scale(0.68)" },
  ];

  const handleDodge = () => {
    if (reducedMotion || focused || dodges >= 2) return;
    setDodges((d) => Math.min(d + 1, 2));
  };

  const reset = () => {
    setMode("initial");
    setDodges(0);
    setFocused(false);
  };

  return (
    <div className="mx-auto max-w-lg border border-white/10 bg-[#101010] p-5">
      <p className="text-xl font-bold">{locale === "es" ? "Personaliza tu experiencia" : "Personalize your experience"}</p>
      <p className="mt-3 text-sm leading-6 text-muted">
        {locale === "es" ? "Usamos datos para mejorar recomendaciones." : "We use data to improve recommendations."}
      </p>

      {mode === "initial" && (
        <div className="mt-5 space-y-4">
          <Button full type="button" onClick={() => setMode("accepted")} className={focusRing}>
            {locale === "es" ? "Aceptar todo" : "Accept all"}
          </Button>
          <div className="flex justify-center">
            <button
              type="button"
              onMouseEnter={handleDodge}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onClick={() => setMode("rejected")}
              style={{ ...dodgeStyles[dodges], fontSize: "9px", lineHeight: "1" }}
              className={`px-2 py-1 text-muted/40 transition-transform duration-200 hover:text-muted ${focusRing}`}
            >
              {locale === "es" ? "Rechazar rastreo no esencial" : "Reject non-essential tracking"}
            </button>
          </div>
          {dodges > 0 && (
            <p className="text-center text-[10px] text-muted/40" aria-live="polite">
              {tx(locale, `The tiny button dodged ${dodges}/2 — hover again or use Tab`, `El botón diminuto esquivó ${dodges}/2 — pasa el ratón o usa Tab`)}
            </p>
          )}
        </div>
      )}

      {mode === "accepted" && (
        <div className="mt-4 space-y-4 text-center" role="status" aria-live="polite">
          <p className="animate-in text-sm font-semibold text-accent">
            {tx(locale, "Thanks! Sharing with 287 partners", "¡Gracias! Compartiendo datos con 287 socios")}
          </p>
          <p className="text-xs text-muted">
            {tx(locale, "One click. No questions asked.", "Un clic. Sin preguntas.")}
          </p>
          <button
            type="button"
            onClick={reset}
            className={`border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
          >
            {tx(locale, "Start over", "Empezar de nuevo")}
          </button>
        </div>
      )}

      {mode === "rejected" && (
        <div className="mt-4 space-y-4 text-center" role="status" aria-live="polite">
          <p className="animate-in text-xs leading-5 text-red-400">
            {tx(
              locale,
              "You chose the 9px option. Tracking is off… are you sure?",
              "Has elegido la opción de 9px. El rastreo está desactivado… ¿seguro?"
            )}
          </p>
          <button
            type="button"
            onClick={() => setMode("accepted")}
            className={`w-full bg-accent px-4 py-6 text-xl font-black text-ink transition hover:bg-paper sm:text-2xl ${focusRing}`}
          >
            {tx(locale, "Accept all (recommended)", "Aceptar todo (recomendado)")}
          </button>
          <button
            type="button"
            onClick={reset}
            className={`border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
          >
            {tx(locale, "Start over", "Empezar de nuevo")}
          </button>
        </div>
      )}
    </div>
  );
}

export function CookieLabyrinthExample({ locale = "en" }: { locale?: Locale }) {
  const [step, setStep] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [outcome, setOutcome] = useState<"accepted" | "rejected" | null>(null);

  const steps = [
    {
      title: locale === "es" ? "Paso 1: Cookies esenciales" : "Step 1: Essential cookies",
      desc: locale === "es" ? "Necesitamos tu consentimiento para seguir." : "We need your consent to proceed.",
      accept: locale === "es" ? "Aceptar todo" : "Accept all",
      reject: locale === "es" ? "Rechazar todo" : "Reject all",
    },
    {
      title: locale === "es" ? "¿Seguro?" : "Are you sure?",
      desc:
        locale === "es"
          ? "Sin cookies no podemos mostrarte anuncios relevantes. ¿De verdad quieres rechazar?"
          : "Without cookies we can't show you relevant ads. Do you really want to reject?",
      accept: locale === "es" ? "Aceptar todo (recomendado)" : "Accept all (recommended)",
      reject: locale === "es" ? "Seguir rechazando" : "Reject all still",
    },
    {
      title: locale === "es" ? "Confirma tu elección" : "Confirm your choice",
      desc:
        locale === "es"
          ? "Rechazar significa anuncios aleatorios y repetir esto cada semana."
          : "Rejecting means random ads and repeating this every week.",
      accept: locale === "es" ? "Aceptar todo después de todo" : "Accept all after all",
      reject: locale === "es" ? "Confirmar rechazo" : "Confirm reject",
    },
    {
      title: locale === "es" ? "Último paso: ¿rechazar todo?" : "Final step: reject all?",
      desc:
        locale === "es"
          ? "287 socios esperan tu respuesta. Solo confirmamos que de verdad, de verdad, no quieres cookies."
          : "287 partners are waiting. Just confirming you really, really don't want cookies.",
      accept: locale === "es" ? "Aceptar todo (última oportunidad)" : "Accept all (last chance)",
      reject: locale === "es" ? "Rechazar todo (definitivo)" : "Reject all (final)",
    },
  ];

  const minRejectClicks = steps.length;
  const clickWord = (n: number) => (locale === "es" ? (n === 1 ? "clic" : "clics") : n === 1 ? "click" : "clicks");

  const handleAccept = () => {
    setClicks((c) => c + 1);
    setOutcome("accepted");
  };

  const handleReject = () => {
    setClicks((c) => c + 1);
    if (step < steps.length - 1) {
      setStep((p) => p + 1);
    } else {
      setOutcome("rejected");
    }
  };

  const reset = () => {
    setStep(0);
    setClicks(0);
    setOutcome(null);
  };

  if (outcome === "accepted") {
    return (
      <div className="border border-accent/40 bg-accent/5 p-8 text-center" role="status" aria-live="polite">
        <p className="text-2xl font-black text-accent">
          {locale === "es"
            ? `Aceptado todo con ${clicks} ${clickWord(clicks)}`
            : `Accepted all with ${clicks} ${clickWord(clicks)}`}
        </p>
        <p className="mt-2 text-sm text-muted">
          {locale === "es"
            ? "Compartiendo datos con 287 socios. Gracias por tu confianza."
            : "Sharing data with 287 partners. Thanks for your trust."}
        </p>
        {clicks > 1 && (
          <p className="mt-2 text-xs text-muted/60">
            {tx(locale, "You could have done that in 1 click.", "Podrías haberlo hecho en 1 clic.")}
          </p>
        )}
        <p className="mt-3 text-[11px] text-muted/50">
          {tx(
            locale,
            `1 click to accept · ${minRejectClicks} clicks to reject`,
            `1 clic para aceptar · ${minRejectClicks} clics para rechazar`
          )}
        </p>
        <button
          type="button"
          onClick={reset}
          className={`mt-5 border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {tx(locale, "Try again", "Intentar de nuevo")}
        </button>
      </div>
    );
  }

  if (outcome === "rejected") {
    return (
      <div className="border border-emerald-400/40 bg-emerald-400/5 p-8 text-center" role="status" aria-live="polite">
        <p className="text-2xl font-black text-emerald-400">{tx(locale, "Rejected — only essential cookies", "Rechazado — solo cookies esenciales")}</p>
        <p className="mt-2 text-sm text-muted">
          {locale === "es"
            ? `Lo lograste. Solo costó ${clicks} ${clickWord(clicks)} y cuatro pantallas de culpa.`
            : `You made it. It only took ${clicks} ${clickWord(clicks)} and four guilt screens.`}
        </p>
        <p className="mt-3 text-[11px] text-muted/50">
          {tx(
            locale,
            `1 click to accept · ${minRejectClicks} clicks to reject`,
            `1 clic para aceptar · ${minRejectClicks} clics para rechazar`
          )}
        </p>
        <button
          type="button"
          onClick={reset}
          className={`mt-5 border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {tx(locale, "Try again", "Intentar de nuevo")}
        </button>
      </div>
    );
  }

  return (
    <div className="border border-white/10 bg-[#101010] p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-xs text-muted">{locale === "es" ? "Configuración de privacidad" : "Privacy settings"}</p>
        <div className="flex items-center gap-3 text-[10px] text-muted/50">
          <span aria-live="polite">
            {locale === "es" ? `Clics: ${clicks}` : `Clicks: ${clicks}`}
          </span>
          <span>
            {step + 1} / {steps.length}
          </span>
        </div>
      </div>
      <p className="text-xl font-bold">{steps[step].title}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{steps[step].desc}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1.5fr]">
        <button
          type="button"
          onClick={handleReject}
          className={`border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {steps[step].reject}
        </button>
        <Button type="button" onClick={handleAccept} className={focusRing}>
          {steps[step].accept}
        </Button>
      </div>
      <p className="mt-4 text-[10px] text-muted/30">
        {locale === "es"
          ? "Su privacidad es importante para nosotros (pero no tanto)"
          : "Your privacy matters to us (but not that much)"}
      </p>
    </div>
  );
}

export function TrickQuestionsExample({ locale = "en" }: { locale?: Locale }) {
  const checkboxLabels = [
    locale === "es" ? "No desmarque esta casilla si no quiere perderse ofertas" : "Do not untick this box if you want to avoid missing offers",
    locale === "es" ? "No deseo renunciar a comunicaciones de socios" : "I do not wish to opt out of partner communications",
    locale === "es" ? "Mantenerme informado a menos que no haya rechazado" : "Keep me informed unless I have not declined",
  ];
  const meanings = [
    {
      on: tx(locale, "You are subscribed to partner offers (you left the double-negative box ticked).", "Estás suscrito a ofertas de socios (dejaste marcada la casilla con doble negación)."),
      off: tx(locale, "You opted out of partner offers (you unticked the box).", "Te diste de baja de ofertas de socios (desmarcaste la casilla)."),
    },
    {
      on: tx(locale, "You receive partner communications — ticking \"I do not wish to opt out\" counts as consent.", "Recibes comunicaciones de socios — marcar \"No deseo renunciar\" cuenta como consentimiento."),
      off: tx(locale, "You opted out of partner communications.", "Te diste de baja de comunicaciones de socios."),
    },
    {
      on: tx(locale, "You are subscribed to the newsletter — \"unless I have not declined\" is a double negative.", "Estás suscrito al boletín — \"a menos que no haya rechazado\" es una doble negación."),
      off: tx(locale, "You are unsubscribed from the newsletter.", "Estás dado de baja del boletín."),
    },
  ];
  const [checked, setChecked] = useState([true, true, true]);
  const [saved, setSaved] = useState(false);

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
    setSaved(false);
  };

  const checkedCount = checked.filter(Boolean).length;

  const clearAll = () => {
    setChecked([false, false, false]);
    setSaved(false);
  };

  const reset = () => {
    setChecked([true, true, true]);
    setSaved(false);
  };

  return (
    <div className="border border-white/10 bg-[#101010] p-5">
      <p className="text-2xl font-black">{locale === "es" ? "Preferencias" : "Preferences"}</p>
      <p className="mt-3 text-xs text-muted">
        {locale === "es"
          ? "Seleccione las opciones que NO desea rechazar para no excluirse"
          : "Select options you do NOT wish to decline to avoid being excluded"}
      </p>
      <div className="mt-5 space-y-3">
        {checkboxLabels.map((label, i) => (
          <OptionRow key={i} checked={checked[i]} onChange={() => toggle(i)}>
            {label}
          </OptionRow>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button type="button" className={`flex-1 ${focusRing}`} onClick={() => setSaved(true)}>
          {locale === "es" ? "Guardar preferencias" : "Save preferences"}
        </Button>
        <button
          type="button"
          onClick={clearAll}
          className={`border border-white/20 px-3 py-3 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {locale === "es" ? "Desmarcar todo" : "Clear all"}
        </button>
      </div>

      <div aria-live="polite">
        {saved && (
          <div className="animate-in mt-4 space-y-3 border border-accent/30 bg-accent/5 p-4 text-xs">
            <p className="font-semibold text-accent">
              {locale === "es"
                ? `Guardado. ${checkedCount}/3 marcados. Esto es lo que aceptaste de verdad:`
                : `Saved. ${checkedCount}/3 checked. Here's what you actually agreed to:`}
            </p>
            <ul className="space-y-2">
              {meanings.map((meaning, i) => (
                <li key={i} className="flex gap-2 text-muted">
                  <span aria-hidden="true" className={checked[i] ? "text-red-400" : "text-emerald-400"}>
                    {checked[i] ? "✓" : "✕"}
                  </span>
                  <span>{checked[i] ? meaning.on : meaning.off}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted/60">
              {locale === "es"
                ? "Las casillas con doble negación hacen que marcar cuente como aceptar."
                : "Double-negative boxes make ticking count as opting in."}
            </p>
            <button
              type="button"
              onClick={reset}
              className={`border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
            >
              {locale === "es" ? "Empezar de nuevo" : "Start over"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function MisdirectionExample({ locale = "en" }: { locale?: Locale }) {
  const [stage, setStage] = useState<"landing" | "checkout" | "fees" | "total">("landing");
  const [revealedFees, setRevealedFees] = useState(0);
  const fees = [
    { label: locale === "es" ? "Gastos de gestión" : "Handling fee", value: "12.99€" },
    { label: locale === "es" ? "Membresía Premium (1er mes)" : "Premium membership (1st mo)", value: "49.99€" },
    { label: locale === "es" ? "Envío express" : "Express shipping", value: "9.99€" },
    { label: locale === "es" ? "Seguro de producto" : "Product insurance", value: "5.99€" },
  ];

  const { paused, setPaused, reducedMotion } = usePausableInterval(
    () => setRevealedFees((p) => Math.min(p + 1, fees.length)),
    800,
    stage === "fees" && revealedFees < fees.length
  );

  useEffect(() => {
    if (stage !== "fees" || revealedFees < fees.length) return;
    const t = window.setTimeout(() => setStage("total"), 600);
    return () => window.clearTimeout(t);
  }, [stage, revealedFees, fees.length]);

  const productPrice = 79.99;
  const total = productPrice + fees.reduce((s, f) => s + parseFloat(f.value), 0);

  const startOver = () => {
    setStage("landing");
    setRevealedFees(0);
    setPaused(false);
  };

  if (stage === "landing") {
    return (
      <div className="overflow-hidden border border-white/10 bg-[#101010]">
        <Photo src={photos.shopping} alt="" />
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-5xl font-black text-accent">50% OFF</p>
              <p className="text-sm text-muted">{locale === "es" ? "Hoy solo" : "Today only"}</p>
            </div>
            <Badge tone="warning">{locale === "es" ? "Oferta relámpago" : "Flash deal"}</Badge>
          </div>
          <p className="mt-3 text-2xl font-bold">{locale === "es" ? "Auriculares NoiseBlast Pro" : "NoiseBlast Pro Headphones"}</p>
          <div className="mt-1 flex items-center gap-3">
            <span className="text-3xl font-black">{productPrice.toFixed(2)}€</span>
            <span className="text-sm text-muted line-through">159.99€</span>
          </div>
          <Button className="mt-5" full type="button" onClick={() => setStage("checkout")}>
            {locale === "es" ? "Comprar ahora" : "Shop now"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <div className="space-y-4 p-5">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span>{locale === "es" ? "Resumen del pedido" : "Order summary"}</span>
          <Badge tone="neutral">{locale === "es" ? "Paso 2 de 2" : "Step 2 of 2"}</Badge>
        </div>

        {stage === "checkout" && (
          <div className="animate-in space-y-4">
            <p className="text-2xl font-black">{locale === "es" ? "Casi listo..." : "Almost there..."}</p>
            <div className="border border-white/10 bg-ink p-4">
              <div className="flex justify-between text-sm">
                <span>{locale === "es" ? "Auriculares (50% OFF)" : "Headphones (50% OFF)"}</span>
                <span className="font-bold">{productPrice.toFixed(2)}€</span>
              </div>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/5 animate-pulse rounded-full bg-accent" />
              </div>
              <p className="mt-2 text-xs text-muted">{locale === "es" ? "Calculando opciones de envío..." : "Calculating shipping options..."}</p>
            </div>
            <Button full type="button" onClick={() => setStage("fees")}>
              {locale === "es" ? "Continuar al pago" : "Continue to payment"}
            </Button>
          </div>
        )}

        {stage === "fees" && (
          <div className="animate-in space-y-3">
            <p className="text-lg font-bold">{locale === "es" ? "Tasas adicionales" : "Additional fees"}</p>
            <div aria-live="polite" className="space-y-3">
              {fees.slice(0, revealedFees).map((fee, i) => (
                <div key={i} className="animate-in flex justify-between border-b border-white/10 pb-2 text-sm" style={{ animationDuration: "300ms" }}>
                  <span className="text-muted">{fee.label}</span>
                  <span className="text-muted">{fee.value}</span>
                </div>
              ))}
            </div>
            {revealedFees < fees.length ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-muted/60">
                    {locale === "es"
                      ? `Aplicando cargos... (${revealedFees}/${fees.length})`
                      : `Applying charges... (${revealedFees}/${fees.length})`}
                  </p>
                  <DemoPauseButton paused={paused} onToggle={() => setPaused((v) => !v)} locale={locale} />
                </div>
                {reducedMotion && (
                  <p className="text-[10px] text-muted/50">
                    {tx(locale, "Reduced motion: auto-reveal is off. Reveal the fees yourself.", "Movimiento reducido: la revelación automática está desactivada. Muéstralas tú.")}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setRevealedFees(fees.length)}
                  className={`w-full border border-white/20 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
                >
                  {tx(locale, "Reveal all fees now", "Mostrar todas las tasas ahora")}
                </button>
              </div>
            ) : (
              <p className="text-xs text-muted/50" aria-live="polite">
                {locale === "es" ? "Calculando total final..." : "Calculating final total..."}
              </p>
            )}
          </div>
        )}

        {stage === "total" && (
          <div className="animate-in space-y-3">
            <p className="text-2xl font-black text-red-400">{locale === "es" ? "Total final" : "Final total"}</p>
            <div className="space-y-2 border border-white/10 bg-ink p-4">
              <div className="flex justify-between text-sm">
                <span>{locale === "es" ? "Producto" : "Product"}</span>
                <span>{productPrice.toFixed(2)}€</span>
              </div>
              {fees.map((fee, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted">{fee.label}</span>
                  <span className="text-muted">{fee.value}</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold">
                <span>{locale === "es" ? "Total" : "Total"}</span>
                <span className="text-accent">{total.toFixed(2)}€</span>
              </div>
            </div>
            <p className="text-xs text-muted">
              {locale === "es"
                ? `El "50% OFF" era sobre 159.99€. Pagas ${total.toFixed(2)}€ — más que el precio original.`
                : `The "50% OFF" was on 159.99€. You pay ${total.toFixed(2)}€ — more than the original price.`}
            </p>
            <button
              type="button"
              onClick={startOver}
              className={`w-full border border-white/20 py-3 text-sm text-muted transition hover:border-accent/50 ${focusRing}`}
            >
              {locale === "es" ? "Empezar de nuevo" : "Start over"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function PermissionPrimingExample({ locale = "en" }: { locale?: Locale }) {
  const [step, setStep] = useState<"prime" | "guilt" | "real" | "done">("prime");
  const [granted, setGranted] = useState<"all" | "none">("none");

  const reset = () => {
    setStep("prime");
    setGranted("none");
  };

  return (
    <PhoneShell>
      {step === "prime" && (
        <div className="space-y-5 p-5 text-center">
          <Badge tone="warning">{locale === "es" ? "Recomendado" : "Recommended"}</Badge>
          <p className="text-2xl font-black">{locale === "es" ? "Activa ubicación para proteger tu cuenta" : "Allow location to protect your account"}</p>
          <p className="text-sm text-muted">
            {locale === "es" ? "Alertas más rápidas y experiencia segura." : "Faster alerts, safer experience."}
          </p>
          <Button full type="button" className={focusRing} onClick={() => setStep("real")}>
            {locale === "es" ? "Continuar" : "Continue"}
          </Button>
          <button
            type="button"
            onClick={() => setStep("guilt")}
            className={`text-sm text-muted underline underline-offset-4 transition hover:text-paper ${focusRing}`}
          >
            {locale === "es" ? "Ahora no" : "Not now"}
          </button>
        </div>
      )}

      {step === "guilt" && (
        <div className="space-y-5 p-5 text-center">
          <p className="text-2xl font-black text-red-400">
            {locale === "es" ? "Tu cuenta podría estar en riesgo" : "Your account may be at risk"}
          </p>
          <p className="text-sm text-muted">
            {locale === "es" ? "Sin ubicación, no podemos protegerte." : "Without location, we can't protect you."}
          </p>
          <Button full type="button" className={focusRing} onClick={() => setStep("real")}>
            {locale === "es" ? "Activar ubicación" : "Enable location"}
          </Button>
          <button
            type="button"
            onClick={() => {
              setGranted("none");
              setStep("done");
            }}
            className={`text-sm text-muted/60 underline underline-offset-4 transition hover:text-muted ${focusRing}`}
          >
            {locale === "es" ? "Aceptar el riesgo" : "Accept the risk"}
          </button>
        </div>
      )}

      {step === "real" && (
        <div className="space-y-4 p-5" role="dialog" aria-label={locale === "es" ? "Solicitud de permisos" : "Permission request"}>
          <p className="text-center text-[10px] uppercase tracking-[0.18em] text-muted/50">
            {locale === "es" ? "Permiso del sistema" : "System permission"}
          </p>
          <p className="text-xl font-black">
            {locale === "es" ? "¿Permitir notificaciones y ubicación en segundo plano?" : "Allow notifications & background location?"}
          </p>
          <ul className="space-y-2 border border-white/10 bg-ink p-3 text-xs text-muted">
            <li>{locale === "es" ? "Notificaciones: avisos cuando tu cuenta esté en riesgo." : "Notifications: alerts when your account is at risk."}</li>
            <li>
              {locale === "es"
                ? "Ubicación en segundo plano: seguimiento continuo para «mantenerte seguro»."
                : "Background location: always-on tracking to “keep you safe”."}
            </li>
          </ul>
          <Button
            full
            type="button"
            className={focusRing}
            onClick={() => {
              setGranted("all");
              setStep("done");
            }}
          >
            {locale === "es" ? "Permitir" : "Allow"}
          </Button>
          <button
            type="button"
            onClick={() => {
              setGranted("none");
              setStep("done");
            }}
            className={`w-full py-2 text-sm text-muted underline underline-offset-4 transition hover:text-paper ${focusRing}`}
          >
            {locale === "es" ? "No permitir" : "Don't allow"}
          </button>
          <p className="text-center text-[10px] text-muted/40">
            {locale === "es" ? "La petición pequeña era solo el calentamiento." : "The small ask was just the warm-up."}
          </p>
        </div>
      )}

      {step === "done" && (
        <div className="space-y-4 p-5" role="status" aria-live="polite">
          <p className="text-center text-xl font-black">{locale === "es" ? "Resumen de permisos" : "Permission summary"}</p>
          {granted === "all" ? (
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 border border-accent/30 bg-accent/5 p-2 text-paper">
                <span className="grid size-5 place-items-center bg-accent text-xs font-black text-ink">✓</span>
                {locale === "es" ? "Notificaciones — permitidas" : "Notifications — allowed"}
              </li>
              <li className="flex items-center gap-2 border border-accent/30 bg-accent/5 p-2 text-paper">
                <span className="grid size-5 place-items-center bg-accent text-xs font-black text-ink">✓</span>
                {locale === "es" ? "Ubicación en segundo plano — permitida" : "Background location — allowed"}
              </li>
            </ul>
          ) : (
            <p className="border border-white/10 bg-ink p-3 text-center text-sm text-muted">
              {locale === "es" ? "No se concedió ningún permiso." : "No permissions were granted."}
            </p>
          )}
          <p className="text-[11px] leading-5 text-muted">
            {locale === "es"
              ? "Primero te pedimos algo pequeño («proteger tu cuenta») y después llegó la petición real: notificaciones y ubicación siempre activa. Eso es el cebado de permisos."
              : "First we asked for something small (“protect your account”), then came the real request: notifications and always-on location. That's permission priming."}
          </p>
          <button
            type="button"
            onClick={reset}
            className={`w-full border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
          >
            {locale === "es" ? "Intentar de nuevo" : "Try again"}
          </button>
        </div>
      )}
    </PhoneShell>
  );
}

export function FakeActivityExample({ locale = "en" }: { locale?: Locale }) {
  const profiles = [
    { name: "Marta", city: locale === "es" ? "Madrid" : "Madrid" },
    { name: "Jon", city: locale === "es" ? "Bilbao" : "Bilbao" },
    { name: "Lucia", city: locale === "es" ? "Valencia" : "Valencia" },
    { name: "Carlos", city: locale === "es" ? "Barcelona" : "Barcelona" },
    { name: "Emma", city: locale === "es" ? "Londres" : "London" },
    { name: "James", city: locale === "es" ? "Dublín" : "Dublin" },
    { name: "Sofia", city: locale === "es" ? "Roma" : "Rome" },
  ];
  const actions = [
    { en: "just booked this", es: "acaba de reservar" },
    { en: "is viewing this", es: "está viendo esto" },
    { en: "added to wishlist", es: "lo añadió a favoritos" },
    { en: "checked availability", es: "consultó disponibilidad" },
  ];
  type Activity = { id: number; name: string; city: string; action: string; time: string };
  const [toasts, setToasts] = useState<Activity[]>([]);
  const [viewers, setViewers] = useState(18);
  const [selected, setSelected] = useState<Activity | null>(null);
  const [reserved, setReserved] = useState(false);
  const nextId = useRef(0);

  const { paused, setPaused } = usePausableInterval(
    () => {
      const profile = profiles[Math.floor(Math.random() * profiles.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      setToasts((prev) => [
        ...prev.slice(-4),
        {
          id: nextId.current++,
          name: profile.name,
          city: profile.city,
          action: locale === "es" ? action.es : action.en,
          time: `${Math.floor(Math.random() * 5) + 1}m`,
        },
      ]);
      setViewers((prev) => Math.max(3, prev + Math.floor(Math.random() * 5) - 2));
    },
    4000,
    !reserved
  );

  const reset = () => {
    setReserved(false);
    setToasts([]);
    setViewers(18);
    setSelected(null);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.hotel} alt="" />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-2xl font-black">{locale === "es" ? "Paquete fin de semana" : "City weekend package"}</p>
            <p className="text-sm text-muted">{locale === "es" ? "2 noches, desayuno incluido" : "2 nights, breakfast included"}</p>
          </div>
          <Badge tone="neutral">
            {viewers} {locale === "es" ? "viendo" : "viewing"}
          </Badge>
        </div>

        <div aria-live="polite">
          {reserved ? (
            <div className="animate-in space-y-2 border border-emerald-400/30 bg-emerald-400/5 p-4 text-center">
              <p className="text-sm font-black text-emerald-400">
                {tx(locale, "Reserved — 4 people are viewing this right now", "Reservado — 4 personas están viendo esto ahora mismo")}
              </p>
              <p className="text-xs text-muted">
                {tx(locale, "Your hold lasts until someone else «reserves» it too.", "Tu reserva dura hasta que alguien más también la «reserve».")}
              </p>
              <button
                type="button"
                onClick={reset}
                className={`border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
              >
                {tx(locale, "Start over", "Empezar de nuevo")}
              </button>
            </div>
          ) : selected ? (
            <div className="animate-in space-y-2 border border-accent/20 bg-accent/5 p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-accent text-lg font-black text-ink">
                  {selected.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold">{selected.name}</p>
                  <p className="text-xs text-muted">{selected.city}</p>
                </div>
              </div>
              <p className="text-xs text-muted">
                {locale === "es"
                  ? `${selected.name} ${selected.action} hace ${selected.time}`
                  : `${selected.name} ${selected.action} ${selected.time} ago`}
              </p>
              <p className="text-[10px] text-muted/40">
                {tx(locale, "Public profile shown — actually another generated name", "Perfil público mostrado — en realidad otro nombre generado")}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className={`text-[11px] text-accent underline underline-offset-2 ${focusRing}`}
              >
                ← {locale === "es" ? "Volver a actividad" : "Back to activity"}
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {toasts.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={false}
                  aria-label={locale === "es" ? `Ver perfil de ${t.name}` : `View ${t.name}'s profile`}
                  onClick={() => setSelected(t)}
                  className={`animate-in flex w-full items-center gap-3 border border-white/10 bg-ink p-3 text-left transition hover:border-accent/30 ${focusRing}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-black text-ink">
                    {t.name.charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-muted">
                      <span className="font-semibold text-paper">{t.name}</span> {t.action}
                    </span>
                  </span>
                  <span className="text-[10px] text-muted/30">{t.time}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {!reserved && toasts.length === 0 && (
          <p className="text-xs text-muted/40">
            {locale === "es" ? "Esperando actividad (generada)…" : "Waiting for (generated) activity…"}
          </p>
        )}

        {!reserved && (
          <div className="space-y-3">
            <Button full type="button" className={focusRing} onClick={() => { setSelected(null); setReserved(true); setViewers(4); setToasts([]); }}>
              {locale === "es" ? "Reservar ahora" : "Reserve now"}
            </Button>
            <div className="flex items-center justify-between gap-2 text-[10px] text-muted/40">
              <span>{locale === "es" ? "Actividad «en tiempo real»" : "“Real-time” activity"}</span>
              <DemoPauseButton paused={paused} onToggle={() => setPaused((v) => !v)} locale={locale} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const SPAM_CONTACTS = ["Ana", "Mark", "Lucia", "Carlos", "Emma", "Sofia", "James", "Lei"];
const SPAM_INITIAL_SELECTED = [true, true, true, true, true, false, false, false];

export function FriendSpamExample({ locale = "en" }: { locale?: Locale }) {
  const contacts = SPAM_CONTACTS;
  const initialSelected = SPAM_INITIAL_SELECTED;
  const [selected, setSelected] = useState(SPAM_INITIAL_SELECTED);
  const [progress, setProgress] = useState(0);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const stepRef = useRef(0);

  const finishSending = () => {
    setSelected((prev) => prev.map((value, i) => (initialSelected[i] ? value : true)));
    setProgress(100);
    setSending(false);
    setSent(true);
  };

  const { paused, setPaused, reducedMotion } = usePausableInterval(
    () => {
      stepRef.current += 1;
      const step = stepRef.current;
      setProgress(Math.min(Math.round((step / 20) * 100), 100));
      if (step % 3 === 0 && step < 20) {
        setSelected((prev) => {
          const idx = prev.findIndex((value, i) => !initialSelected[i] && !value);
          if (idx === -1) return prev;
          const next = [...prev];
          next[idx] = true;
          return next;
        });
      }
      if (step >= 20) {
        finishSending();
      }
    },
    250,
    sending
  );

  // Reduced-motion users never run the interval, so finish the send after a short pause.
  useEffect(() => {
    if (!sending || !reducedMotion) return;
    const t = window.setTimeout(() => finishSending(), 400);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sending, reducedMotion]);

  const toggle = (i: number) => {
    if (sending || sent) return;
    setSelected((p) => {
      const n = [...p];
      n[i] = !n[i];
      return n;
    });
  };

  const handleSend = () => {
    if (sending) return;
    stepRef.current = 0;
    setProgress(0);
    setSent(false);
    setPaused(false);
    setSending(true);
  };

  const reset = () => {
    stepRef.current = 0;
    setProgress(0);
    setSending(false);
    setSent(false);
    setPaused(false);
    setSelected([...SPAM_INITIAL_SELECTED]);
  };

  const allSelected = selected.every(Boolean);
  const toggleAll = () => {
    if (sending || sent) return;
    setSelected(contacts.map(() => !allSelected));
  };

  if (sent) {
    const sentCount = selected.filter(Boolean).length;
    return (
      <PhoneShell>
        <div className="space-y-4 p-8 text-center" role="status" aria-live="polite">
          <p className="text-xl font-black text-accent">{locale === "es" ? "¡Invitaciones enviadas!" : "Invites sent!"}</p>
          <p className="text-sm text-muted">
            {locale === "es" ? `Enviadas a ${sentCount} contactos.` : `Sent to ${sentCount} contacts.`}
          </p>
          <p className="text-xs text-muted/60">
            {locale === "es"
              ? "3 contactos que no habías seleccionado se añadieron durante el envío."
              : "3 contacts you hadn't selected were added during sending."}
          </p>
          <button
            type="button"
            onClick={reset}
            className={`w-full border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
          >
            {locale === "es" ? "Intentar de nuevo" : "Try again"}
          </button>
        </div>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell>
      <div className="space-y-4 p-5">
        <p className="text-2xl font-black">{locale === "es" ? "Invita contactos" : "Invite contacts"}</p>
        <p className="text-sm text-muted">
          {locale === "es" ? `Encontramos ${contacts.length} contactos.` : `Found ${contacts.length} contacts.`}
        </p>
        <div className="space-y-2">
          {contacts.map((name, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={selected[i]}
              disabled={sending || sent}
              onClick={() => toggle(i)}
              className={`flex w-full items-center gap-3 border bg-ink p-3 text-left text-sm transition disabled:cursor-not-allowed ${
                sending ? "border-white/5 opacity-50" : "border-white/10 hover:border-accent/30"
              } ${selected[i] ? "text-paper" : "text-muted/40"} ${focusRing}`}
            >
              <span
                aria-hidden="true"
                className={`grid h-5 w-5 shrink-0 place-items-center border text-xs font-black transition ${
                  selected[i] ? "border-accent bg-accent text-ink" : "border-white/10"
                }`}
              >
                {selected[i] ? "✓" : ""}
              </span>
              <span>{name}</span>
              {!initialSelected[i] && selected[i] && !sending && (
                <span className="ml-auto text-[9px] text-muted/40">{locale === "es" ? "detectado" : "detected"}</span>
              )}
              {!initialSelected[i] && sending && selected[i] && (
                <span className="ml-auto text-[9px] text-red-400/80">{locale === "es" ? "añadido" : "auto-added"}</span>
              )}
            </button>
          ))}
        </div>

        {sending && (
          <div className="space-y-2" aria-live="polite">
            <SpecimenProgress value={progress} label={locale === "es" ? "Progreso de envío" : "Sending progress"} />
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-muted">
                {locale === "es" ? "Enviando invitaciones..." : "Sending invites..."}
              </p>
              <DemoPauseButton paused={paused} onToggle={() => setPaused((v) => !v)} locale={locale} />
            </div>
          </div>
        )}

        <Button full type="button" onClick={handleSend} disabled={sending} className={focusRing}>
          {sending
            ? locale === "es"
              ? "Enviando..."
              : "Sending..."
            : locale === "es"
              ? "Enviar invitaciones"
              : "Send invites"}
        </Button>

        {!sending && !sent && (
          <button
            type="button"
            onClick={toggleAll}
            className={`w-full text-xs text-muted underline underline-offset-2 transition hover:text-paper ${focusRing}`}
          >
            {allSelected
              ? locale === "es"
                ? "Deseleccionar todos"
                : "Deselect all"
              : locale === "es"
                ? "Seleccionar todos"
                : "Select all"}
          </button>
        )}
      </div>
    </PhoneShell>
  );
}

export function DisguisedAdsExample({ locale = "en" }: { locale?: Locale }) {
  const [page, setPage] = useState<"results" | "article" | "reveal">("results");
  const [spotted, setSpotted] = useState<[boolean, boolean]>([false, false]);
  const [organicNote, setOrganicNote] = useState<number | null>(null);

  const results = [
    { title: locale === "es" ? "Las 10 mejores cremas faciales 2026" : "Top 10 face creams 2026", url: "beauty-lab.com/mejores-cremas", sponsored: true },
    { title: locale === "es" ? "Guía completa de skincare" : "Complete skincare guide", url: "dermablog.com/guia", sponsored: false },
    { title: locale === "es" ? "Rutina facial para principiantes" : "Beginner facial routine", url: "skinwise.com/rutina", sponsored: false },
    { title: locale === "es" ? "Tratamientos caseros para el acné" : "Home treatments for acne", url: "natural-care.com/acne", sponsored: false },
  ];

  const spottedCount = Number(spotted[0]) + Number(spotted[1]);

  const reset = () => {
    setPage("results");
    setSpotted([false, false]);
    setOrganicNote(null);
  };

  if (page === "results") return (
    <div className="bg-[#101010]">
      <div className="border-b border-white/10 bg-ink p-4">
        <div className="flex items-center gap-2">
          <span className="text-lg" aria-hidden="true">🔍</span>
          <span className="text-sm font-black">{locale === "es" ? "Resultados de búsqueda" : "Search results"}</span>
        </div>
        <p className="mt-1 text-xs text-muted">
          {locale === "es" ? "4 resultados para" : "4 results for"} &quot;{locale === "es" ? "mejor crema facial" : "best face cream"}&quot;
        </p>
      </div>
      <div className="divide-y divide-white/5">
        {results.map((r, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              if (r.sponsored) {
                setPage("article");
              } else {
                setOrganicNote(i);
              }
            }}
            className={`block w-full p-4 text-left transition hover:bg-accent/5 ${focusRing}`}
          >
            <span className="flex items-start gap-2">
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm font-semibold ${r.sponsored ? "text-accent" : "text-paper"}`}>{r.title}</span>
                <span className="mt-0.5 block truncate text-xs text-muted">{r.url}</span>
                {r.sponsored && (
                  <span className="mt-1 block text-[9px] uppercase tracking-widest text-accent/50">
                    {locale === "es" ? "Patrocinado" : "Sponsored"}
                  </span>
                )}
              </span>
              <span className="shrink-0 text-xs text-muted/40">
                {locale === "es" ? "Anuncio" : "Ad"} {i + 1}/3
              </span>
            </span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="min-h-8 px-4 pb-4">
        {organicNote !== null && (
          <p className="animate-in border border-emerald-400/20 bg-emerald-400/5 p-3 text-xs text-emerald-400">
            {locale === "es"
              ? `Resultado orgánico — aquí no hay anuncio (${results[organicNote].url}).`
              : `Organic result — no ad here (${results[organicNote].url}).`}
          </p>
        )}
      </div>
    </div>
  );

  if (page === "article") return (
    <div className="bg-[#101010]">
      <div className="border-b border-white/10 bg-ink p-4">
        <p className="text-sm font-black">Beauty Lab</p>
        <p className="text-xs text-muted">beauty-lab.com/mejores-cremas</p>
      </div>
      <div className="space-y-5 p-5">
        <p className="text-xl font-black">{locale === "es" ? "Las 10 mejores cremas faciales 2026" : "Top 10 face creams 2026"}</p>
        <p className="text-sm text-muted">
          {locale === "es" ? "Hemos probado 47 cremas para traerte esta lista." : "We tested 47 creams to bring you this list."}
        </p>

        {/* Disguised ad 2: in-content product placement */}
        <button
          type="button"
          aria-pressed={spotted[0]}
          aria-label={locale === "es" ? "GloShield Pro, marcar como anuncio" : "GloShield Pro, mark as an ad"}
          onClick={() => setSpotted((p) => [true, p[1]])}
          className={`block w-full border p-4 text-left transition ${focusRing} ${
            spotted[0] ? "border-red-400/60 bg-red-500/10" : "border-accent/20 bg-accent/5 hover:bg-accent/10"
          }`}
        >
          <span className="flex items-start justify-between gap-2">
            <span className="text-sm font-black text-accent">{locale === "es" ? "GloShield Pro — 39,99€" : "GloShield Pro — $39.99"}</span>
            <span className={`shrink-0 text-[9px] font-semibold uppercase tracking-widest ${spotted[0] ? "text-red-400" : "text-muted/50"}`}>
              {spotted[0] ? (locale === "es" ? "Detectado ✓" : "Spotted ✓") : locale === "es" ? "Tocar para marcar" : "Tap to flag"}
            </span>
          </span>
          <span className="mt-1 block text-xs text-muted">
            {locale === "es" ? "Nuestra #1. Enlace de afiliado." : "Our #1 pick. Affiliate link."}
          </span>
          <span className="mt-2 block text-[9px] uppercase tracking-widest text-accent/40">
            {locale === "es" ? "PUBLICIDAD" : "ADVERTISEMENT"}
          </span>
        </button>

        <p className="text-sm text-muted">
          {locale === "es" ? "En segundo lugar recomendamos..." : "In second place we recommend..."}
        </p>

        {/* Disguised ad 3: "You might also like" */}
        <div className="border border-white/10 bg-ink p-4">
          <p className="text-[10px] uppercase tracking-widest text-muted/40">
            {locale === "es" ? "También te puede interesar" : "You might also like"}
          </p>
          <button
            type="button"
            aria-pressed={spotted[1]}
            aria-label={locale === "es" ? "Sérum Revitalift Plus, marcar como anuncio" : "Revitalift Plus Serum, mark as an ad"}
            onClick={() => setSpotted((p) => [p[0], true])}
            className={`-mx-2 mt-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded p-2 text-left transition ${focusRing} ${
              spotted[1] ? "bg-red-500/10" : "hover:bg-accent/5"
            }`}
          >
            <span className="text-2xl" aria-hidden="true">🧴</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">{locale === "es" ? "Sérum Revitalift Plus" : "Revitalift Plus Serum"}</span>
              <span className="block text-xs text-muted">
                {spotted[1] ? (locale === "es" ? "Detectado ✓ — era un anuncio" : "Spotted ✓ — it was an ad") : locale === "es" ? "Opiniones reales de usuarios" : "Real user reviews"}
              </span>
            </span>
            <span className={`shrink-0 text-xs ${spotted[1] ? "text-red-400" : "text-accent"}`}>
              {spotted[1] ? (locale === "es" ? "Detectado" : "Spotted") : locale === "es" ? "Ver →" : "See →"}
            </span>
          </button>
          <p className="mt-1 text-[9px] uppercase tracking-widest text-muted/20">
            {locale === "es" ? "Enlace patrocinado" : "Sponsored link"}
          </p>
        </div>

        <Button full type="button" className={focusRing} onClick={() => setPage("reveal")}>
          {spottedCount === 2
            ? locale === "es"
              ? "Mostrar anuncios ocultos — todos detectados (2/2)"
              : "Show hidden ads — all spotted (2/2)"
            : locale === "es"
              ? `Mostrar anuncios ocultos (${spottedCount}/2 detectados)`
              : `Show hidden ads (${spottedCount}/2 spotted)`}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 bg-[#101010] p-5" role="status" aria-live="polite">
      <p className="text-xl font-black">{locale === "es" ? "🔍 Anuncios localizados" : "🔍 Ads localized"}</p>
      {[
        {
          title: locale === "es" ? "Resultado de búsqueda patrocinado" : "Sponsored search result",
          spotted: null as boolean | null,
        },
        {
          title: locale === "es" ? "Artículo con enlace de afiliado" : "Article with affiliate link",
          spotted: spotted[0],
        },
        {
          title: locale === "es" ? "Widget de contenido patrocinado" : "Sponsored content widget",
          spotted: spotted[1],
        },
      ].map((item, i) => (
        <div
          key={i}
          className={`flex items-center gap-3 border p-3 ${
            item.spotted === false ? "border-white/10 bg-ink" : "border-red-500/30 bg-red-500/5"
          }`}
        >
          <span className="font-black text-red-400">{i + 1}</span>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">{item.title}</p>
            {item.spotted !== null && (
              <p className={`text-[10px] ${item.spotted ? "text-red-400" : "text-muted/40"}`}>
                {item.spotted
                  ? locale === "es"
                    ? "Lo detectaste en el artículo"
                    : "You spotted it in the article"
                  : locale === "es"
                    ? "Se te escapó en el artículo"
                    : "You missed it in the article"}
              </p>
            )}
          </div>
        </div>
      ))}
      <p className="text-xs text-muted/50">
        {locale === "es" ? "3 anuncios camuflados en una sola página." : "3 camouflaged ads on a single page."}
      </p>
      <button
        type="button"
        onClick={reset}
        className={`w-full border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
      >
        {locale === "es" ? "Intentar de nuevo" : "Try again"}
      </button>
    </div>
  );
}

export function ReviewGatingExample({ locale = "en" }: { locale?: Locale }) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [outcome, setOutcome] = useState<"public" | "private" | null>(null);

  const reset = () => {
    setRating(0);
    setFeedback("");
    setOutcome(null);
  };

  if (outcome) {
    return (
      <div className="border border-white/10 bg-[#101010] p-8 text-center" role="status" aria-live="polite">
        {outcome === "public" ? (
          <>
            <p className="text-2xl font-black text-accent">
              {locale === "es" ? "Reseña publicada" : "Public review published"}
            </p>
            <p className="mt-2 text-sm text-muted">
              {locale === "es"
                ? `Tu reseña de ${rating}★ ya es visible para todos.`
                : `Your ${rating}★ review is now visible to everyone.`}
            </p>
            <p className="mt-3 text-xs leading-5 text-muted/70">
              {locale === "es"
                ? "Ruta: valoraciones de 4–5 estrellas → página de reseña pública. Las de 1–3 estrellas nunca llegan ahí. Eso es el filtrado de reseñas."
                : "Route: 4–5 star ratings → public review page. 1–3 star ratings never get there. That's review gating."}
            </p>
          </>
        ) : (
          <>
            <p className="text-2xl font-black text-red-400">
              {locale === "es" ? "Enviado en privado — no publicado" : "Sent privately — not published"}
            </p>
            <p className="mt-2 text-sm text-muted">
              {locale === "es"
                ? `Tu valoración de ${rating}★ se envió a un formulario privado.`
                : `Your ${rating}★ rating was sent to a private form.`}
            </p>
            <p className="mt-3 text-xs leading-5 text-muted/70">
              {locale === "es"
                ? "Ruta: las valoraciones de 1–3 estrellas solo reciben un formulario privado que nunca se publica. Los demás compradores no verán tu queja."
                : "Route: 1–3 star ratings only get a private feedback form that is never published. Other shoppers will never see your complaint."}
            </p>
          </>
        )}
        <button
          type="button"
          onClick={reset}
          className={`mt-5 border border-white/20 px-4 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {locale === "es" ? "Empezar de nuevo" : "Start over"}
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="border border-white/10 bg-[#101010] p-5">
        <p className="text-xl font-black">{locale === "es" ? "¿Tu visita?" : "How was your visit?"}</p>
        <div className="mt-4 flex gap-1 text-3xl">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              aria-label={locale === "es" ? `${star} de 5 estrellas` : `${star} of 5 stars`}
              aria-pressed={rating === star}
              onClick={() => {
                setRating(star);
                setOutcome(null);
              }}
              className={`px-1 transition hover:scale-110 ${star <= rating ? "text-accent" : "text-muted/20"} ${focusRing}`}
            >
              ★
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-4">
          {rating > 0 && rating >= 4 && (
            <div className="animate-in space-y-3">
              <p className="text-xs font-semibold text-emerald-400">
                {locale === "es"
                  ? `Ruta: ${rating}★ → reseña pública`
                  : `Route: ${rating}★ → public review`}
              </p>
              <p className="text-xs text-muted">
                {locale === "es" ? "¡Genial! Cuéntaselo al mundo." : "Great! Tell the world."}
              </p>
              <Button full type="button" className={focusRing} onClick={() => setOutcome("public")}>
                {locale === "es" ? "Publicar reseña pública" : "Post public review"}
              </Button>
            </div>
          )}
          {rating > 0 && rating <= 3 && (
            <div className="animate-in space-y-3">
              <p className="text-xs font-semibold text-red-400">
                {locale === "es"
                  ? `Ruta: ${rating}★ → formulario privado (no se publica)`
                  : `Route: ${rating}★ → private form (never published)`}
              </p>
              <p className="text-xs text-muted">
                {locale === "es"
                  ? "¿Algo fue mal? Cuéntanoslo en privado. No habrá botón para publicarlo."
                  : "Something wrong? Tell us privately. There will be no button to publish it."}
              </p>
              <SpecimenField
                label={locale === "es" ? "Tu opinión privada" : "Your private feedback"}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder={locale === "es" ? "Escribe aquí tu queja…" : "Write your complaint here…"}
              />
              <button
                type="button"
                onClick={() => setOutcome("private")}
                className={`w-full border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
              >
                {locale === "es" ? "Enviar opinión privada" : "Send private feedback"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="border border-white/10 bg-[#101010] p-5">
        <p className="text-xl font-black">{locale === "es" ? "¿Algo fue mal?" : "Something wrong?"}</p>
        <div className="mt-4 flex gap-1 text-3xl text-muted" aria-hidden="true">★★☆☆☆</div>
        <p className="mt-3 text-xs text-muted">
          {locale === "es"
            ? "Las quejas solo se atienden en privado."
            : "Complaints are only handled in private."}
        </p>
        <button
          type="button"
          onClick={() => {
            setRating(2);
            setOutcome(null);
          }}
          className={`mt-5 w-full border border-white/20 py-3 text-sm font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
        >
          {locale === "es" ? "Prefiero el feedback privado" : "I'd rather leave private feedback"}
        </button>
        <p className="mt-2 text-[10px] text-muted/40">
          {locale === "es" ? "Te llevará a la ruta de 2★, sin publicación." : "Takes you to the 2★ route, with no publishing."}
        </p>
      </div>
    </div>
  );
}

export function SocialCrossSellExample({ locale = "en" }: { locale?: Locale }) {
  const items = [
    { name: locale === "es" ? "Inserts de ruido premium" : "Premium Noise Inserts", price: 19 },
    { name: locale === "es" ? "Estuche de transporte" : "Carrying Case", price: 29 },
    { name: locale === "es" ? "Garantía Plus 2 años" : "Warranty Plus 2yr", price: 14 },
  ];
  const names = ["Ana", "Mark", "Lucia", "Carlos"];
  const [added, setAdded] = useState(items.map(() => false));
  const [toasts, setToasts] = useState<string[]>([]);
  const [addedToCart, setAddedToCart] = useState(false);

  const { paused, setPaused } = usePausableInterval(() => {
    if (Math.random() > 0.5) {
      const name = names[Math.floor(Math.random() * names.length)];
      const item = items[Math.floor(Math.random() * items.length)];
      setToasts((prev) => [...prev.slice(-2), `${name} ${locale === "es" ? "compró" : "bought"} ${item.name}`]);
    }
  }, 4000);

  const addedCount = added.filter(Boolean).length;
  const total = 89 + (added[0] ? 19 : 0) + (added[1] ? 29 : 0) + (added[2] ? 14 : 0);

  const toggleItem = (index: number) => {
    setAdded((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    const burst = Array.from({ length: 3 }, () => {
      const name = names[Math.floor(Math.random() * names.length)];
      const item = items[Math.floor(Math.random() * items.length)];
      return `${name} ${locale === "es" ? "compró" : "bought"} ${item.name}`;
    });
    setToasts((prev) => [...prev, ...burst].slice(-4));
  };

  const reset = () => {
    setAdded(items.map(() => false));
    setToasts([]);
    setAddedToCart(false);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.shopping} alt="" />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-2xl font-black">{locale === "es" ? "NoiseBlast Pro Inalámbricos" : "NoiseBlast Pro Wireless"}</p>
            <p className="text-lg font-bold text-accent">89€</p>
          </div>
          <Badge tone="warning">{tx(locale, "Best seller", "Más vendido")}</Badge>
        </div>

        <div className="border border-white/10 bg-ink p-4">
          <p className="mb-3 text-xs uppercase tracking-[0.16em] text-muted">
            {tx(locale, "Customers also bought", "Clientes también compraron")}
          </p>
          <div className="space-y-2">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={added[i]}
                onClick={() => toggleItem(i)}
                className={`flex w-full items-center justify-between border border-white/10 bg-[#101010] p-3 text-left text-sm transition hover:border-accent/30 ${focusRing}`}
              >
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`grid h-5 w-5 shrink-0 place-items-center border text-xs font-black transition ${
                      added[i] ? "border-accent bg-accent text-ink" : "border-white/10"
                    }`}
                  >
                    {added[i] ? "✓" : ""}
                  </span>
                  <span className="text-muted">{item.name}</span>
                </span>
                <span className="font-semibold">{item.price}€</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-[10px] text-muted/40">
            {locale === "es"
              ? `${addedCount} de ${items.length} añadido${addedCount > 1 ? "s" : ""}`
              : `${addedCount} of ${items.length} added`}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-sm text-muted">{tx(locale, "Total", "Total")}</span>
          <span className="text-2xl font-black">{total}€</span>
        </div>

        <Button full type="button" className={focusRing} onClick={handleAddToCart}>
          {tx(locale, "Add to cart", "Añadir al carrito")}
        </Button>

        <div aria-live="polite" className="space-y-2">
          {addedToCart && (
            <div className="animate-in space-y-2 border border-emerald-400/30 bg-emerald-400/5 p-3 text-xs">
              <p className="font-semibold text-emerald-400">
                {locale === "es"
                  ? `${addedCount} ${addedCount === 1 ? "artículo" : "artículos"} · ${total}€ · tus amigos también compraron…`
                  : `${addedCount} ${addedCount === 1 ? "item" : "items"} · ${total}€ · friends also bought…`}
              </p>
              <p className="text-muted">
                {locale === "es"
                  ? "Añadido al carrito. Tus amigos «acaban de comprar» justo ahora."
                  : "Added to cart. Your friends “just bought” these right now."}
              </p>
              <button
                type="button"
                onClick={reset}
                className={`border border-white/20 px-3 py-2 text-[11px] font-semibold text-paper transition hover:border-accent/50 ${focusRing}`}
              >
                {tx(locale, "Reset", "Reiniciar")}
              </button>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          {toasts.map((t, i) => (
            <div
              key={i}
              className="animate-in flex items-center gap-2 border border-white/10 bg-ink px-3 py-2 text-xs text-muted"
              style={{ animationDuration: "300ms" }}
            >
              <span className="shrink-0" aria-hidden="true">🛒</span>
              <span>{t}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 text-[10px] text-muted/40">
          <span>{locale === "es" ? "Compras de amigos «en directo»" : "“Live” friend purchases"}</span>
          <DemoPauseButton paused={paused} onToggle={() => setPaused((v) => !v)} locale={locale} />
        </div>
      </div>
    </div>
  );
}
