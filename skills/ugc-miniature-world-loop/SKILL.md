---
name: ugc-miniature-world-loop
description: Schreibt einen Video-Prompt (Motion Graphics, 9:16, ca. 10 s) für einen nahtlosen Loop: Die Kamera taucht ins Produktetikett ein, fliegt durch eine Tilt-Shift-Miniaturwelt aus den Zutaten und kommt am Startbild wieder heraus. Für KI-Video-Tools wie Higgsfield, Kling, Veo, Sora, Runway. Verwenden, wenn der Nutzer ein Storytelling-Video, Miniaturwelt, Tilt-Shift, Loop-Video, „Welt im Produkt“ oder ein Reel für Food, Drinks, Kosmetik oder Reisen will.
---

# UGC: Miniaturwelt-Transition (Storytelling-Loop)

**Ziel:** Hoher Wow-Effekt und hohes Teilungspotenzial. Das Produkt wird zur Bühne
einer kleinen Welt. Passt zu Food, Drinks, Kosmetik und Reisen.

## Ablauf

1. Diese Angaben vom Nutzer holen (fehlende sinnvoll ergänzen und das sagen):
   - `[PRODUCT]`: Produkt mit Verpackung und Umgebung
   - `[INGREDIENTS]`: Zutaten oder Herkunft als Miniaturlandschaft gedacht
   - `[INGREDIENT]`: die eine Zutat, der die Kamera folgt
   - `[BRAND]`: Markenname
2. Die Welt muss die Geschichte des Produkts erzählen (Herkunft → Verarbeitung →
   Produkt), nicht nur dekorieren.
3. Den fertigen Prompt auf Englisch in einem Codeblock ausgeben, darunter die Tipps
   auf Deutsch.

## Prompt-Vorlage

```
Vertical 9:16 motion graphics, 10 seconds, whimsical seamless loop.
Macro shot of [PRODUCT, e.g. a can of iced coffee] standing on a wooden table,
warm morning light.

0–2s: Camera slowly pushes in toward the product label. The label
illustration comes alive.
2–5s: Camera dives INTO the label and transitions seamlessly into a miniature
tilt-shift world made of the product's ingredients: [INGREDIENTS, e.g. tiny
farmers harvesting coffee beans on rolling hills, rivers of milk, ice-cube
mountains]. Tiny characters move around, playful and detailed.
5–8s: Camera flies over the miniature landscape, following a single
[INGREDIENT, e.g. coffee bean] that rolls, gets roasted, and drops into a
glowing stream that flows toward the horizon.
8–10s: The stream pours into the real product – camera pulls back out of the
label to the exact starting frame for a perfect loop. Logo "[BRAND]" appears
briefly in the corner.

Style: tilt-shift miniature photography, claymation meets 3D render, warm
saturated colors, playful and cozy, smooth continuous camera move without cuts,
first and last frame identical.
```

## Tipps (mit ausgeben)

- Weil erstes und letztes Bild identisch sind, schauen Leute das Video oft mehrfach,
  ohne es zu merken. Das ist ein starkes Signal für den Algorithmus.
- Viele Tools schaffen 10 s ohne Schnitt nicht sauber: in 2–3 Clips generieren
  (Start-/Endbild als Referenz übergeben) und zusammenschneiden.
- Für den perfekten Loop das erste Bild als Endbild-Referenz verwenden, wenn das Tool
  das unterstützt (Start- und End-Frame).
