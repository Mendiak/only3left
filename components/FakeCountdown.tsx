"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

const INITIAL_SECONDS = 12;

const copy = {
  en: {
    label: "Fake countdown",
    title: "Limited offer timer",
    expiresIn: "Offer expires in",
    nothingHappened: "Nothing happened.",
    pattern: "Pattern: Countdown Reset.",
    description: "A deadline appears, confidence quietly leaves the room.",
  },
  es: {
    label: "Contador falso",
    title: "Temporizador de oferta",
    expiresIn: "La oferta expira en",
    nothingHappened: "No ha pasado nada.",
    pattern: "Patrón: Cuenta atrás que se reinicia.",
    description: "Aparece una fecha límite y la confianza abandona la sala en silencio.",
  },
};

export function FakeCountdown({ locale = "en" }: { locale?: Locale }) {
  const [seconds, setSeconds] = useState(INITIAL_SECONDS);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  const expired = seconds === 0;
  const t = copy[locale];

  // The deadline only starts once the card is actually on screen. Starting at
  // mount meant it reached zero long before anyone scrolled down to it.
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pause while off screen so the visitor sees the countdown expire instead of
  // arriving to a finished timer.
  useEffect(() => {
    if (!inView || seconds === 0) return;

    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [inView, seconds]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  return (
    <article
      ref={ref}
      className="group border border-white/10 bg-ink p-5 transition-colors duration-300 hover:border-accent/50"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">{t.label}</p>
      <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em]">{t.title}</h3>
      <div className="my-6 border border-white/10 bg-surface p-5 text-center">
        <p className="text-sm text-muted">{t.expiresIn}</p>
        <p className="mt-2 text-5xl font-black tabular-nums text-paper">{minutes}:{remainingSeconds}</p>
      </div>
      {expired ? (
        <div className="space-y-2 border border-accent/40 bg-accent/10 p-4 animate-fade-in-up motion-reduce:animate-none">
          <p className="font-semibold text-accent">{t.nothingHappened}</p>
          <p className="text-sm text-muted">{t.pattern}</p>
        </div>
      ) : (
        <p className="leading-7 text-muted">{t.description}</p>
      )}
    </article>
  );
}
