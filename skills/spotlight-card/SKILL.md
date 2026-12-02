---
name: spotlight-card
description: Karte mit Spotlight-Hover-Effekt. Ein Lichtfleck folgt dem Mauszeiger und lässt Kartenrand, äußeren Schein und Fläche aufleuchten, auch über benachbarte Karten hinweg. Farbe wählbar (blau mit wanderndem Farbton, fest lila). Verwenden, wenn der Nutzer einen Spotlight-, Glow- oder Hover-Leuchteffekt auf Karten, Kästen oder Feature-Blöcken will oder die „spotlight-card“ / „GlowCard“ nennt. Funktioniert ohne Tailwind und ohne shadcn (React + reines CSS).
---

# Spotlight Card

Karte, deren Rand dort aufleuchtet, wo der Mauszeiger ist. Zuerst gebaut für
AIreadable (`C:\Users\Domi\AIreadable`): drei Karten in „Warum es zählt“ (blau)
und der Kasten „Die Differenz“ (lila).

Ursprung: die Vorlage „spotlight-card“ (GlowCard). Diese Fassung ist
überarbeitet. In der Vorlage war der Leuchtrand unsichtbar, siehe „Fallen“.

## Dateien

| Datei | Zweck |
|---|---|
| `assets/spotlight-card.tsx` | React-Komponente `GlowCard` (`"use client"`) |
| `assets/spotlight-card.css` | Alle Stile, inkl. `--glass` im `:root` |

## Einbau

1. `spotlight-card.tsx` nach `components/ui/` kopieren. Es gibt keine Abhängigkeiten.
2. Den Inhalt von `spotlight-card.css` ins globale Stylesheet übernehmen.
   `--glass` ist die Tönung der Kartenfläche. Gibt es schon eine
   Kartenklasse mit eigenem Hintergrund, steht das unter „Fallen“.
3. Verwenden. Kartenklassen der Seite einfach mitgeben:

```tsx
<GlowCard className="pane glass reveal">…</GlowCard>
<GlowCard className="delta-note glass" glowColor="purple">…</GlowCard>
```

Props: `children`, `className`, `glowColor` (`"blue"` Standard | `"purple"`).
Die Karte braucht einen `border-radius`, denn Rand und Schein übernehmen ihn.

## Farben

In `GLOW_COLORS` (tsx): `base` ist der Farbton am linken Bildschirmrand,
`spread` gibt an, wie weit er bis zum rechten Rand wandert.

| Farbe | base | spread | Wirkung |
|---|---|---|---|
| `blue` | 220 | 200 | Blau → Magenta → warm, je nach Zeigerposition |
| `purple` | 280 | 0 | Fest lila |

Das Lila-Muster der Vorlage (280/300) ist bewusst nicht übernommen. In der
Bildschirmmitte ergibt es Gelbgrün. Eine neue feste Farbe bekommt `spread: 0`.

## Aufbau

- **Fläche:** `background-image` mit einem schwachen radialen Fleck (10 %) über der Glastönung
- **`::before`:** farbiger Rand, 2px, `brightness(2)`
- **`::after`:** weißer Lichtkern auf dem Rand
- **`.glow-card__halo`:** derselbe Rand, 10px breit und 20px unscharf, als Schein nach außen
- **JS:** ein `pointermove`-Listener am Dokument je Karte, gedrosselt per `requestAnimationFrame`. Er setzt `--x`/`--y` relativ zur Karte und `--xp` relativ zur Fensterbreite.

Weit weg vom Zeiger ist nichts zu sehen. Die Karte sieht dann aus wie ohne Effekt.

## Fallen (alle in der Vorlage, hier behoben)

- **Unsichtbarer Rand.** Die Vorlage stanzt den Rand mit
  `mask-composite: intersect` aus einer transparenten und einer deckenden Ebene
  aus. Das ergibt eine leere Maske. Auch `exclude` mit `mask-clip: padding-box`
  auf einem `border` blieb in Chromium 155 leer. Funktioniert hat erst ein Rand
  über `padding` plus
  `mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)`.
- **`background-attachment: fixed`** greift nicht in transformierten Elementen,
  zum Beispiel bei Scroll-Animationen mit `transform`. Deshalb wird die Position
  relativ zur Karte gerechnet.
- **`touch-action: none`** aus der Vorlage sperrt auf Telefonen das Scrollen
  über der Karte. Ist hier entfernt.
- **Hintergrund-Konflikt:** Setzt eine vorhandene Kartenklasse ihre Tönung als
  `background-image`, überschreibt der Lichtfleck sie. Deshalb liegt die
  Glastönung als zweite Ebene im selben `background-image`.
- **Tailwind-Klassen der Vorlage** (`w-64 h-80`, `aspect-[3/4]` …) sind entfallen.
  Größe und Abstände kommen von der Seite.

## Fehlersuche

Ist ein Pseudo-Element unsichtbar, per Playwright einen Stil einspritzen, der
`mask: none` setzt. Erscheint es dann, liegt der Fehler an der Maske. Bei
Pseudo-Elementen per `getComputedStyle(el, "::before")` prüfen, ob `--x`/`--y`
gesetzt sind und welche Werte `maskImage`, `maskClip` und `maskComposite` haben.

## Prüfen nach dem Einbau

Mit Playwright den Zeiger knapp an die Kartenkante bewegen
(`page.mouse.move(x, box.y + 6)`) und dann aufnehmen. Rand und Schein müssen dort
leuchten. Danach den Zeiger weit weg bewegen und nochmal aufnehmen: Die Karte
muss ruhig sein.
