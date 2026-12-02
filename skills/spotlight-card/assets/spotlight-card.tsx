"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Karte mit Lichtfleck, der dem Mauszeiger folgt: leuchtender Rand,
 * weicher Hof außen und ein schwacher Fleck auf der Fläche.
 *
 * Nach der Vorlage „spotlight-card" (GlowCard), angepasst:
 * - Position wird relativ zur Karte gerechnet statt über
 *   `background-attachment: fixed`, das in transformierten Elementen (hier:
 *   Scroll-Auftritt) nicht greift,
 * - kein `touch-action: none`, das auf Telefonen das Scrollen sperren würde,
 * - Stile in globals.css statt Tailwind.
 */

/** Farbton am linken Rand und wie weit er bis zum rechten Rand wandert. */
const GLOW_COLORS = {
  blue: { base: 220, spread: 200 },
  // Fest Lila: ohne Spannweite bleibt der Ton überall gleich.
  purple: { base: 280, spread: 0 },
};

export function GlowCard({
  children,
  className = "",
  glowColor = "blue",
}: {
  children: ReactNode;
  className?: string;
  glowColor?: keyof typeof GLOW_COLORS;
}) {
  const { base, spread } = GLOW_COLORS[glowColor];
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    let frame = 0;
    const sync = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--x", (event.clientX - rect.left).toFixed(2));
        card.style.setProperty("--y", (event.clientY - rect.top).toFixed(2));
        card.style.setProperty("--xp", (event.clientX / window.innerWidth).toFixed(2));
      });
    };

    document.addEventListener("pointermove", sync, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", sync);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`glow-card ${className}`}
      style={{ ["--base" as string]: base, ["--spread" as string]: spread }}
    >
      <div className="glow-card__halo" aria-hidden="true" />
      {children}
    </div>
  );
}
