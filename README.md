# Sky at Birth

A single-page tool that reads the sky at a moment and a place the way a panchanga reads it: what the sky was, what the tradition calls it, and the arithmetic behind every name.

Everything runs in the browser. One HTML file, no build step, no server, no keys, no network calls. Open `index.html` and it works offline.

## What it shows

- The sky at the chosen moment: twilight, ascendant, ayanamsa, moon phase and altitude, which planets were above the horizon, and a plate of the dome.
- The five limbs of the panchanga for that moment, tithi, nakshatra, yoga, karana and vara, each with the arithmetic that produced it set beside the verse that names it.
- What each classification governs, according to the sources quoted.
- An immersive sky view and solar-system view at the same instant.
- A card export at 1080 by 1350.

Place is chosen on a rotatable globe, with typed coordinates available for precision.

## Sources

The quotations come from:

- Brihat Samhita, chapters 98 and 99, at wisdomlib.org (doc229361 and doc229362).
- Muhurta Chintamani 1.4, 1.5, 1.9 and 1.34, at vedicpupil.in.

Star positions come from the d3-celestial 0.7.35 catalogues. Country outlines come from Natural Earth 110m via world-atlas. Planetary and lunar positions are computed with astronomy-engine.

## Scope

It describes the sky and the classical classifications. It does not predict events.
