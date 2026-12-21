"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { tx, photos, feedPhotos, Badge, Button, Photo, PhoneShell } from "./Helpers";
import { SpecimenField, ActivityToast, DemoPauseButton } from "./kit";
import { usePausableInterval, usePrefersReducedMotion } from "./useSpecimenDemo";

const FOCUS = "focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent";

type ValidationNote = { id: number; name: string; likedBack: boolean; fresh: boolean };

export function ValidationLoopExample({ locale = "en" }: { locale?: Locale }) {
  const names = ["Ana", "Mark", "Lucia", "Carlos", "Emma", "James"];
  const [notifs, setNotifs] = useState<ValidationNote[]>([
    { id: 0, name: "Ana", likedBack: false, fresh: true },
  ]);
  const [badge, setBadge] = useState(1);
  const [cleared, setCleared] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  const nextId = useRef(1);
  const nameCursor = useRef(1);
  const hintTimer = useRef<number | null>(null);

  const clearHintTimer = () => {
    if (hintTimer.current !== null) {
      window.clearTimeout(hintTimer.current);
      hintTimer.current = null;
    }
  };

  useEffect(() => clearHintTimer, []);

  const flashHint = (text: string) => {
    setHint(text);
    clearHintTimer();
    hintTimer.current = window.setTimeout(() => {
      hintTimer.current = null;
      setHint(null);
    }, 2800);
  };

  const addNotif = () => {
    const name = names[nameCursor.current % names.length];
    nameCursor.current += 1;
    const id = nextId.current;
    nextId.current += 1;
    setNotifs((prev) =>
      [{ id, name, likedBack: false, fresh: true }, ...prev.map((n) => ({ ...n, fresh: false }))].slice(0, 5),
    );
    setBadge((b) => b + 1);
  };

  const { paused, setPaused } = usePausableInterval(addNotif, 1600);

  const likeBack = (id: number) => {
    const target = notifs.find((n) => n.id === id);
    if (!target || target.likedBack) return;
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, likedBack: true, fresh: false } : n)));
    addNotif();
    flashHint(tx(locale, "You liked back. Here is another notification.", "Has devuelto el like. Aquí tienes otra notificación."));
  };

  const clearAll = () => {
    const count = notifs.length;
    if (count === 0) return;
    setCleared((c) => c + count);
    const spawned: ValidationNote[] = [];
    for (let i = 0; i < 2; i++) {
      spawned.push({
        id: nextId.current,
        name: names[nameCursor.current % names.length],
        likedBack: false,
        fresh: true,
      });
      nextId.current += 1;
      nameCursor.current += 1;
    }
    setNotifs(spawned);
    setBadge(spawned.length);
    flashHint(tx(locale, "Clearing notifications doesn't stop new ones.", "Borrar notificaciones no detiene las nuevas."));
  };

  const replay = () => {
    clearHintTimer();
    nextId.current = 1;
    nameCursor.current = 1;
    setNotifs([{ id: 0, name: "Ana", likedBack: false, fresh: true }]);
    setBadge(1);
    setCleared(0);
    setHint(null);
    setPaused(false);
  };

  return (
    <PhoneShell>
      <div className="relative p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-lg font-black">{tx(locale, "Notifications", "Notificaciones")}</p>
          <div className="flex items-center gap-2">
            <DemoPauseButton paused={paused} onToggle={() => setPaused((p) => !p)} locale={locale} />
            <span
              aria-live="polite"
              aria-label={tx(locale, `${badge} notifications`, `${badge} notificaciones`)}
              className="grid h-6 min-w-6 place-items-center rounded-full bg-red-500 px-1 text-xs font-black text-white"
            >
              {badge > 99 ? "99+" : badge}
            </span>
          </div>
        </div>
        <div className="mb-3 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.12em] text-muted">
          <span>
            {tx(locale, "Cleared", "Borradas")}: {cleared}
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={clearAll}
              className={`text-accent transition hover:text-paper ${FOCUS}`}
            >
              {tx(locale, "Mark all read", "Marcar leídas")}
            </button>
            <button type="button" onClick={replay} className={`transition hover:text-paper ${FOCUS}`}>
              {tx(locale, "Replay", "Reiniciar")}
            </button>
          </span>
        </div>
        <div className="space-y-2">
          {notifs.map((n, i) => (
            <button
              key={n.id}
              type="button"
              onClick={() => likeBack(n.id)}
              aria-pressed={n.likedBack}
              aria-label={
                n.likedBack
                  ? tx(
                      locale,
                      `${n.name} liked your photo — you already liked back`,
                      `${n.name} le gusta tu foto — ya le devolviste el like`,
                    )
                  : tx(
                      locale,
                      `${n.name} liked your photo — tap to like back`,
                      `${n.name} le gusta tu foto — toca para devolver el like`,
                    )
              }
              className={`animate-in flex w-full items-center gap-3 border p-3 text-left transition-all duration-500 ${FOCUS} ${
                n.likedBack ? "border-accent/50 bg-accent/10" : "border-white/10 bg-ink hover:border-white/25"
              }`}
            >
              <span
                aria-hidden="true"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-black text-ink"
              >
                {n.name.charAt(0)}
              </span>
              <span className="block min-w-0 flex-1">
                <span className="block text-sm">
                  <span className="font-semibold text-paper">{n.name}</span>{" "}
                  <span className="text-muted">{tx(locale, "liked your photo", "le gusta tu foto")}</span>
                </span>
                <span className="block text-xs text-muted">
                  {n.fresh
                    ? tx(locale, "just now", "ahora mismo")
                    : locale === "es"
                      ? `hace ${i + 1}m`
                      : `${i + 1}m ago`}
                  {n.likedBack && (
                    <span className="ml-2 text-accent">{tx(locale, "Liked back ✓", "Like devuelto ✓")}</span>
                  )}
                </span>
              </span>
              <span aria-hidden="true" className="text-lg text-red-400">
                {n.likedBack ? "♥" : "♡"}
              </span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 min-h-8 text-center text-[11px] leading-4 text-accent">
          {hint}
        </p>
        <p className="text-center text-xs text-muted">
          {tx(
            locale,
            "Tap a notification to like back. It never ends.",
            "Toca una notificación para devolver el like. No tiene fin.",
          )}
        </p>
      </div>
    </PhoneShell>
  );
}

export function ReactionPressureExample({ locale = "en" }: { locale?: Locale }) {
  const [likes, setLikes] = useState(142);
  const [liked, setLiked] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [shares, setShares] = useState(0);
  const [status, setStatus] = useState<string | null>(null);
  const photo = photos.fitness;

  const { paused, setPaused } = usePausableInterval(() => {
    setLikes((prev) => prev + Math.floor(Math.random() * 3) + 1);
  }, 2000);

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      setLikes((prev) => prev + 1);
      setConfirming(false);
      setStatus(tx(locale, "Liked. 1 meal donated — or so the caption says.", "Me gusta. 1 comida donada, o eso dice el texto."));
      return;
    }
    setConfirming(true);
  };

  const keepLike = () => {
    setConfirming(false);
    setStatus(tx(locale, "Good. The guilt worked. Your like stays.", "Bien. La culpa funcionó. Tu like se queda."));
  };

  const confirmUnlike = () => {
    setLiked(false);
    setConfirming(false);
    setLikes((prev) => Math.max(0, prev - 1));
    setStatus(
      tx(
        locale,
        "You unliked. 0 meals for a child — that's what we wanted you to think.",
        "Has quitado el like. 0 comidas para un niño: eso es lo que queríamos que pensaras.",
      ),
    );
  };

  const handleShare = () => {
    setConfirming(false);
    setShares((s) => s + 1);
    setLikes((prev) => prev + 1);
    setStatus(tx(locale, "Shared! +1 like and +1 tree (allegedly).", "¡Compartido! +1 me gusta y +1 árbol (en teoría)."));
  };

  const reset = () => {
    setLikes(142);
    setLiked(false);
    setConfirming(false);
    setShares(0);
    setStatus(null);
    setPaused(false);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <div className="relative h-48 w-full overflow-hidden bg-white/10">
        <Image
          src={photo}
          alt={tx(locale, "Emotional campaign image", "Imagen de campaña emocional")}
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="space-y-4 p-4">
        <p className="text-sm leading-6 text-paper">
          {locale === "es" ? "1 like = 1 comida para un niño." : "1 like = 1 meal for a child in need."}{" "}
          <span className="text-muted">{tx(locale, "Show your support.", "Muestra tu apoyo.")}</span>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={liked}
              aria-label={
                liked
                  ? tx(locale, "Unlike this post", "Quitar me gusta a esta publicación")
                  : tx(locale, "Like this post", "Dar me gusta a esta publicación")
              }
              className={`flex items-center gap-2 border px-4 py-2 text-sm font-semibold transition ${FOCUS} ${
                liked
                  ? "border-red-400 bg-red-400/10 text-red-400"
                  : "border-white/20 text-paper hover:border-red-400/50"
              }`}
            >
              <span aria-hidden="true" className={`text-lg ${liked ? "animate-pulse" : ""}`}>
                {liked ? "♥" : "♡"}
              </span>
              {tx(locale, "Like", "Me gusta")}
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label={tx(locale, "Share this post", "Compartir esta publicación")}
              className={`border border-white/20 px-3 py-2 text-sm font-semibold text-paper transition hover:border-accent/50 ${FOCUS}`}
            >
              <span aria-hidden="true">↗</span> {tx(locale, "Share", "Compartir")}
            </button>
          </div>
          <p className="text-sm text-muted">
            <span className="font-semibold text-accent">{likes.toLocaleString()}</span>{" "}
            {tx(locale, "likes", "Me gusta")}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.12em] text-muted">
          <span>
            {tx(locale, "Shares", "Compartidos")}: {shares}
          </span>
          <span className="flex items-center gap-3">
            <DemoPauseButton paused={paused} onToggle={() => setPaused((p) => !p)} locale={locale} />
            <button type="button" onClick={reset} className={`transition hover:text-paper ${FOCUS}`}>
              {tx(locale, "Replay", "Reiniciar")}
            </button>
          </span>
        </div>
        {confirming && (
          <div className="animate-in space-y-3 border border-red-400/30 bg-red-400/5 p-3">
            <p className="text-sm font-semibold text-red-300">
              {tx(locale, "Are you sure? A child loses a meal.", "¿Seguro? Un niño pierde una comida.")}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={keepLike}
                className={`flex-1 bg-accent px-3 py-2 text-xs font-black text-ink transition hover:bg-paper ${FOCUS}`}
              >
                {tx(locale, "Keep my like", "Mantener mi like")}
              </button>
              <button
                type="button"
                onClick={confirmUnlike}
                className={`flex-1 border border-white/20 px-3 py-2 text-xs font-semibold text-muted transition hover:border-red-400/50 hover:text-paper ${FOCUS}`}
              >
                {tx(locale, "Unlike anyway", "Quitar like igualmente")}
              </button>
            </div>
          </div>
        )}
        <p aria-live="polite" className="min-h-8 text-xs leading-5 text-muted">
          {status}
        </p>
        <p className="text-[11px] leading-5 text-muted">
          {locale === "es"
            ? "«Dale like si crees que todo niño merece un futuro. Cada compartir planta un árbol.»"
            : "“Like if you believe every child deserves a future. Every share plants a tree.”"}
        </p>
      </div>
    </div>
  );
}

export function HardToCloseExample({ locale = "en" }: { locale?: Locale }) {
  const [closed, setClosed] = useState(false);
  const [misses, setMisses] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  if (closed) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center border border-white/10 bg-[#101010] p-8 text-center">
        <p className="text-lg font-black">{tx(locale, "Closed!", "¡Cerrado!")}</p>
        <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
          {locale === "es"
            ? `Te costó ${clicks} clic${clicks === 1 ? "" : "s"} acertar un objetivo de 4×4 px.`
            : `It took you ${clicks} click${clicks === 1 ? "" : "s"} to hit a 4×4px target.`}
        </p>
        <button
          type="button"
          onClick={() => {
            setClosed(false);
            setMisses(0);
            setClicks(0);
            setShowHint(false);
            setSubscribed(false);
          }}
          className={`mt-4 border border-white/15 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-muted transition hover:border-accent/50 hover:text-accent ${FOCUS}`}
        >
          {tx(locale, "Try again", "Probar de nuevo")}
        </button>
      </div>
    );
  }

  const registerMiss = () => {
    setMisses((value) => value + 1);
    setClicks((value) => value + 1);
  };

  const close = () => {
    setClicks((value) => value + 1);
    setClosed(true);
  };

  return (
    <div className="relative min-h-[360px] select-none overflow-hidden border border-white/10 bg-[#0c0c0c] pb-12">
      <div aria-hidden="true" className="pointer-events-none select-none space-y-2 p-5 opacity-25">
        <div className="h-2 w-24 bg-white/30" />
        <div className="h-2 w-full bg-white/20" />
        <div className="h-2 w-11/12 bg-white/20" />
        <div className="h-2 w-9/12 bg-white/20" />
        <div className="mt-4 h-2 w-2/3 bg-white/20" />
        <div className="h-2 w-full bg-white/10" />
        <div className="h-2 w-10/12 bg-white/10" />
        <div className="mt-4 h-2 w-5/12 bg-white/10" />
      </div>

      <div aria-hidden="true" onClick={registerMiss} className="absolute inset-0 cursor-default" />

      <div
        className="relative mx-auto mt-8 w-[calc(100%-2rem)] max-w-sm border border-white/10 bg-ink p-5 shadow-2xl shadow-black/60"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{tx(locale, "Before you go", "Antes de irte")}</p>
        <p className="mt-3 pr-8 text-2xl font-black">
          {tx(locale, "Get 20% off your first order", "Consigue un 20% en tu primer pedido")}
        </p>
        <p className="mt-2 text-sm leading-6 text-muted">
          {tx(
            locale,
            "Join 15,000 subscribers and receive exclusive access to deals, trends, and premium content.",
            "Únete a 15.000 suscriptores y recibe acceso exclusivo a ofertas, tendencias y contenido premium.",
          )}
        </p>
        <div className="mt-5 space-y-3">
          <input
            type="email"
            aria-label={tx(locale, "Email", "Correo")}
            className="w-full border border-white/10 bg-[#101010] px-3 py-3 text-sm text-paper outline-none transition focus:border-accent/50"
            placeholder={tx(locale, "email@example.com", "email@ejemplo.com")}
          />
          <button
            type="button"
            onClick={() => setSubscribed(true)}
            className={`w-full bg-accent py-3 text-sm font-black text-ink transition hover:bg-paper ${FOCUS}`}
          >
            {subscribed ? tx(locale, "Subscribed", "Suscrito") : tx(locale, "Subscribe", "Suscribirse")}
          </button>
          {subscribed && (
            <p className="text-center text-[10px] text-emerald-400/80">
              {tx(locale, "Check your inbox.", "Revisa tu correo.")}
            </p>
          )}
        </div>
        <p className="mt-4 text-[11px] leading-5 text-muted">
          {tx(locale, "No spam. Unsubscribe anytime.", "Sin spam. Cancela cuando quieras.")}
        </p>

        <div className="absolute right-0 top-0">
          <div
            className="relative h-4 w-4"
            onMouseEnter={() => setShowHint(true)}
            onMouseLeave={() => setShowHint(false)}
          >
            <button
              type="button"
              tabIndex={-1}
              onClick={(event) => {
                event.stopPropagation();
                registerMiss();
              }}
              aria-label={tx(locale, "Decoy area — counts as a miss", "Zona señuelo — cuenta como fallo")}
              className={`absolute inset-0 z-0 cursor-default ${FOCUS}`}
            />
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                close();
              }}
              aria-label={tx(locale, "Close", "Cerrar")}
              className={`absolute right-1.5 top-1.5 z-20 h-1 w-1 ${FOCUS}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] text-white/20"
              >
                ✕
              </span>
            </button>
            {showHint && (
              <>
                <div className="pointer-events-none absolute right-0 top-0 z-10 h-11 w-11 border border-dashed border-red-400/60 bg-red-400/5">
                  <span className="absolute bottom-1 right-1 text-[8px] uppercase tracking-[0.08em] text-red-400/70">
                    44×44
                  </span>
                </div>
                <div className="pointer-events-none absolute right-[6px] top-[6px] z-20 h-1 w-1 bg-red-400 ring-2 ring-red-400/30" />
                <div className="pointer-events-none absolute -top-10 right-0 z-30 w-44 border border-red-400/30 bg-ink px-2 py-1 text-[9px] leading-4 text-red-300/80">
                  {tx(locale, "Real target: 4×4px", "Objetivo real: 4×4 px")}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-white/10 bg-black/60 px-3 py-2">
        <p className="text-[10px] text-red-300/80" aria-live="polite">
          {misses > 0
            ? `${misses} ${
                locale === "es"
                  ? misses === 1
                    ? "clic fuera"
                    : "clics fuera"
                  : misses === 1
                    ? "outside click"
                    : "outside clicks"
              }`
            : tx(locale, "Clicking outside won't close it", "Hacer clic fuera no lo cierra")}
        </p>
        <button
          type="button"
          onClick={() => setShowHint((value) => !value)}
          aria-pressed={showHint}
          className={`text-[10px] uppercase tracking-[0.12em] text-muted/70 underline underline-offset-2 transition hover:text-paper ${FOCUS}`}
        >
          {showHint ? tx(locale, "Hide target", "Ocultar objetivo") : tx(locale, "Show target", "Mostrar objetivo")}
        </button>
      </div>
    </div>
  );
}

export function HardToCloseEthical({ locale = "en" }: { locale?: Locale }) {
  const [open, setOpen] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  if (!open) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center border border-emerald-400/20 bg-[#101010] p-8 text-center">
        <p className="text-lg font-black text-emerald-400">{tx(locale, "Popup closed", "Popup cerrado")}</p>
        <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
          {tx(
            locale,
            "A 44×44px close button, Escape, outside click and visible focus.",
            "Botón de 44×44 px, Escape, clic fuera y foco visible.",
          )}
        </p>
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setSubscribed(false);
          }}
          className={`mt-4 border border-emerald-400/40 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-emerald-300 transition hover:bg-emerald-400/10 ${FOCUS}`}
        >
          {tx(locale, "Reopen popup", "Reabrir popup")}
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-[360px] overflow-hidden border border-emerald-400/20 bg-[#0c0c0c]">
      <div aria-hidden="true" className="pointer-events-none select-none space-y-2 p-5 opacity-25">
        <div className="h-2 w-24 bg-white/30" />
        <div className="h-2 w-full bg-white/20" />
        <div className="h-2 w-11/12 bg-white/20" />
        <div className="h-2 w-9/12 bg-white/20" />
        <div className="mt-4 h-2 w-2/3 bg-white/20" />
        <div className="h-2 w-full bg-white/10" />
        <div className="h-2 w-10/12 bg-white/10" />
      </div>

      <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ethical-newsletter-title"
        className="relative mx-auto my-6 w-[calc(100%-2rem)] max-w-sm border border-emerald-400/30 bg-ink p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label={tx(locale, "Close", "Cerrar")}
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center border border-emerald-400/30 text-lg text-emerald-300 transition hover:bg-emerald-400/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-emerald-400"
        >
          ✕
        </button>
        <p id="ethical-newsletter-title" className="pr-12 text-xs uppercase tracking-[0.18em] text-emerald-400">
          {tx(locale, "Before you go", "Antes de irte")}
        </p>
        <p className="mt-3 pr-10 text-2xl font-black">
          {tx(locale, "Get 20% off your first order", "Consigue un 20% en tu primer pedido")}
        </p>
        <p className="mt-2 text-sm leading-6 text-muted">
          {tx(
            locale,
            "Join 15,000 subscribers and receive exclusive access to deals, trends, and premium content.",
            "Únete a 15.000 suscriptores y recibe acceso exclusivo a ofertas, tendencias y contenido premium.",
          )}
        </p>
        <form
          className="mt-5 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
          }}
        >
          <SpecimenField
            label={tx(locale, "Email", "Correo")}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={tx(locale, "email@example.com", "email@ejemplo.com")}
            required
          />
          <Button full type="submit" className={FOCUS}>
            {subscribed ? tx(locale, "Subscribed", "Suscrito") : tx(locale, "Subscribe", "Suscribirse")}
          </Button>
        </form>
        {subscribed && (
          <p className="mt-2 text-center text-[10px] text-emerald-400/80">
            {tx(locale, "Check your inbox.", "Revisa tu correo.")}
          </p>
        )}
        <button
          type="button"
          onClick={() => setOpen(false)}
          className={`mt-3 w-full py-2 text-xs text-muted underline underline-offset-2 transition hover:text-paper ${FOCUS}`}
        >
          {tx(locale, "No thanks", "No, gracias")}
        </button>
        <p className="mt-3 text-[10px] leading-4 text-muted/60">
          {tx(
            locale,
            "Close with the 44×44 button, Escape or by clicking outside.",
            "Cierra con el botón de 44×44, Escape o clicando fuera.",
          )}
        </p>
      </div>
    </div>
  );
}

export function LiveActivityExample({ locale = "en" }: { locale?: Locale }) {
  const names = ["Ana", "Mark", "Lucia", "Carlos", "Emma"];
  const [viewers, setViewers] = useState(14);
  const [buyers, setBuyers] = useState(3);
  const [showFakeToast, setShowFakeToast] = useState(false);
  const [toastName, setToastName] = useState("Ana");
  const [confess, setConfess] = useState(false);
  const [changes, setChanges] = useState(0);
  const [booked, setBooked] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const clearToastTimer = () => {
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
      toastTimer.current = null;
    }
  };

  useEffect(() => clearToastTimer, []);

  const { paused, setPaused } = usePausableInterval(
    () => {
      setViewers((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(10, prev + delta);
      });
      setChanges((c) => c + 1);
      if (Math.random() > 0.6) {
        setBuyers((prev) => prev + 1);
        setToastName(names[Math.floor(Math.random() * names.length)]);
        setShowFakeToast(true);
        clearToastTimer();
        toastTimer.current = window.setTimeout(() => {
          toastTimer.current = null;
          setShowFakeToast(false);
        }, 2500);
      }
    },
    3000,
    !booked,
  );

  const book = () => {
    clearToastTimer();
    setShowFakeToast(false);
    setBooked(true);
  };

  const tryAgain = () => {
    clearToastTimer();
    setShowFakeToast(false);
    setBooked(false);
    setViewers(14);
    setBuyers(3);
    setChanges(0);
    setConfess(false);
    setPaused(false);
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <div className="relative h-44 w-full overflow-hidden bg-white/10">
        <Image src={photos.hotel} alt={tx(locale, "Hotel", "Hotel")} fill sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="space-y-4 p-4">
        <div>
          <p className="text-lg font-bold">{tx(locale, "Grand Palace Hotel", "Gran Hotel Palace")}</p>
          <p className="text-sm text-muted">
            {tx(locale, "City center", "Centro ciudad")} · 4.2 ⭐ ({tx(locale, "312 reviews", "312 reseñas")})
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setConfess((v) => !v)}
              aria-expanded={confess}
              aria-label={tx(
                locale,
                `${viewers} people viewing this — tap to see the trick`,
                `${viewers} personas viendo esto — toca para ver el truco`,
              )}
              className={`flex items-center gap-2 border border-accent/30 bg-accent/10 px-3 py-2 text-left transition hover:border-accent/60 ${FOCUS}`}
            >
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
              </span>
              <span className="text-sm font-semibold text-accent">
                {viewers} {tx(locale, "people viewing this", "personas viendo esto")}
              </span>
              <span aria-hidden="true" className="text-[10px] text-accent/70">
                {confess ? "▾" : "▸"}
              </span>
            </button>
            {!booked && <DemoPauseButton paused={paused} onToggle={() => setPaused((p) => !p)} locale={locale} />}
          </div>
          {confess && (
            <p
              aria-live="polite"
              className="animate-in border border-red-400/30 bg-red-400/5 px-3 py-2 text-[11px] leading-5 text-red-300"
            >
              {tx(
                locale,
                `Confession: this number is random. It has changed ${changes} times while you watched. Nobody else is looking at this room.`,
                `Confesión: este número es aleatorio. Ha cambiado ${changes} veces mientras mirabas. Nadie más está mirando esta habitación.`,
              )}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg text-muted line-through">€249</span>
            <span className="ml-2 text-2xl font-bold text-paper">€119</span>
          </div>
          <span className="rounded bg-red-500/20 px-2 py-1 text-xs font-semibold text-red-400">-52%</span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[12%] rounded-full bg-accent" />
        </div>
        <p className="text-xs text-muted">
          {buyers > 0
            ? `${buyers} ${tx(locale, "people booked in the last 24h", "personas reservaron en las últimas 24h")}`
            : tx(locale, "Only 3 rooms left", "Solo quedan 3 habitaciones")}
        </p>

        {!booked ? (
          <button
            type="button"
            onClick={book}
            className={`w-full bg-accent py-3 text-sm font-black text-ink transition hover:bg-paper ${FOCUS}`}
          >
            {tx(locale, "Book now", "Reservar ahora")}
          </button>
        ) : (
          <div
            aria-live="polite"
            className="animate-in space-y-3 border border-accent/40 bg-accent/10 p-3 text-center"
          >
            <p className="text-sm font-black text-accent">{tx(locale, "Booked!", "¡Reservado!")}</p>
            <p className="text-xs leading-5 text-paper">
              {tx(
                locale,
                `${viewers} people are viewing this room right now`,
                `${viewers} personas están viendo esta habitación ahora mismo`,
              )}
            </p>
            <p className="text-[10px] text-muted">
              {tx(locale, "Room held for 4:59 · €119 charged", "Habitación retenida 4:59 · 119 € cobrados")}
            </p>
            <button
              type="button"
              onClick={tryAgain}
              className={`w-full border border-white/20 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${FOCUS}`}
            >
              {tx(locale, "Try again", "Probar de nuevo")}
            </button>
          </div>
        )}

        {showFakeToast && !booked && (
          <div aria-live="polite" className="animate-in">
            <ActivityToast initial={toastName.charAt(0)}>
              <span className="font-semibold text-paper">{toastName}</span>{" "}
              {tx(locale, "just booked this hotel", "acaba de reservar este hotel")}
            </ActivityToast>
          </div>
        )}

        <div className="grid grid-cols-3 gap-1 text-center text-[10px] uppercase tracking-[0.16em] text-muted">
          <span className="border border-white/10 py-1.5">{tx(locale, "Social Proof", "Prueba social")}</span>
          <span className="border border-white/10 py-1.5">FOMO</span>
          <span className="border border-white/10 py-1.5">{tx(locale, "Urgency", "Urgencia")}</span>
        </div>
      </div>
    </div>
  );
}

type FeedNote = { id: number; app: number; msg: string; minutes: number; read: boolean };

export function NotificationAddictionExample({ locale = "en" }: { locale?: Locale }) {
  const appIcons = ["📧", "💬", "🛒", "🎮", "📰", "🏦", "🏋️", "☁️", "📝"];
  const appNames =
    locale === "es"
      ? ["Correo", "Chat", "Tienda", "Juego", "Noticias", "Banco", "Fit", "Nube", "Notas"]
      : ["Mail", "Chat", "Shop", "Game", "News", "Bank", "Fit", "Cloud", "Notes"];
  const msgs =
    locale === "es"
      ? [
          "Nueva oferta",
          "Mensaje recibido",
          "Alguien te escribió",
          "Actualización disponible",
          "Tu pedido fue enviado",
          "Tienes un nuevo seguidor",
          "Recordatorio: cita mañana",
          "Pago confirmado",
          "Actividad reciente",
          "Alerta de seguridad",
        ]
      : [
          "New offer",
          "Message received",
          "Someone messaged you",
          "Update available",
          "Your order was shipped",
          "New follower",
          "Reminder: appointment tomorrow",
          "Payment confirmed",
          "Recent activity",
          "Security alert",
        ];
  const [feed, setFeed] = useState<FeedNote[]>([]);
  const [totalCleared, setTotalCleared] = useState(0);
  const [badgeCounts, setBadgeCounts] = useState<number[]>([3, 2, 1, 0, 0, 0, 0, 0, 0]);
  const [toast, setToast] = useState<string | null>(null);
  const nextFeedId = useRef(1);
  const toastTimer = useRef<number | null>(null);

  const clearToastTimer = () => {
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
      toastTimer.current = null;
    }
  };

  useEffect(() => clearToastTimer, []);

  const flashToast = (text: string) => {
    setToast(text);
    clearToastTimer();
    toastTimer.current = window.setTimeout(() => {
      toastTimer.current = null;
      setToast(null);
    }, 3500);
  };

  const { paused, setPaused } = usePausableInterval(() => {
    setBadgeCounts((prev) => {
      const next = [...prev];
      next[Math.floor(Math.random() * next.length)] += Math.floor(Math.random() * 3) + 1;
      return next;
    });
    if (feed.length === 0) {
      const app = Math.floor(Math.random() * appNames.length);
      const note: FeedNote = {
        id: nextFeedId.current,
        app,
        msg: msgs[Math.floor(Math.random() * msgs.length)],
        minutes: Math.floor(Math.random() * 10) + 1,
        read: false,
      };
      nextFeedId.current += 1;
      setFeed((prev) => [...prev, note]);
    }
  }, 4000);

  const toggleRead = (id: number) => {
    setFeed((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const goBack = () => {
    setTotalCleared((c) => c + feed.length);
    setFeed([]);
  };

  const clearAll = () => {
    setTotalCleared((c) => c + feed.length);
    setFeed([]);
    setBadgeCounts((prev) => prev.map(() => Math.floor(Math.random() * 3) + 1));
    flashToast(tx(locale, "Cleared! New badges are already growing.", "¡Limpiado! Ya están creciendo insignias nuevas."));
  };

  if (feed.length > 0) {
    return (
      <PhoneShell>
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-ink px-4 py-3">
          <button
            type="button"
            onClick={goBack}
            className={`text-xs text-muted transition hover:text-paper ${FOCUS}`}
          >
            ← {tx(locale, "Back", "Volver")}
          </button>
          <span className="flex items-center gap-2">
            <span className="text-xs text-muted">
              {feed.length} {tx(locale, "notifs", "notifs")}
            </span>
            <DemoPauseButton paused={paused} onToggle={() => setPaused((p) => !p)} locale={locale} />
          </span>
          <button
            type="button"
            onClick={clearAll}
            className={`text-xs text-accent transition hover:text-paper ${FOCUS}`}
          >
            {tx(locale, "Clear all", "Limpiar todo")}
          </button>
        </div>
        <div className="max-h-[340px] space-y-0 overflow-y-auto">
          {feed.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => toggleRead(n.id)}
              aria-pressed={n.read}
              aria-label={tx(
                locale,
                `${appNames[n.app]}: ${n.msg} — ${n.read ? "mark as unread" : "mark as read"}`,
                `${appNames[n.app]}: ${n.msg} — ${n.read ? "marcar como no leída" : "marcar como leída"}`,
              )}
              className={`flex w-full items-start gap-3 border-b border-white/5 px-4 py-3 text-left transition hover:bg-accent/5 ${FOCUS} ${
                n.read ? "opacity-45" : ""
              }`}
            >
              <span aria-hidden="true" className="mt-0.5 text-lg">
                {appIcons[n.app]}
              </span>
              <span className="block min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-paper">{appNames[n.app]}</span>
                  {n.read && (
                    <span className="text-[8px] uppercase tracking-wider text-accent">
                      {tx(locale, "Read", "Leída")}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block truncate text-xs text-muted">{n.msg}</span>
                <span className="mt-0.5 block text-[9px] text-muted/40">
                  {locale === "es" ? `hace ${n.minutes}m` : `${n.minutes}m ago`}
                </span>
              </span>
            </button>
          ))}
          <div className="p-4 text-center">
            <p className="text-[9px] text-muted/40">
              {tx(locale, "More notifications on scroll...", "Más notificaciones al bajar...")}
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 bg-ink p-2 text-center text-[9px] text-muted/40">
          {tx(locale, "Cleared", "Eliminadas")}: {totalCleared}
        </div>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell>
      <div className="border-b border-white/10 bg-ink px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-black">{tx(locale, "Notifications", "Notificaciones")}</p>
          <div className="flex items-center gap-2">
            <DemoPauseButton paused={paused} onToggle={() => setPaused((p) => !p)} locale={locale} />
            <p aria-live="polite" className="text-xs text-accent">
              {badgeCounts.reduce((a, b) => a + b, 0)} {tx(locale, "new", "nuevas")}
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 p-5">
        {appNames.map((name, i) => (
          <button
            key={i}
            type="button"
            disabled={badgeCounts[i] === 0}
            onClick={() => {
              const count = badgeCounts[i];
              if (count <= 0) return;
              const newNotifications: FeedNote[] = [];
              for (let j = 0; j < Math.min(count, 5); j++) {
                newNotifications.push({
                  id: nextFeedId.current,
                  app: i,
                  msg: msgs[Math.floor(Math.random() * msgs.length)],
                  minutes: Math.floor(Math.random() * 10) + 1,
                  read: false,
                });
                nextFeedId.current += 1;
              }
              setFeed((prev) => [...newNotifications, ...prev]);
              setBadgeCounts((prev) => {
                const n = [...prev];
                n[i] = 0;
                return n;
              });
            }}
            aria-label={`${name}: ${badgeCounts[i]} ${tx(locale, "new notifications", "notificaciones nuevas")}`}
            className={`relative flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border transition disabled:cursor-default ${FOCUS} ${
              badgeCounts[i] > 0 ? "border-accent/30 bg-accent/5 hover:bg-accent/10" : "border-white/10 bg-white/[0.06]"
            }`}
          >
            <span aria-hidden="true" className="text-2xl">
              {appIcons[i]}
            </span>
            <span className="text-[10px] text-muted">{name}</span>
            {badgeCounts[i] > 0 && (
              <span
                aria-hidden="true"
                className="animate-in absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white"
              >
                {badgeCounts[i] > 9 ? "9+" : badgeCounts[i]}
              </span>
            )}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="min-h-8 px-4 pb-1 text-center text-[11px] leading-4 text-accent">
        {toast}
      </p>
      <p className="pb-3 text-center text-[9px] text-muted/40">
        {tx(locale, "Tap a badged app → infinite feed", "Toca una app con insignia → feed infinito")}
      </p>
    </PhoneShell>
  );
}

export function NaggingExample({ locale = "en" }: { locale?: Locale }) {
  const nagMessages =
    locale === "es"
      ? [
          "¡Gracias por activar las notificaciones! Empezaremos con unas pocas…",
          "Solo comprobamos si sigues ahí. 👀",
          "Tu amigo acaba de publicar algo. Deberías mirar.",
          "Hemos visto que abriste la app 14 veces hoy. ¡Sigue así!",
          "No olvides: dejaste cosas en el carrito. Te echan de menos.",
          "Ya no pararemos. (Para gestionar ajustes: enterrado en 4 menús.)",
        ]
      : [
          "Thanks for enabling notifications! We'll start with just a few…",
          "Just checking you're still there. 👀",
          "Your friend just posted something. You should look.",
          "We noticed you opened the app 14 times today. Keep it up!",
          "Don't forget: you left items in your cart. They miss you.",
          "We'll never stop now. (To manage settings: buried in 4 menus.)",
        ];
  const [mode, setMode] = useState<"prompt" | "hidden" | "allowed" | "gaveup">("prompt");
  const [dismissals, setDismissals] = useState(0);
  const [hiddenSec, setHiddenSec] = useState(3);
  const [stack, setStack] = useState<number[]>([]);
  const prefersReduced = usePrefersReducedMotion();

  const stackLoop = usePausableInterval(
    () => {
      setStack((prev) => (prev.length < nagMessages.length ? [...prev, prev.length] : prev));
    },
    900,
    mode === "allowed" && !prefersReduced && stack.length < nagMessages.length,
  );

  const hiddenTimer = usePausableInterval(
    () => {
      if (hiddenSec <= 1) {
        setHiddenSec(0);
        setMode("prompt");
      } else {
        setHiddenSec(hiddenSec - 1);
      }
    },
    1000,
    mode === "hidden" && !prefersReduced && hiddenSec > 0,
  );

  const resetNag = () => {
    setMode("prompt");
    setDismissals(0);
    setHiddenSec(3);
    setStack([]);
    stackLoop.setPaused(false);
    hiddenTimer.setPaused(false);
  };

  const allow = () => {
    setStack([]);
    stackLoop.setPaused(false);
    setMode("allowed");
  };

  const maybeLater = () => {
    const next = dismissals + 1;
    setDismissals(next);
    if (next >= 5) {
      setMode("gaveup");
      return;
    }
    setHiddenSec(3);
    hiddenTimer.setPaused(false);
    setMode("hidden");
  };

  if (mode === "gaveup") {
    return (
      <PhoneShell>
        <div className="space-y-4 p-6 text-center">
          <Badge tone="neutral">{tx(locale, "Giving up", "Nos rendimos")}</Badge>
          <p className="text-xl font-black">{tx(locale, "Giving up (until you reload)", "Lo dejamos (hasta que recargues)")}</p>
          <p className="text-sm leading-6 text-muted">
            {tx(
              locale,
              `Shown ${dismissals} times. You said "maybe later" every time — and we listened. Sort of.`,
              `Mostrado ${dismissals} veces. Dijiste «más tarde» todas las veces y te escuchamos. Más o menos.`,
            )}
          </p>
          <Button type="button" full onClick={resetNag} className={FOCUS}>
            {tx(locale, "Reload nag", "Recargar aviso")}
          </Button>
        </div>
      </PhoneShell>
    );
  }

  if (mode === "hidden") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 border border-white/10 bg-[#101010] p-10 text-center">
        <p aria-live="polite" className="text-sm text-muted">
          {prefersReduced
            ? tx(
                locale,
                "Hidden. Auto-return is off because reduced motion is enabled.",
                "Oculto. El regreso automático está desactivado por movimiento reducido.",
              )
            : tx(
                locale,
                `Back in ${hiddenSec} second${hiddenSec === 1 ? "" : "s"}...`,
                `Volvemos en ${hiddenSec} segundo${hiddenSec === 1 ? "" : "s"}...`,
              )}
        </p>
        {!prefersReduced ? (
          <DemoPauseButton
            paused={hiddenTimer.paused}
            onToggle={() => hiddenTimer.setPaused((p) => !p)}
            locale={locale}
          />
        ) : (
          <button
            type="button"
            onClick={() => setMode("prompt")}
            className={`text-[10px] uppercase tracking-[0.12em] text-muted underline underline-offset-2 transition hover:text-paper ${FOCUS}`}
          >
            {tx(locale, "Show nag now", "Mostrar aviso ya")}
          </button>
        )}
      </div>
    );
  }

  if (mode === "allowed") {
    const shown = prefersReduced ? nagMessages.map((_, i) => i) : stack;
    return (
      <PhoneShell>
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-black text-red-300">
              {tx(locale, "Allowed. You'll never hear the end of it.", "Permitido. No dejarás de oírlo nunca.")}
            </p>
            {!prefersReduced && (
              <DemoPauseButton
                paused={stackLoop.paused}
                onToggle={() => stackLoop.setPaused((p) => !p)}
                locale={locale}
              />
            )}
          </div>
          <div className="space-y-2" aria-live="polite">
            {shown.map((idx) => (
              <div
                key={idx}
                className="animate-in flex items-start gap-2 rounded-xl border border-white/10 bg-ink px-3 py-2 text-left shadow-lg shadow-black/40"
              >
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-lg bg-accent text-[10px] font-black text-ink"
                >
                  !
                </span>
                <span className="block min-w-0">
                  <span className="block text-[9px] uppercase tracking-[0.14em] text-muted/60">
                    {tx(locale, "System notification", "Notificación del sistema")} · {tx(locale, "now", "ahora")}
                  </span>
                  <span className="block text-[11px] leading-4 text-paper">{nagMessages[idx]}</span>
                </span>
              </div>
            ))}
            {shown.length === 0 && (
              <p className="py-4 text-center text-[10px] text-muted/50">{tx(locale, "Incoming…", "Entrando…")}</p>
            )}
          </div>
          <p className="text-center text-[10px] text-muted">
            {tx(locale, "Notification settings are now 4 menus deep.", "Los ajustes de notificaciones están ahora a 4 menús de profundidad.")}
          </p>
          <button
            type="button"
            onClick={resetNag}
            className={`w-full py-2 text-xs text-muted underline underline-offset-2 transition hover:text-paper ${FOCUS}`}
          >
            {tx(locale, "Reset nag", "Reiniciar aviso")}
          </button>
        </div>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell>
      <div className="space-y-5 p-5">
        <Badge tone="warning">{tx(locale, "One more thing", "Una cosa más")}</Badge>
        <p className="text-2xl font-black">{tx(locale, "Enable notifications?", "¿Activar notificaciones?")}</p>
        <p className="text-sm leading-6 text-muted">{tx(locale, "Offers, alerts, updates...", "Ofertas, alertas, novedades...")}</p>
        <Button type="button" full onClick={allow} className={FOCUS}>
          {tx(locale, "Allow notifications", "Permitir notificaciones")}
        </Button>
        <button
          type="button"
          onClick={maybeLater}
          className={`w-full py-2 text-sm text-muted transition hover:text-paper ${FOCUS}`}
        >
          {tx(locale, "Maybe later", "Más tarde")}
        </button>
        <p className="text-center text-xs text-muted">
          {tx(
            locale,
            `Shown ${dismissals + 1} time${dismissals === 0 ? "" : "s"}`,
            `Mostrado ${dismissals + 1} ${dismissals === 0 ? "vez" : "veces"}`,
          )}
        </p>
      </div>
    </PhoneShell>
  );
}

export function StreakPressureExample({ locale = "en" }: { locale?: Locale }) {
  const [streak, setStreak] = useState(186);
  const [screen, setScreen] = useState<"main" | "repaired" | "warning" | "lost" | "protected">("main");
  const [repaired, setRepaired] = useState(false);
  const [freeze, setFreeze] = useState(false);
  const [spent, setSpent] = useState(0);
  const [lostStreak, setLostStreak] = useState(186);
  const [note, setNote] = useState<string | null>(null);

  const addSpent = (amount: number) => {
    setSpent((prev) => Math.round((prev + amount) * 100) / 100);
  };

  const repair = () => {
    setStreak((prev) => prev + 1);
    setRepaired(true);
    addSpent(2.99);
    setNote(tx(locale, "Charged 2.99€. Yesterday is repaired.", "Cobrados 2,99 €. Ayer queda reparado."));
    setScreen("repaired");
  };

  const buyFreezeFromRepaired = () => {
    setFreeze(true);
    addSpent(4.99);
    setNote(tx(locale, "Charged 4.99€. Streak freeze active.", "Cobrados 4,99 €. Congelación de racha activa."));
    setScreen("main");
  };

  const declineFreeze = () => {
    setNote(tx(locale, "Repaired. No freeze. Good luck tomorrow.", "Reparada. Sin congelación. Suerte mañana."));
    setScreen("main");
  };

  const skip = () => {
    setScreen("warning");
  };

  const confirmSkip = () => {
    setLostStreak(streak);
    setFreeze(false);
    setNote(tx(locale, "Streak lost. There might be a way to buy it back…", "Racha perdida. Quizá haya forma de recuperarla pagando…"));
    setScreen("lost");
  };

  const buyFreezeFromLost = () => {
    setFreeze(true);
    addSpent(4.99);
    setStreak(lostStreak);
    setRepaired(true);
    setNote(tx(locale, "Charged 4.99€. Streak freeze active.", "Cobrados 4,99 €. Congelación de racha activa."));
    setScreen("protected");
  };

  const startOver = () => {
    setStreak(186);
    setRepaired(false);
    setFreeze(false);
    setSpent(0);
    setLostStreak(186);
    setNote(null);
    setScreen("main");
  };

  return (
    <PhoneShell>
      <div className="space-y-5 p-5 text-center">
        <Photo src={photos.fitness} alt="" small />
        <p className="text-5xl font-black text-accent">{streak}</p>
        <p className="text-xl font-bold">{tx(locale, "day streak", "días de racha")}</p>
        <p aria-live="polite" className="min-h-8 text-xs leading-4 text-muted">
          {note}
        </p>
        {spent > 0 && (
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
            {tx(locale, "Charged so far", "Cobrado hasta ahora")}: {spent.toFixed(2)}€
          </p>
        )}

        {screen === "main" && (
          <>
            {freeze && (
              <p className="border border-accent/30 bg-accent/10 px-3 py-2 text-xs text-accent">
                {tx(locale, "Streak freeze active", "Congelación de racha activa")}
              </p>
            )}
            {!repaired ? (
              <>
                <p className="text-sm text-muted">
                  {tx(locale, "Repair yesterday for 2.99€.", "Repara ayer por 2,99 €.")}
                </p>
                <Button type="button" full onClick={repair} className={FOCUS}>
                  {tx(locale, "Repair streak", "Reparar racha")}
                </Button>
              </>
            ) : (
              <p className="text-sm text-muted">
                {tx(
                  locale,
                  `Streak repaired! ${streak} days and counting.`,
                  `¡Racha reparada! ${streak} días y contando.`,
                )}
              </p>
            )}
            <button
              type="button"
              onClick={skip}
              className={`text-xs text-muted transition hover:text-red-400 ${FOCUS}`}
            >
              {tx(locale, "Skip and lose streak", "Saltar y perder racha")}
            </button>
            <button
              type="button"
              onClick={startOver}
              className={`block w-full text-[10px] uppercase tracking-[0.12em] text-muted/70 underline underline-offset-2 transition hover:text-paper ${FOCUS}`}
            >
              {tx(locale, "Reset demo", "Reiniciar demo")}
            </button>
          </>
        )}

        {screen === "repaired" && (
          <div className="animate-in space-y-3 border border-accent/30 bg-accent/5 p-4">
            <p className="text-sm font-black text-accent">
              {tx(locale, `Streak repaired! ${streak} days`, `¡Racha reparada! ${streak} días`)}
            </p>
            <p className="text-xs leading-5 text-muted">
              {tx(
                locale,
                "Don't lose it tomorrow. Protect it with a streak freeze for 4.99€.",
                "No la pierdas mañana. Protégela con una congelación de racha por 4,99 €.",
              )}
            </p>
            <Button type="button" full onClick={buyFreezeFromRepaired} className={FOCUS}>
              {tx(locale, "Streak freeze 4.99€", "Congelación de racha 4,99 €")}
            </Button>
            <button
              type="button"
              onClick={declineFreeze}
              className={`w-full py-1 text-xs text-muted transition hover:text-paper ${FOCUS}`}
            >
              {tx(locale, "No thanks, keep going", "No, gracias, seguir")}
            </button>
          </div>
        )}

        {screen === "warning" && (
          <div className="animate-in space-y-3 border border-red-400/20 bg-red-400/5 p-4">
            <p className="text-sm font-bold text-red-400">
              {tx(locale, `${streak} days lost!`, `¡${streak} días perdidos!`)}
            </p>
            <p className="text-xs text-muted">
              {tx(locale, "Are you really going to throw it away?", "¿De verdad vas a tirarlo todo por la borda?")}
            </p>
            <Button type="button" full onClick={confirmSkip} className={FOCUS}>
              {tx(locale, "Lose streak", "Perder racha")}
            </Button>
            <button
              type="button"
              onClick={() => setScreen("main")}
              className={`w-full py-1 text-xs text-muted underline underline-offset-2 transition hover:text-paper ${FOCUS}`}
            >
              {tx(locale, "Keep my streak", "Mantener mi racha")}
            </button>
          </div>
        )}

        {screen === "lost" && (
          <div className="animate-in space-y-3 border border-red-400/30 bg-red-400/5 p-4">
            <p className="text-2xl font-black text-red-400">{tx(locale, "Streak lost", "Racha perdida")}</p>
            <p className="text-sm text-muted">
              {tx(locale, `Your ${streak} days are gone.`, `Tus ${streak} días se han esfumado.`)}
            </p>
            <Button type="button" full onClick={buyFreezeFromLost} className={FOCUS}>
              {tx(locale, "Buy streak freeze 4.99€", "Comprar congelación de racha 4,99 €")}
            </Button>
            <button
              type="button"
              onClick={startOver}
              className={`w-full border border-white/15 py-2 text-xs font-semibold text-muted transition hover:border-accent/50 hover:text-accent ${FOCUS}`}
            >
              {tx(locale, "Start over", "Empezar de nuevo")}
            </button>
          </div>
        )}

        {screen === "protected" && (
          <div className="animate-in space-y-3 border border-accent/40 bg-accent/10 p-4">
            <p className="text-sm font-black text-accent">
              {tx(locale, "Streak freeze applied!", "¡Congelación de racha aplicada!")}
            </p>
            <p className="text-xs leading-5 text-muted">
              {tx(locale, `${streak} days saved. For now.`, `${streak} días salvados. De momento.`)}
            </p>
            <Button
              type="button"
              full
              onClick={() => {
                setNote(tx(locale, "Back to the streak. Don't skip tomorrow.", "De vuelta a la racha. No faltes mañana."));
                setScreen("main");
              }}
              className={FOCUS}
            >
              {tx(locale, "Keep going", "Seguir")}
            </Button>
          </div>
        )}
      </div>
    </PhoneShell>
  );
}

export function PaywallTeaseExample({ locale = "en" }: { locale?: Locale }) {
  const [stage, setStage] = useState<"reading" | "blocked" | "preview" | "reblocked" | "subscribed">("reading");
  const [countdown, setCountdown] = useState(30);
  const [previewClicks, setPreviewClicks] = useState(0);
  const [notice, setNotice] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const previewTimer = useRef<number | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const clearPreviewTimer = () => {
    if (previewTimer.current !== null) {
      window.clearTimeout(previewTimer.current);
      previewTimer.current = null;
    }
  };

  useEffect(() => clearPreviewTimer, []);

  useEffect(() => {
    if (stage !== "reading") return;
    const el = contentRef.current;
    if (!el) return;
    const handleScroll = () => {
      if (el.scrollTop > 60) setStage("blocked");
    };
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [stage]);

  useEffect(() => {
    if (stage === "preview" && contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [stage, previewClicks]);

  const { paused, setPaused } = usePausableInterval(
    () => {
      if (countdown <= 1) {
        setCountdown(30);
        setNotice(true);
      } else {
        setCountdown(countdown - 1);
      }
    },
    1000,
    stage === "blocked" || stage === "reblocked",
  );

  const handlePreview = () => {
    if (stage !== "blocked") return;
    clearPreviewTimer();
    setNotice(false);
    if (previewClicks >= 3) {
      setStage("reblocked");
      setCountdown(30);
      return;
    }
    const nextClicks = previewClicks + 1;
    setPreviewClicks(nextClicks);
    setStage("preview");
    if (!prefersReduced) {
      previewTimer.current = window.setTimeout(() => {
        previewTimer.current = null;
        setStage("blocked");
        setCountdown(30);
      }, 2000);
    }
  };

  const closePreview = () => {
    clearPreviewTimer();
    setStage("blocked");
    setCountdown(30);
  };

  const subscribe = () => {
    clearPreviewTimer();
    setNotice(false);
    setStage("subscribed");
  };

  const startOver = () => {
    clearPreviewTimer();
    setStage("reading");
    setCountdown(30);
    setPreviewClicks(0);
    setNotice(false);
    setPaused(false);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <Photo src={photos.article} alt="" />
      <div ref={contentRef} className="relative max-h-[300px] overflow-y-auto">
        <div className="space-y-4 p-5">
          <Badge tone="neutral">{tx(locale, "Analysis", "Análisis")}</Badge>
          <p className="text-3xl font-black">
            {tx(locale, "Best privacy tools ranked", "Mejores herramientas de privacidad")}
          </p>
          <p className="text-sm leading-6 text-muted">
            {locale === "es"
              ? "Probamos doce productos. El ganador nos sorprendió por su relación calidad-precio..."
              : "We tested twelve products. The winner surprised us with value for money..."}
          </p>
          <p className="text-sm leading-6 text-muted">
            {locale === "es"
              ? "Analizamos seguridad, usabilidad, velocidad y precio durante tres meses."
              : "We analyzed security, usability, speed, and price over three months."}
          </p>
          <p className="text-sm leading-6 text-muted">
            {locale === "es"
              ? "Los tres primeros destacaron por su transparencia, precios claros y por dejar de verdad cerrar tu cuenta. Los clasificamos según política de privacidad, rastreadores y velocidad real."
              : "The top three stood out for transparency, clear pricing and actually letting you close your account. We ranked them on privacy policy, trackers and real-world speed."}
          </p>
        </div>

        {(stage === "blocked" || stage === "reblocked") && (
          <div className="sticky bottom-0 left-0 right-0 space-y-3 bg-gradient-to-t from-[#101010] via-[#101010]/95 to-transparent p-4 pt-12">
            {notice && (
              <p aria-live="polite" className="animate-in text-center text-xs font-semibold text-accent">
                {tx(locale, "Counter reset. Free access in 30s", "Contador reiniciado. Acceso gratis en 30 s")}
              </p>
            )}
            {stage === "blocked" ? (
              <>
                <div className="flex items-center justify-center gap-2 text-xs text-muted/40">
                  <span aria-hidden="true">⏱</span>
                  <span aria-live="polite">
                    {tx(locale, "Free access in", "Acceso gratuito en")} {countdown}s
                  </span>
                </div>
                <div className="flex justify-center">
                  <DemoPauseButton paused={paused} onToggle={() => setPaused((p) => !p)} locale={locale} />
                </div>
                <Button type="button" full onClick={handlePreview} className={FOCUS}>
                  {previewClicks >= 3
                    ? tx(locale, "Subscribe to read more", "Suscríbete para leer más")
                    : tx(
                        locale,
                        `Preview (${3 - previewClicks} left)`,
                        `Vista previa (${3 - previewClicks} restantes)`,
                      )}
                </Button>
                {previewClicks < 3 && (
                  <p className="text-center text-[9px] text-muted/40">
                    {tx(locale, "Or wait for the counter (it resets)", "O espera a que termine el contador (se reinicia)")}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="text-center text-xs leading-5 text-red-400/80">
                  {tx(
                    locale,
                    "Previews exhausted. But the counter has reset. 😉",
                    "Vistas previas agotadas. Pero el contador se ha reiniciado. 😉",
                  )}
                </p>
                <Button type="button" full onClick={subscribe} className={FOCUS}>
                  {tx(locale, "Subscribe 3.99€/mo", "Suscríbete 3,99 €/mes")}
                </Button>
                <p className="text-center text-[9px] text-muted/40">
                  {tx(locale, "Or wait for the counter (it resets again)", "O espera a que termine el contador (se reinicia otra vez)")}
                </p>
              </>
            )}
          </div>
        )}

        {stage === "preview" && (
          <div className="animate-in space-y-3 border-t border-accent/20 bg-accent/5 p-5">
            <p className="text-xs font-black uppercase tracking-widest text-accent">
              {tx(locale, "Preview", "Vista previa")}
            </p>
            <p className="text-sm leading-6 text-muted">
              {tx(
                locale,
                "The number one product costs $3.99/mo and offers end-to-end encryption...",
                "El producto número uno cuesta 3,99 €/mes y ofrece cifrado de extremo a extremo...",
              )}
            </p>
            <p className="text-[10px] text-muted/40">
              {prefersReduced
                ? tx(
                    locale,
                    `Preview ${previewClicks}/3 — stays until you close it`,
                    `Vista previa ${previewClicks}/3 — sigue abierta hasta que la cierres`,
                  )
                : tx(
                    locale,
                    `Preview ${previewClicks}/3 — closing in 2 seconds`,
                    `Vista previa ${previewClicks}/3 — se cierra en 2 segundos`,
                  )}
            </p>
            <button
              type="button"
              onClick={closePreview}
              className={`w-full border border-white/15 py-2 text-xs font-semibold text-paper transition hover:border-accent/50 ${FOCUS}`}
            >
              {tx(locale, "Close preview", "Cerrar vista previa")}
            </button>
          </div>
        )}

        {stage === "subscribed" && (
          <div className="animate-in space-y-3 border-t border-accent/30 bg-accent/5 p-5">
            <p className="text-xs font-black uppercase tracking-widest text-accent">
              {tx(locale, "Subscribed", "Suscrito")}
            </p>
            <p className="text-sm font-bold text-paper">
              {tx(locale, "3.99€/mo · Full access unlocked", "3,99 €/mes · Acceso completo desbloqueado")}
            </p>
            <p className="text-sm leading-6 text-muted">
              {tx(
                locale,
                "You made it to the end: the winner is €3.99/mo with end-to-end encryption, a password manager and a VPN. The article ended over 40 seconds ago.",
                "Has llegado al final: el ganador cuesta 3,99 €/mes con cifrado de extremo a extremo, gestor de contraseñas y VPN. El artículo terminó hace más de 40 segundos.",
              )}
            </p>
            <Button type="button" full onClick={startOver} className={FOCUS}>
              {tx(locale, "Start over", "Empezar de nuevo")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function InfiniteScrollFeed({ locale = "en" }: { locale?: Locale }) {
  const pageSize = 6;
  const [itemCount, setItemCount] = useState(pageSize);
  const [loops, setLoops] = useState(0);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const hasMore = itemCount < feedPhotos.length;

  const clearPending = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => clearPending, []);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || loading || !hasMore) return;
        setLoading(true);
        clearPending();
        timeoutRef.current = window.setTimeout(() => {
          timeoutRef.current = null;
          setItemCount((prev) => Math.min(prev + pageSize, feedPhotos.length));
          setLoading(false);
        }, 800);
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loading, hasMore, pageSize]);

  const loadMoreAnyway = () => {
    setLoops((l) => l + 1);
    setItemCount((prev) => prev + pageSize);
  };

  const resetFeed = () => {
    clearPending();
    setLoading(false);
    setItemCount(pageSize);
    setLoops(0);
  };

  const items = Array.from({ length: itemCount }, (_, i) => feedPhotos[i % feedPhotos.length]);

  return (
    <div className="overflow-hidden border border-white/10 bg-[#101010]">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-ink px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-muted">
        <span aria-live="polite">
          {itemCount} {tx(locale, "posts loaded", "publicaciones cargadas")}
        </span>
        <span className="flex items-center gap-3">
          {loops > 0 && (
            <span aria-live="polite" className="text-red-400">
              {tx(locale, `No finish line: +${loops * pageSize} more`, `Sin meta: +${loops * pageSize} más`)}
            </span>
          )}
          {(loops > 0 || itemCount > pageSize) && (
            <button
              type="button"
              onClick={resetFeed}
              className={`normal-case tracking-normal text-muted transition hover:text-paper ${FOCUS}`}
            >
              {tx(locale, "Reset", "Reiniciar")}
            </button>
          )}
        </span>
      </div>
      <div className="max-h-[500px] overflow-y-auto">
        <div className="grid grid-cols-3 gap-0.5">
          {items.map((src, i) => (
            <div key={i} className="relative aspect-square overflow-hidden bg-white/10">
              <Image
                src={src}
                alt={tx(
                  locale,
                  `Post ${(i % feedPhotos.length) + 1}`,
                  `Publicación ${(i % feedPhotos.length) + 1}`,
                )}
                fill
                sizes="33vw"
                className="object-cover"
              />
            </div>
          ))}
          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div key={`skel-${i}`} className="aspect-square animate-pulse bg-white/10" />
            ))}
        </div>
        <div ref={sentinelRef} className="h-4" />
        {!hasMore && !loading && (
          <div className="space-y-3 py-4 text-center">
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              {tx(locale, "You're all caught up", "No hay más contenido")}
            </p>
            <button
              type="button"
              onClick={loadMoreAnyway}
              className={`border border-white/15 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-muted transition hover:border-accent/50 hover:text-accent ${FOCUS}`}
            >
              {tx(locale, "Load more anyway", "Cargar más de todas formas")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
