"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import type React from "react";
import { useEffect, useRef, useState } from "react";

/**
 * Handlungsschaltfläche mit Flüssigmetall-Rand (WebGL-Shader).
 *
 * Nach der Vorlage „liquid-metal-button", angepasst an die Seite:
 * - echtes <button> als Wurzel, damit Formulare, Tastatur und Screenreader
 *   normal funktionieren (type, disabled, Fokusring),
 * - Breite wächst mit der Beschriftung statt fester 142px,
 * - helle Schrift statt #666, das auf Schwarz zu kontrastarm wäre,
 * - bei reduzierter Bewegung steht das Metall still,
 * - ohne WebGL bleibt ein CSS-Metallverlauf als Rand stehen.
 */

const SPEED_IDLE = 0.6;
const SPEED_HOVER = 1;
const SPEED_PRESS = 2.4;

type Props = {
  children: React.ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export function LiquidMetalButton({
  children,
  type = "button",
  disabled = false,
  onClick,
}: Props) {
  const shaderRef = useRef<HTMLSpanElement>(null);
  const mount = useRef<ShaderMount | null>(null);
  const hovered = useRef(false);
  const still = useRef(false);
  const rippleId = useRef(0);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    if (!shaderRef.current) return;
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      mount.current = new ShaderMount(
        shaderRef.current,
        liquidMetalFragmentShader,
        {
          u_colorBack: [0, 0, 0, 0],
          u_colorTint: [1, 1, 1, 1],
          u_repetition: 4,
          u_softness: 0.5,
          u_shiftRed: 0.3,
          u_shiftBlue: 0.3,
          u_distortion: 0,
          u_contour: 0,
          u_angle: 45,
          u_shape: 0,
          u_isImage: false,
          u_fit: 0,
          u_scale: 8,
          u_rotation: 0,
          u_offsetX: 0.1,
          u_offsetY: -0.1,
          u_originX: 0.5,
          u_originY: 0.5,
          u_worldWidth: 0,
          u_worldHeight: 0,
        },
        undefined,
        still.current ? 0 : SPEED_IDLE,
      );
      shaderRef.current.dataset.ready = "true";
    } catch {
      // Ohne WebGL trägt der CSS-Verlauf des Elternelements den Rand.
      mount.current = null;
    }

    return () => {
      mount.current?.dispose();
      mount.current = null;
    };
  }, []);

  const setSpeed = (speed: number) => {
    if (!still.current) mount.current?.setSpeed(speed);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setSpeed(SPEED_PRESS);
    window.setTimeout(() => setSpeed(hovered.current ? SPEED_HOVER : SPEED_IDLE), 300);

    // Tastaturauslösung hat keine Mausposition: Welle dann aus der Mitte.
    const rect = event.currentTarget.getBoundingClientRect();
    const fromPointer = event.clientX !== 0 || event.clientY !== 0;
    const ripple = {
      x: fromPointer ? event.clientX - rect.left : rect.width / 2,
      y: fromPointer ? event.clientY - rect.top : rect.height / 2,
      id: rippleId.current++,
    };
    setRipples((previous) => [...previous, ripple]);
    window.setTimeout(
      () => setRipples((previous) => previous.filter((r) => r.id !== ripple.id)),
      600,
    );

    onClick?.();
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className="metal-btn"
      data-pressed={pressed}
      onClick={handleClick}
      onMouseEnter={() => {
        hovered.current = true;
        setSpeed(SPEED_HOVER);
      }}
      onMouseLeave={() => {
        hovered.current = false;
        setPressed(false);
        setSpeed(SPEED_IDLE);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
    >
      <span className="metal-btn__rim" ref={shaderRef} aria-hidden="true" />
      <span className="metal-btn__core" aria-hidden="true" />
      <span className="metal-btn__label">{children}</span>
      <span className="metal-btn__ripples" aria-hidden="true">
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="metal-btn__ripple"
            style={{ left: ripple.x, top: ripple.y }}
          />
        ))}
      </span>
    </button>
  );
}
