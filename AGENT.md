# Gaurav Vishwakarma Portfolio

## Project Vision

This project is an "Interactive Curated Gallery" portfolio for Gaurav Vishwakarma, a Full-Stack & AI Application Engineer.

- Stage 0: Yellow-and-black checkerboard welcome gate with a true magnifying-glass lens
- Stage 1: HelloVibe-inspired interactive studio canvas with draggable stickers and a `Clean Up` reset
- Stage 2: Mark Staples-inspired spatial horizontal project exhibition gallery

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Geist and Space Grotesk via `next/font/google`, with monospace UI typography

## Stage 0 Status

`[x] Ready`

### Implemented Files

- `src/components/stage0/RefractionFilter.tsx`
- `src/components/stage0/LiquidGlassGate.tsx`
- `src/components/stage0/WelcomeCheckerboardGrid.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/app/layout.tsx`

### Technical Summary

Stage 0 presents a full-viewport yellow-and-black checkerboard of repeated white `WELCOME` tiles with black outlines, set in Space Grotesk. The reusable `WelcomeCheckerboardGrid` renders the 10 x 10 desktop pattern and adapts to a 5 x 10 mobile grid. The cursor-following 280 x 122 px desktop glass capsule (104 px high on mobile) shows a second, clipped copy of the exact grid at 1.45x scale; the copy is offset inversely from the lens position so the lens acts as a true optical magnifier rather than relying on backdrop blur.

The lens uses Framer Motion spring values with stiffness `220` and damping `26` for pointer tracking, and follows a figure-eight path on touch/coarse-pointer devices. A subtle SVG turbulence/displacement filter (`scale=14`) adds edge distortion, while layered inset highlights, RGB edge shadows, a gradient rim, and a soft drop shadow create the glass treatment. The center `ENTER ↵` CTA and Enter key trigger the entry action; the former header label and Skip button have been removed.

The welcome gate exits as a physical roll-up shutter: `y: "0%"` to `y: "-100%"` over 0.85 seconds with a bottom shadow, revealing the existing Stage 1 placeholder. The placeholder retains its `Replay Intro` control.

## Current Status and Next Steps

- `[x] Stage 0 / Yellow-and-Black Checkerboard Welcome Grid, dual-layer magnifying-glass lens, and roll-up shutter transition`
- `[ ] Stage 1 / Studio Canvas Hero with draggable stickers and `Clean Up` reset`
- `[ ] Stage 2 / Spatial horizontal project exhibition gallery`

The immediate next task is to implement Stage 1. Preserve the current visual language, the full-screen transition behavior, and the Replay Intro entry point.
