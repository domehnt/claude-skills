---
name: liquid-metal-button
description: Flüssigmetall-Schaltfläche mit WebGL-Shader-Rand (@paper-design/shaders), dunklem Kern und heller Schrift, als echtes <button> für Formulare, Tastatur und Screenreader. Verwenden, wenn der Nutzer eine Liquid-Metal-, Chrom- oder Metall-Schaltfläche will, den „liquid metal button“ nennt, oder Handlungsschaltflächen (CTA) auf dunklem Grund einen hochwertigen Metall-Look bekommen sollen. Funktioniert ohne Tailwind und ohne shadcn (React + reines CSS).
---

# Liquid Metal Button

Handlungsschaltfläche mit animiertem Flüssigmetall-Rand. Zuerst gebaut für
AIreadable (`C:\Users\Domi\AIreadable`), dort bei „Kostenlos prüfen“,
„Bericht anfordern“ und „Website jetzt prüfen“.

Ursprung: die Vorlage „liquid-metal-button“ (v0/21st.dev-Stil). Diese Fassung
ist überarbeitet. Die Vorlage hat Fehler, die hier behoben sind, siehe
„Fallen“.

## Dateien

| Datei | Zweck |
|---|---|
| `assets/liquid-metal-button.tsx` | React-Komponente (`"use client"`) |
| `assets/liquid-metal-button.css` | Alle Stile inkl. Tokens im `:root` |

## Einbau

1. Abhängigkeit mit fester Version installieren:
   `npm install --save-exact @paper-design/shaders@0.0.81`
   Bei einer neueren Version zuerst die Uniform-Liste in
   `node_modules/@paper-design/shaders/dist/shaders/liquid-metal.d.ts`
   (`LiquidMetalUniforms`) mit dem Aufruf in der Komponente abgleichen.
2. `liquid-metal-button.tsx` nach `components/ui/` kopieren. Das ist die
   shadcn-Konvention, Tailwind wird nicht gebraucht.
3. Den Inhalt von `liquid-metal-button.css` ins globale Stylesheet übernehmen.
   Existieren `--ease`, `--fast` oder `--radius-pill` schon, den `:root`-Block
   weglassen bzw. angleichen.
4. Verwenden:

```tsx
<LiquidMetalButton type="submit" disabled={!value.trim()}>
  Kostenlos prüfen <ArrowRight />
</LiquidMetalButton>

<LiquidMetalButton onClick={doSomething}>Jetzt starten</LiquidMetalButton>
```

Props: `children`, `type` (`"button"` | `"submit"`), `disabled`, `onClick`.
Die Breite wächst mit der Beschriftung, die Mindesthöhe ist 46px.

## Aufbau

Echtes `<button class="metal-btn">` als Wurzel, darin absolut liegende Schichten:

- `.metal-btn__rim`: Shader-Leinwand (ShaderMount), darunter ein CSS-Metallverlauf als Rückfallebene
- `.metal-btn__core`: dunkler Kern, 2px eingerückt, sodass der Metallrand stehen bleibt
- `.metal-btn__label`: Beschriftung
- `.metal-btn__ripples`: Welle beim Klick

Zustände: Bei Hover läuft das Metall schneller (0,6 → 1), beim Klick kurz mit 2,4.
Beim Drücken sinkt der Knopf 1px ab, `data-pressed` setzt dann einen Innenschatten.

## Fallen (alle in der Vorlage, hier behoben)

- **`destroy()` gibt es nicht.** ShaderMount räumt mit `dispose()` auf. Mit
  `destroy` wird der WebGL-Kontext nie freigegeben.
- **Uniforms der Version 0.0.81:** Die Vorlage übergibt zu wenige.
  `u_colorBack`, `u_colorTint`, `u_isImage` und die Größenwerte (`u_fit`,
  `u_rotation`, `u_originX/Y`, `u_worldWidth/Height`) sind Pflicht.
- **`u_shape: 1` (Kreis) aus der Vorlage** maskiert den Effekt in 0.0.81 auf
  eine Kreisform. Auf einer Pille bleibt der Rand dann größtenteils leer und
  wirkt flach grau, nur stellenweise Chrom. Richtig: `u_shape: 0` (keine
  Maske), dann läuft das Metall rundum. In AIreadable erst nach Hinweis des
  Nutzers bemerkt, beim Einbau also mit doppelter Auflösung auf
  durchgehenden Chromrand prüfen.
- **Feste Breite von 142px:** Längere Beschriftungen werden abgeschnitten.
  Hier ist die Breite automatisch.
- **Schrift `#666` auf Schwarz:** Zu wenig Kontrast für 14px. Hier `#eceff4`.
- **`outline: none` und nur `onClick`:** Damit gibt es weder Formularversand
  noch einen sichtbaren Tastaturfokus. Hier ist es ein echtes Button-Element mit
  `type` und `disabled`.
- **Tastaturauslösung** liefert keine Mausposition. Die Welle startet dann
  aus der Mitte.

## Barrierefreiheit und Systemeinstellungen

- Bei `prefers-reduced-motion` steht das Metall still (Geschwindigkeit 0), es gibt kein Absinken beim Drücken und keine Welle.
- Ohne WebGL bleibt der CSS-Metallverlauf als Rand stehen.
- Der Fokusring kommt aus dem globalen `:focus-visible` der Seite. Ohne einen solchen globalen Stil einen eigenen für `.metal-btn` ergänzen.

## Prüfen nach dem Einbau

- Im Browser per `document.querySelectorAll('.metal-btn__rim canvas')` nachsehen, dass jeder Knopf eine Leinwand hat.
- Den Knopf in doppelter Auflösung aufnehmen: Der Metallrand muss rundum sichtbar sein.
- Mit Tab hinspringen: Der Fokusring muss sichtbar sein.
- Typecheck laufen lassen.
