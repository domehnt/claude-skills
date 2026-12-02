---
name: ugc-exploded-product
description: Schreibt einen Video-Prompt (Motion Graphics, 9:16, ca. 10 s) für ein Produkt, das in alle Einzelteile zerlegt wird (Exploded View) und danach wieder zusammenrastet. Für KI-Video-Tools wie Higgsfield, Kling, Veo, Sora, Runway. Verwenden, wenn der Nutzer ein Produktvideo, Explosionsansicht, „Produkt zerlegen und zusammensetzen“, Exploded View oder ein Tech-/Produkt-Reel für TikTok, Reels oder Shorts will.
---

# UGC: Produkt zerlegen und zusammensetzen (Exploded View)

**Ziel:** In der ersten Sekunde Aufmerksamkeit durch Staunen. Gleichzeitig zeigt das Video
Qualität und Verarbeitung. Passt gut zu Tech, Kopfhörern, Uhren, Sneakern und
Kosmetikverpackungen.

## Ablauf

1. Diese Angaben vom Nutzer holen (fehlende sinnvoll ergänzen und das sagen):
   - `[PRODUCT]`: Produkt mit Farbe und Material
   - `[BRAND]`: Markenname
   - 2–3 echte Einzelteile und 2 Labels (Kernfeatures) für die Callouts
2. Platzhalter in der Vorlage ersetzen. Die Teileliste an das echte Produkt anpassen
   (ein Sneaker hat keine Platine).
3. Den fertigen Prompt auf Englisch in einem Codeblock ausgeben, darunter die Tipps
   auf Deutsch.

## Prompt-Vorlage

```
Vertical 9:16 motion graphics video, 10 seconds, premium product commercial style.
A [PRODUCT, e.g. wireless over-ear headphones in matte black] floats centered
on a seamless dark charcoal background with soft studio lighting and a subtle
rim light.

0–1s: The product slowly rotates, a sharp highlight sweeps across its surface.
1–4s: The product explodes into all its individual components in a clean
"exploded view" – [COMPONENTS, e.g. screws, circuit board, battery, ear cushions,
outer shell, cables] – each part separating along precise linear paths and
hovering in mid-air, perfectly arranged in symmetrical layers. Thin white
technical callout lines with minimal labels appear next to key parts
("[LABEL 1, e.g. 40mm Driver]", "[LABEL 2, e.g. 30h Battery]").
4–6s: Slow 180° camera orbit around the floating components, shallow depth of
field, tiny dust particles in the light beams.
6–9s: All parts snap back together in reverse with satisfying, slightly
overshooting spring motion, each connection marked by a small light flash.
9–10s: Fully assembled product, hero shot, logo "[BRAND]" fades in below.

Style: photorealistic 3D render, Apple-style product animation, ultra-sharp
details, smooth easing, cinematic lighting, no text other than labels and logo.
```

## Tipps (mit ausgeben)

- Jedes Zusammenrasten mit einem Click-Sound unterlegen. Das wirkt „satisfying“ und
  steigert die Watchtime.
- Ein echtes Produktfoto als Bild-Referenz (Image-to-Video) verwenden, damit Form und
  Farbe stimmen.
- 3–4 Varianten generieren. Bei Fehlern ergänzen: `no distorted text, no extra parts,
  no melting geometry`.
