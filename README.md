# Sky at Birth

A single-page tool that reads the sky at a moment and a place the way a panchanga reads it: what the sky was, what the tradition calls it, and the arithmetic behind every name.

Everything runs in the browser. No server, no keys, no network calls, no analytics. The page works offline.

## What it shows

- The sky at the chosen moment: twilight, ascendant, ayanamsa, moon phase and altitude, which planets were above the horizon, and a plate of the dome.
- The five limbs of the panchanga for that moment, tithi, nakshatra, yoga, karana and vara, each with the arithmetic that produced it set beside the verse that names it.
- What each classification governs, according to the sources quoted.
- An immersive sky view and solar-system view at the same instant.
- A card export at 1080 by 1350.

Place is chosen on a rotatable globe, with typed coordinates available for precision.

## How it fits together

![Architecture of the tool](architecture.svg)

The inputs are a date, a time and a place. astronomy-engine turns that moment into positions, sidereal time and the ascendant, with the Lahiri ayanamsa applied for the sidereal reading. The d3-celestial catalogue supplies the stars and constellation lines. The five derivations run off the sun and moon longitudes, and each one is shown next to the verse that names it. The dome plate and the 3D scene draw from the same numbers, and the card export draws the reading again on a second canvas.

## Sources

The quotations come from:

- Brihat Samhita, chapters 98 and 99, at wisdomlib.org (doc229361 and doc229362).
- Muhurta Chintamani 1.4, 1.5, 1.9 and 1.34, at vedicpupil.in.

Star positions come from the d3-celestial 0.7.35 catalogues. Country outlines come from Natural Earth 110m via world-atlas. Planetary and lunar positions are computed with astronomy-engine.

## Scope

It describes the sky and the classical classifications. It does not predict events.
